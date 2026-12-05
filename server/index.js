
const express = require('express')
const cors = require('cors')
require('dotenv').config()

const connectDB = require('./config/db')

const authRoutes = require('./routes/authRoutes')
const userRoutes = require('./routes/userRoutes')
const destinationRoutes = require('./routes/destinationRoutes')
const bookingRoutes = require('./routes/bookingRoutes')

const app = express()

app.use(cors({
  origin: 'http://localhost:5173'
}))

app.use(express.json())

// API Routes
app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/destinations', destinationRoutes)
app.use('/api/bookings', bookingRoutes)

// Test route
app.get('/', (req, res) => {
  res.send('TripEase Backend Server is Running!')
})

const startServer = async () => {
  try {
    await connectDB()

    app.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT}`)
    })
  } catch (error) {
    console.error('Server startup failed:', error.message)
    process.exit(1)
  }
}

startServer()
