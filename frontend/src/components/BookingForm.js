import React, { useState } from 'react';
import { createBooking } from '../api/api';

const BookingForm = ({ event, onClose }) => {
  const [formData, setFormData] = useState({ name: '', email: '', ticketsBooked: '' });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createBooking({ ...formData, event: event._id });
    alert('Booking Successful!');
    onClose();
  };

  return (
    <div style={{ border: '1px solid #333', padding: '10px', marginTop: '10px' }}>
      <h3>Book Tickets for {event.title}</h3>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required />
        <input name="email" type="email" placeholder="Your Email" value={formData.email} onChange={handleChange} required />
        <input name="ticketsBooked" type="number" placeholder="Number of Tickets" value={formData.ticketsBooked} onChange={handleChange} required min="1" max={event.ticketsAvailable} />
        <button type="submit">Book</button>
        <button type="button" onClick={onClose} style={{ marginLeft: '10px' }}>Cancel</button>
      </form>
    </div>
  );
};

export default BookingForm;
