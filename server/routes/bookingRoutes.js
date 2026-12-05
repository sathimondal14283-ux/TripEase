
const express = require('express')
const router = express.Router()

const Booking = require('../models/Booking')
const Destination = require('../models/Destination')
const protect = require('../middleware/authMiddleware')
const authorizeRoles = require('../middleware/roleMiddleware')

// Create a booking
router.post('/', protect, async (req, res) => {
  try {
    const { destinationId, travelDate, numberOfPeople } = req.body

    if (!destinationId || !travelDate || !numberOfPeople) {
      return res.status(400).json({
        message: 'Please provide all booking details'
      })
    }

    const people = Number(numberOfPeople)

    if (!Number.isInteger(people) || people < 1) {
      return res.status(400).json({
        message: 'Number of people must be at least 1'
      })
    }

    const date = new Date(travelDate)

    if (Number.isNaN(date.getTime()) || date <= new Date()) {
      return res.status(400).json({
        message: 'Please select a valid future travel date'
      })
    }

    const destination = await Destination.findById(destinationId)

    if (!destination) {
      return res.status(404).json({
        message: 'Destination not found'
      })
    }

    const booking = await Booking.create({
      user: req.user.id,
      destination: destination._id,
      travelDate: date,
      numberOfPeople: people,
      totalPrice: destination.price * people
    })

    res.status(201).json({
      message: 'Booking request submitted successfully',
      booking
    })
  } catch (error) {
    res.status(400).json({
      message: error.message
    })
  }
})

// Get logged-in user's bookings
router.get('/my-bookings', protect, async (req, res) => {
  try {
    const bookings = await Booking.find({
      user: req.user.id
    }).populate('destination', 'name country price image')

    res.status(200).json(bookings)
  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
})

// Admin: Get all bookings
router.get('/all', protect, authorizeRoles('admin'), async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('user', 'name email')
      .populate('destination', 'name country price')

    res.status(200).json(bookings)
  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
})

// Admin: Update booking status
router.put('/:id/status', protect, authorizeRoles('admin'), async (req, res) => {
  try {
    const { status } = req.body

    if (!['pending', 'approved', 'rejected'].includes(status)) {
      return res.status(400).json({
        message: 'Invalid booking status'
      })
    }

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    )
      .populate('user', 'name email')
      .populate('destination', 'name country price')

    if (!booking) {
      return res.status(404).json({
        message: 'Booking not found'
      })
    }

    res.status(200).json({
      message: 'Booking status updated successfully',
      booking
    })
  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
})

module.exports = router
