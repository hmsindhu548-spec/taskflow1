const mongoose = require('mongoose')

async function connectDB() {
  const { MONGODB_URI } = process.env

  if (!MONGODB_URI) {
    throw new Error('MONGODB_URI is missing. Set it in server/.env before starting the API.')
  }

  await mongoose.connect(MONGODB_URI, {
    serverSelectionTimeoutMS: 5000,
  })

  console.log('MongoDB connected successfully.')
}

module.exports = connectDB
