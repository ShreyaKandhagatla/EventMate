import React, { useState } from 'react';
import { createEvent } from '../api/api';

const EventForm = ({ onEventCreated }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    location: '',
    totalTickets: '',
    ticketsAvailable: ''
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createEvent(formData);
    alert('Event Created!');
    setFormData({
      title: '',
      description: '',
      date: '',
      location: '',
      totalTickets: '',
      ticketsAvailable: ''
    });
    onEventCreated(); // notify parent to refresh EventList
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="title" placeholder="Title" value={formData.title} onChange={handleChange} required />
      <input name="description" placeholder="Description" value={formData.description} onChange={handleChange} required />
      <input name="date" type="date" value={formData.date} onChange={handleChange} required />
      <input name="location" placeholder="Location" value={formData.location} onChange={handleChange} required />
      <input name="totalTickets" type="number" placeholder="Total Tickets" value={formData.totalTickets} onChange={handleChange} required />
      <input name="ticketsAvailable" type="number" placeholder="Tickets Available" value={formData.ticketsAvailable} onChange={handleChange} required />
      <button type="submit">Create Event</button>
    </form>
  );
};

export default EventForm;
