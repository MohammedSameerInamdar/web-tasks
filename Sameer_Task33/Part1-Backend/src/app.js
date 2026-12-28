const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const taskRoutes = require('./routes/task.routes')
const notFound = require('./middleware/notFound')
const errorHandler = require('./middleware/errorHandler')

const app = express()

// only the React app addresses written in CLIENT_ORIGIN can call this API from a browser
const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())

app.use(cors({ origin: allowedOrigins }))
app.use(express.json({ limit: '10kb' })) // reads JSON bodies into req.body

app.get('/', (req, res) => {
  res.json({ message: 'To-Do List API is running', tasksUrl: '/api/tasks', healthUrl: '/api/health' })
})

app.get('/api/health', (req, res) => {
  const connected = mongoose.connection.readyState === 1
  res.status(connected ? 200 : 503).json({
    status: connected ? 'ok' : 'database not connected',
    time: new Date().toISOString(),
  })
})

app.use('/api/tasks', taskRoutes)

// these two must be the last
app.use(notFound)
app.use(errorHandler)

module.exports = app
