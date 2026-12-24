// simple test: starts the server on a free port and checks every route
// run it with: npm test
const http = require('http')
const { createServer } = require('../src/app')

// sends a request and gives back the status, headers and body
function request(port, method, path) {
  return new Promise((resolve, reject) => {
    const req = http.request({ host: 'localhost', port, method, path }, (res) => {
      let body = ''
      res.on('data', (chunk) => (body += chunk))
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body }))
    })
    req.on('error', reject)
    req.end()
  })
}

// each test: what we send, and what we expect back
const tests = [
  { name: 'GET /home', method: 'GET', path: '/home', status: 200, type: 'text/html', text: 'Fresh clothes' },
  { name: 'GET /about', method: 'GET', path: '/about', status: 200, type: 'text/html', text: 'Our story' },
  { name: 'GET /contact', method: 'GET', path: '/contact', status: 200, type: 'text/html', text: 'Call us' },
  { name: 'GET /services (extra route)', method: 'GET', path: '/services', status: 200, type: 'text/html', text: 'Wash &amp; Fold' },
  { name: 'GET /api/status (extra route, JSON)', method: 'GET', path: '/api/status', status: 200, type: 'application/json', text: '"status": "ok"' },
  { name: 'GET / redirects to /home', method: 'GET', path: '/', status: 301, location: '/home' },
  { name: 'GET /home/ (trailing slash)', method: 'GET', path: '/home/', status: 200, type: 'text/html' },
  { name: 'GET /home?ref=test (query string)', method: 'GET', path: '/home?ref=test', status: 200, type: 'text/html' },
  { name: 'GET /css/style.css', method: 'GET', path: '/css/style.css', status: 200, type: 'text/css', text: '.header' },
  { name: 'HEAD /home (headers only)', method: 'HEAD', path: '/home', status: 200, type: 'text/html', emptyBody: true },
  { name: 'GET /pricing (unknown route) -> custom 404', method: 'GET', path: '/pricing', status: 404, type: 'text/html', text: 'Oops! Page not found' },
  { name: 'GET /css/missing.css -> 404', method: 'GET', path: '/css/missing.css', status: 404, type: 'text/html' },
  { name: 'GET /../server.js (path trick) -> 404', method: 'GET', path: '/%2e%2e/server.js', status: 404, type: 'text/html' },
  { name: 'GET /<script> (html in url is escaped)', method: 'GET', path: '/%3Cscript%3E', status: 404, type: 'text/html', text: '&lt;script&gt;', notText: '<script>alert' },
  { name: 'POST /home -> 405', method: 'POST', path: '/home', status: 405, type: 'text/html', allow: 'GET, HEAD' },
  { name: 'DELETE /about -> 405', method: 'DELETE', path: '/about', status: 405, type: 'text/html', allow: 'GET, HEAD' },
  { name: 'GET /%E0%A4%A (bad url) -> 400', method: 'GET', path: '/%E0%A4%A', status: 400, type: 'text/html' },
]

async function run() {
  const server = createServer()
  await new Promise((resolve) => server.listen(0, resolve)) // port 0 = any free port
  const port = server.address().port

  let passed = 0

  for (const t of tests) {
    const res = await request(port, t.method, t.path)
    const problems = []

    if (res.status !== t.status) problems.push(`status ${res.status}, expected ${t.status}`)
    if (t.type && !(res.headers['content-type'] || '').startsWith(t.type)) problems.push(`content-type ${res.headers['content-type']}`)
    if (t.text && !res.body.includes(t.text)) problems.push(`body does not contain "${t.text}"`)
    if (t.notText && res.body.includes(t.notText)) problems.push(`body contains "${t.notText}"`)
    if (t.location && res.headers.location !== t.location) problems.push(`location ${res.headers.location}`)
    if (t.allow && res.headers.allow !== t.allow) problems.push(`allow header ${res.headers.allow}`)
    if (t.emptyBody && res.body !== '') problems.push('HEAD response has a body')

    if (problems.length === 0) {
      passed++
      console.log(`PASS  ${t.name}  ->  ${res.status}`)
    } else {
      console.log(`FAIL  ${t.name}  ->  ${problems.join(', ')}`)
    }
  }

  server.close()
  console.log(`\n${passed} of ${tests.length} tests passed`)
  process.exit(passed === tests.length ? 0 : 1)
}

run()
