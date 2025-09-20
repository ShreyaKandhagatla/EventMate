const Booking = require('../models/Booking');
const Event = require('../models/Event');

// Create a new booking
const createBooking = async (req, res) => {
  try {
    const { event, name, email, ticketsBooked } = req.body;

    // Check if event exists
    const eventData = await Event.findById(event);
    if (!eventData) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check if enough tickets available
    if (eventData.ticketsAvailable < ticketsBooked) {
      return res.status(400).json({ message: 'Not enough tickets available' });
    }

    // Deduct booked tickets from event
    eventData.ticketsAvailable -= ticketsBooked;
    await eventData.save();

    // Create booking
    const booking = await Booking.create({ event, name, email, ticketsBooked });
    res.status(201).json(booking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get all bookings
const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().populate('event');
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete a booking
const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    // Add back tickets to event
    const event = await Event.findById(booking.event);
    if (event) {
      event.ticketsAvailable += booking.ticketsBooked;
      await event.save();
    }

    res.status(200).json({ message: 'Booking cancelled successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createBooking, getBookings, deleteBooking };
