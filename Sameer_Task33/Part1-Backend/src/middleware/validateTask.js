// checks the data sent by the client before it reaches the controller
const ApiError = require('../utils/ApiError')

const ALLOWED_FIELDS = ['title', 'description', 'completed']
const ALLOWED_SORT = ['createdAt', '-createdAt', 'title', '-title']

function checkTitle(value, errors) {
  if (typeof value !== 'string') {
    errors.push('title must be a string')
    return
  }
  const title = value.trim()
  if (title.length === 0) {
    errors.push('title is required and can not be empty')
  } else if (title.length > 100) {
    errors.push('title must be 100 characters or less')
  }
}

function checkDescription(value, errors) {
  if (typeof value !== 'string') {
    errors.push('description must be a string')
  } else if (value.trim().length > 500) {
    errors.push('description must be 500 characters or less')
  }
}

function checkCompleted(value, errors) {
  if (typeof value !== 'boolean') {
    errors.push('completed must be true or false')
  }
}

// the body must be a JSON object like { "title": "..." }
function getBody(req) {
  const body = req.body
  if (body === undefined || body === null || typeof body !== 'object' || Array.isArray(body)) {
    throw new ApiError(400, 'Validation failed', ['request body must be a JSON object'])
  }
  return body
}

function throwIfErrors(errors) {
  if (errors.length > 0) {
    throw new ApiError(400, 'Validation failed', errors)
  }
}

function unknownFields(body) {
  return Object.keys(body).filter((key) => !ALLOWED_FIELDS.includes(key))
}

// POST: title is required, description is optional
// (id, completed, createdAt and updatedAt sent by the client are ignored)
function validateCreate(req, res, next) {
  const body = getBody(req)
  const errors = []

  checkTitle(body.title, errors)
  if (body.description !== undefined) checkDescription(body.description, errors)
  throwIfErrors(errors)

  req.body = { title: body.title.trim() }
  if (body.description !== undefined) req.body.description = body.description.trim()
  next()
}

// PUT: replaces the task, title is required
function validateReplace(req, res, next) {
  const body = getBody(req)
  const errors = []

  const unknown = unknownFields(body)
  if (unknown.length > 0) errors.push('unknown field(s): ' + unknown.join(', '))

  checkTitle(body.title, errors)
  if (body.description !== undefined) checkDescription(body.description, errors)
  if (body.completed !== undefined) checkCompleted(body.completed, errors)
  throwIfErrors(errors)

  const clean = { title: body.title.trim() }
  if (body.description !== undefined) clean.description = body.description.trim()
  if (body.completed !== undefined) clean.completed = body.completed
  req.body = clean
  next()
}

// PATCH: at least one field, only the sent fields are checked
function validateUpdatePart(req, res, next) {
  const body = getBody(req)
  const errors = []

  const unknown = unknownFields(body)
  if (unknown.length > 0) errors.push('unknown field(s): ' + unknown.join(', '))

  const sent = Object.keys(body).filter((key) => ALLOWED_FIELDS.includes(key))
  if (sent.length === 0 && unknown.length === 0) {
    errors.push('send at least one field to update (title, description or completed)')
  }

  if (body.title !== undefined) checkTitle(body.title, errors)
  if (body.description !== undefined) checkDescription(body.description, errors)
  if (body.completed !== undefined) checkCompleted(body.completed, errors)
  throwIfErrors(errors)

  const clean = {}
  if (body.title !== undefined) clean.title = body.title.trim()
  if (body.description !== undefined) clean.description = body.description.trim()
  if (body.completed !== undefined) clean.completed = body.completed
  req.body = clean
  next()
}

// GET /api/tasks?completed=true&search=react&sort=-createdAt
function validateListQuery(req, res, next) {
  const { completed, search, sort } = req.query
  const errors = []

  if (completed !== undefined && completed !== 'true' && completed !== 'false') {
    errors.push('completed must be true or false')
  }
  if (search !== undefined && typeof search !== 'string') {
    errors.push('search must be a single text')
  }
  if (sort !== undefined && !ALLOWED_SORT.includes(sort)) {
    errors.push('sort must be one of: ' + ALLOWED_SORT.join(', '))
  }

  throwIfErrors(errors)
  next()
}

module.exports = { validateCreate, validateReplace, validateUpdatePart, validateListQuery }
