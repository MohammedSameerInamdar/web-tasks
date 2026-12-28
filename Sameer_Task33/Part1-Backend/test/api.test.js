// API tests (run with: npm test)
// They need a test database. Set MONGODB_URI_TEST in the .env file or in the terminal,
// for example MONGODB_URI_TEST=mongodb://127.0.0.1:27017/todo-app-test
// IMPORTANT: use a separate database, the tests delete tasks.
require('dotenv').config({ quiet: true })

const test = require('node:test')
const assert = require('node:assert')
const mongoose = require('mongoose')
const app = require('../src/app')
const Task = require('../src/models/Task')

const TEST_URI = process.env.MONGODB_URI_TEST

if (!TEST_URI) {
  console.log('MONGODB_URI_TEST is not set, so the API tests are skipped.')
  process.exit(0)
}

let server
let baseUrl

// small helper to send a request and get the status, headers and json body back
async function api(method, path, body) {
  const options = { method: method, headers: {} }
  if (body !== undefined) {
    options.headers['Content-Type'] = 'application/json'
    options.body = typeof body === 'string' ? body : JSON.stringify(body)
  }
  const res = await fetch(baseUrl + path, options)
  const text = await res.text()
  return { status: res.status, headers: res.headers, body: text ? JSON.parse(text) : null }
}

test.before(async () => {
  await mongoose.connect(TEST_URI)
  await Task.deleteMany({})
  server = app.listen(0)
  baseUrl = 'http://127.0.0.1:' + server.address().port
})

test.after(async () => {
  await Task.deleteMany({})
  await mongoose.connection.close()
  server.close()
})

const FAKE_ID = '64b7f0c2a1b2c3d4e5f60718' // a valid id that does not exist

test('POST /api/tasks creates a task (201)', async () => {
  const res = await api('POST', '/api/tasks', { title: '  Finish React assignment  ', description: 'Submit it before Friday' })
  assert.strictEqual(res.status, 201)
  assert.ok(res.body.id, 'id is returned')
  assert.strictEqual(res.body._id, undefined)
  assert.strictEqual(res.body.title, 'Finish React assignment') // spaces removed
  assert.strictEqual(res.body.description, 'Submit it before Friday')
  assert.strictEqual(res.body.completed, false)
  assert.ok(res.body.createdAt && res.body.updatedAt)
})

test('POST ignores id and completed sent by the client', async () => {
  const res = await api('POST', '/api/tasks', { title: 'Server decides', id: 'abc', completed: true })
  assert.strictEqual(res.status, 201)
  assert.notStrictEqual(res.body.id, 'abc')
  assert.strictEqual(res.body.completed, false)
})

test('POST without title returns 400', async () => {
  const res = await api('POST', '/api/tasks', { description: 'no title' })
  assert.strictEqual(res.status, 400)
  assert.strictEqual(res.body.error, 'Bad Request')
  assert.ok(res.body.details.length > 0)
})

test('POST with empty / too long / wrong type title returns 400', async () => {
  assert.strictEqual((await api('POST', '/api/tasks', { title: '   ' })).status, 400)
  assert.strictEqual((await api('POST', '/api/tasks', { title: 'a'.repeat(101) })).status, 400)
  assert.strictEqual((await api('POST', '/api/tasks', { title: 123 })).status, 400)
  assert.strictEqual((await api('POST', '/api/tasks', { title: 'ok', description: 'd'.repeat(501) })).status, 400)
})

test('POST with broken JSON returns 400', async () => {
  const res = await api('POST', '/api/tasks', '{ "title": ')
  assert.strictEqual(res.status, 400)
  assert.strictEqual(res.body.message, 'Invalid JSON in the request body')
})

test('POST with no body returns 400', async () => {
  const res = await api('POST', '/api/tasks')
  assert.strictEqual(res.status, 400)
})

