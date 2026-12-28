require('dotenv').config({ quiet: true })

const mongoose = require('mongoose')
const app = require('./src/app')
const connectDB = require('./src/config/db')

const PORT = process.env.PORT || 5000

async function startServer() {
  try {
    await connectDB()

    const server = app.listen(PORT, () => {
      console.log('Server is running on port ' + PORT)
    })

    // hosting sites send SIGTERM when they stop the server
    process.on('SIGTERM', () => {
      console.log('Stopping the server...')
      server.close(async () => {
        await mongoose.connection.close()
        process.exit(0)
      })
    })
  } catch (err) {
    console.error('Could not start the server:', err.message)
    process.exit(1)
  }
}

startServer()
