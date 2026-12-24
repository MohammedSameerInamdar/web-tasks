// writes one line in the console for every request
// example: [2026-12-24T10:00:00.000Z] GET /home 200 3ms
function logRequest(req, res, startTime) {
  const time = Date.now() - startTime
  const line = `[${new Date().toISOString()}] ${req.method} ${req.url} ${res.statusCode} ${time}ms`
  console.log(line)
}

module.exports = { logRequest }
