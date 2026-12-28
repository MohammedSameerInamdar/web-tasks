const mongoose = require('mongoose')

// connects to MongoDB using the link in the MONGODB_URI variable
async function connectDB() {
  const uri = process.env.MONGODB_URI

  if (!uri) {
    throw new Error('MONGODB_URI is missing. Add it to the .env file (see .env.example).')
  }

  await mongoose.connect(uri)
  console.log('MongoDB connected')
}

module.exports = connectDB
