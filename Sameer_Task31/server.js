const { createServer } = require('./src/app')
const { PORT, HOST } = require('./src/config')

const server = createServer()

server.listen(PORT, HOST, () => {
  console.log(`Server is running at http://localhost:${PORT}`)
  console.log('Try: /home  /about  /contact  /services  /api/status')
})

// friendly message if the port is already used by another program
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Close the other program or set another PORT.`)
  } else {
    console.error('Server error:', err.message)
  }
  process.exit(1)
})

// hosting sites send SIGTERM when they stop the server, so close it properly
process.on('SIGTERM', () => {
  console.log('Stopping the server...')
  server.close(() => process.exit(0))
})
