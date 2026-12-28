const http = require('http')

// one place that turns every error into the same JSON format:
// { status, error, message, details }
function errorHandler(err, req, res, next) {
  let status = err.status || 500
  let message = err.message
  let details = err.details

  if (err.type === 'entity.parse.failed') {
    // the client sent broken JSON
    status = 400
    message = 'Invalid JSON in the request body'
  } else if (err.type === 'entity.too.large') {
    status = 413
    message = 'The request body is too large'
  } else if (err.name === 'ValidationError') {
    // validation error of mongoose
    status = 400
    message = 'Validation failed'
    details = Object.values(err.errors).map((e) => e.message)
  } else if (err.name === 'CastError') {
    status = 400
    message = 'Invalid value for ' + err.path
  }

  // do not show the real problem of the server to the client
  if (status >= 500) {
    console.error(err)
    message = 'Something went wrong on the server'
    details = undefined
  }

  const body = { status: status, error: http.STATUS_CODES[status], message: message }
  if (details) body.details = details

  res.status(status).json(body)
}

module.exports = errorHandler
