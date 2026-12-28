// an error that carries an HTTP status code (400, 404...) and optional details
class ApiError extends Error {
  constructor(status, message, details) {
    super(message)
    this.status = status
    this.details = details
  }
}

module.exports = ApiError
