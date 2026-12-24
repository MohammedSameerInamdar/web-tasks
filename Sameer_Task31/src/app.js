const http = require('http')
const { handleRequest } = require('./router')
const { sendError } = require('./fileHandler')
const { logRequest } = require('./logger')

// creates the server (the server is started in server.js)
function createServer() {
  return http.createServer(async (req, res) => {
    const startTime = Date.now()

    // write the log line when the response is finished
    res.on('finish', () => logRequest(req, res, startTime))

    try {
      await handleRequest(req, res)
    } catch (err) {
      // anything unexpected becomes a 500 error page and the server keeps running
      console.error('Error while handling ' + req.url + ':', err.message)

      if (!res.headersSent) {
        await sendError(res, 500)
      } else {
        res.end()
      }
    }
  })
}

module.exports = { createServer }
