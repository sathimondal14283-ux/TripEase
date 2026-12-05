
const express = require('express')
const router = express.Router()

const Destination = require('../models/Destination')
const protect = require('../middleware/authMiddleware')
const authorizeRoles = require('../middleware/roleMiddleware')

// Get all destinations
router.get('/', async (req, res) => {
  try {
    const destinations = await Destination.find()
    res.status(200).json(destinations)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get single destination
router.get('/:id', async (req, res) => {
  try {
    const destination = await Destination.findById(req.params.id)

    if (!destination) {
      return res.status(404).json({ message: 'Destination not found' })
    }

    res.status(200).json(destination)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Add destination (Admin only)
router.post('/', protect, authorizeRoles('admin'), async (req, res) => {
  try {
    const destination = await Destination.create(req.body)
    res.status(201).json(destination)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// Update destination (Admin only)
router.put('/:id', protect, authorizeRoles('admin'), async (req, res) => {
  try {
    const destination = await Destination.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!destination) {
      return res.status(404).json({ message: 'Destination not found' })
    }

    res.status(200).json(destination)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// Delete destination (Admin only)
router.delete('/:id', protect, authorizeRoles('admin'), async (req, res) => {
  try {
    const destination = await Destination.findByIdAndDelete(req.params.id)

    if (!destination) {
      return res.status(404).json({ message: 'Destination not found' })
    }

    res.status(200).json({ message: 'Destination deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router
