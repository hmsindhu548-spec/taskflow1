require('dotenv').config()

const cors = require('cors')
const express = require('express')
const connectDB = require('./config/db')
const healthRoutes = require('./routes/healthRoutes')
const authRoutes = require('./routes/authRoutes')
const taskRoutes = require('./routes/taskRoutes')
const errorHandler = require('./middleware/errorHandler')
const notFound = require('./middleware/notFound')

const app = express()
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173,http://127.0.0.1:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

app.disable('x-powered-by')
app.use(cors({
  origin: allowedOrigins,
}))
app.use(express.json({ limit: '10kb' }))

app.get('/', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'TaskFlow API',
  })
})

app.use('/api', healthRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/tasks', taskRoutes)
app.use(notFound)
app.use(errorHandler)

const port = process.env.PORT || 5000

async function startServer() {
  await connectDB()

  app.listen(port, () => {
    console.log(`TaskFlow API listening on port ${port}`)
  })
}

startServer().catch((error) => {
  console.error(`Unable to start TaskFlow API: ${error.message}`)
  process.exitCode = 1
})