test('GET /api/tasks returns count and tasks', async () => {
  const res = await api('GET', '/api/tasks')
  assert.strictEqual(res.status, 200)
  assert.strictEqual(res.body.count, res.body.tasks.length)
  assert.ok(res.body.count >= 2)
  // newest first by default
  const dates = res.body.tasks.map((t) => new Date(t.createdAt).getTime())
  assert.deepStrictEqual(dates, [...dates].sort((a, b) => b - a))
})

test('GET with filter, search and sort', async () => {
  await api('POST', '/api/tasks', { title: 'Buy notebook' })
  const done = await api('POST', '/api/tasks', { title: 'Zebra task' })
  await api('PATCH', '/api/tasks/' + done.body.id, { completed: true })

  const completed = await api('GET', '/api/tasks?completed=true')
  assert.ok(completed.body.tasks.length >= 1 && completed.body.tasks.every((t) => t.completed === true))

  const pending = await api('GET', '/api/tasks?completed=false')
  assert.ok(pending.body.tasks.length >= 1 && pending.body.tasks.every((t) => t.completed === false))

  const search = await api('GET', '/api/tasks?search=NOTEBOOK')
  assert.strictEqual(search.body.count, 1)
  assert.strictEqual(search.body.tasks[0].title, 'Buy notebook')

  const sorted = await api('GET', '/api/tasks?sort=title')
  const titles = sorted.body.tasks.map((t) => t.title)
  assert.deepStrictEqual(titles, [...titles].sort())

  const none = await api('GET', '/api/tasks?search=doesnotexist')
  assert.strictEqual(none.status, 200)
  assert.strictEqual(none.body.count, 0)
  assert.deepStrictEqual(none.body.tasks, [])
})

test('search treats special characters as normal text', async () => {
  const res = await api('GET', '/api/tasks?search=' + encodeURIComponent('.*'))
  assert.strictEqual(res.status, 200)
  assert.strictEqual(res.body.count, 0)
})

test('GET with wrong query values returns 400', async () => {
  assert.strictEqual((await api('GET', '/api/tasks?completed=maybe')).status, 400)
  assert.strictEqual((await api('GET', '/api/tasks?sort=color')).status, 400)
})

test('GET /api/tasks/:id returns one task, 404 and 400 for bad ids', async () => {
  const created = await api('POST', '/api/tasks', { title: 'Single task' })
  const ok = await api('GET', '/api/tasks/' + created.body.id)
  assert.strictEqual(ok.status, 200)
  assert.strictEqual(ok.body.title, 'Single task')

  const missing = await api('GET', '/api/tasks/' + FAKE_ID)
  assert.strictEqual(missing.status, 404)
  assert.strictEqual(missing.body.error, 'Not Found')

  const bad = await api('GET', '/api/tasks/123')
  assert.strictEqual(bad.status, 400)
})

test('PUT replaces the task', async () => {
  const created = await api('POST', '/api/tasks', { title: 'Old title', description: 'Old description' })
  await api('PATCH', '/api/tasks/' + created.body.id, { completed: true })

  const res = await api('PUT', '/api/tasks/' + created.body.id, { title: 'New title' })
  assert.strictEqual(res.status, 200)
  assert.strictEqual(res.body.title, 'New title')
  assert.strictEqual(res.body.description, '') // not sent -> default
  assert.strictEqual(res.body.completed, false) // not sent -> default
  assert.strictEqual(res.body.id, created.body.id)
  assert.strictEqual(res.body.createdAt, created.body.createdAt) // never changes
  assert.ok(new Date(res.body.updatedAt) >= new Date(created.body.updatedAt))
})

test('PUT errors: missing title, unknown field, 404', async () => {
  const created = await api('POST', '/api/tasks', { title: 'Put errors' })
  assert.strictEqual((await api('PUT', '/api/tasks/' + created.body.id, { description: 'x' })).status, 400)
  assert.strictEqual((await api('PUT', '/api/tasks/' + created.body.id, { title: 'x', color: 'red' })).status, 400)
  assert.strictEqual((await api('PUT', '/api/tasks/' + FAKE_ID, { title: 'x' })).status, 404)
})

