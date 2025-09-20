const express = require('express');
const router = express.Router();
const { createBooking, getBookings, deleteBooking } = require('../controllers/bookingController');

// Create a new booking
router.post('/', createBooking);

// Get all bookings
router.get('/', getBookings);

// Delete a booking
router.delete('/:id', deleteBooking);

module.exports = router;