test('PATCH changes only the sent field', async () => {
  const created = await api('POST', '/api/tasks', { title: 'Patch me', description: 'keep me' })
  const res = await api('PATCH', '/api/tasks/' + created.body.id, { completed: true })
  assert.strictEqual(res.status, 200)
  assert.strictEqual(res.body.completed, true)
  assert.strictEqual(res.body.title, 'Patch me')
  assert.strictEqual(res.body.description, 'keep me')
})

test('PATCH errors: empty body, wrong type, unknown field, 404', async () => {
  const created = await api('POST', '/api/tasks', { title: 'Patch errors' })
  const id = created.body.id
  assert.strictEqual((await api('PATCH', '/api/tasks/' + id, {})).status, 400)
  assert.strictEqual((await api('PATCH', '/api/tasks/' + id, { completed: 'yes' })).status, 400)
  assert.strictEqual((await api('PATCH', '/api/tasks/' + id, { priority: 'high' })).status, 400)
  assert.strictEqual((await api('PATCH', '/api/tasks/' + FAKE_ID, { completed: true })).status, 404)
})

test('DELETE /api/tasks/:id deletes a task, then 404', async () => {
  const created = await api('POST', '/api/tasks', { title: 'Delete me' })
  const res = await api('DELETE', '/api/tasks/' + created.body.id)
  assert.strictEqual(res.status, 200)
  assert.strictEqual(res.body.message, 'Task deleted successfully')
  assert.strictEqual(res.body.id, created.body.id)

  assert.strictEqual((await api('GET', '/api/tasks/' + created.body.id)).status, 404)
  assert.strictEqual((await api('DELETE', '/api/tasks/' + created.body.id)).status, 404)
})

test('DELETE /api/tasks?completed=true deletes only completed tasks', async () => {
  const a = await api('POST', '/api/tasks', { title: 'Done 1' })
  const b = await api('POST', '/api/tasks', { title: 'Done 2' })
  await api('PATCH', '/api/tasks/' + a.body.id, { completed: true })
  await api('PATCH', '/api/tasks/' + b.body.id, { completed: true })

  const before = await api('GET', '/api/tasks?completed=false')
  const res = await api('DELETE', '/api/tasks?completed=true')
  assert.strictEqual(res.status, 200)
  assert.ok(res.body.deletedCount >= 2)

  const after = await api('GET', '/api/tasks')
  assert.ok(after.body.tasks.every((t) => t.completed === false))
  assert.strictEqual(after.body.count, before.body.count) // pending tasks are safe

  // nothing left to delete -> still 200 with 0
  assert.strictEqual((await api('DELETE', '/api/tasks?completed=true')).body.deletedCount, 0)
})

test('DELETE /api/tasks without completed=true is refused (400)', async () => {
  const before = await api('GET', '/api/tasks')
  const res = await api('DELETE', '/api/tasks')
  assert.strictEqual(res.status, 400)
  const after = await api('GET', '/api/tasks')
  assert.strictEqual(after.body.count, before.body.count)
})

test('health route, root route and unknown route', async () => {
  const health = await api('GET', '/api/health')
  assert.strictEqual(health.status, 200)
  assert.strictEqual(health.body.status, 'ok')

  assert.strictEqual((await api('GET', '/')).status, 200)

  const unknown = await api('GET', '/api/nothing-here')
  assert.strictEqual(unknown.status, 404)
  assert.strictEqual(unknown.body.error, 'Not Found')
})

test('CORS header is sent for the allowed React address', async () => {
  const res = await fetch(baseUrl + '/api/tasks', { headers: { Origin: 'http://localhost:5173' } })
  assert.strictEqual(res.headers.get('access-control-allow-origin'), 'http://localhost:5173')
})
