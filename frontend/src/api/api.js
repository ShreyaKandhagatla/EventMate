import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// ------------------ EVENTS ------------------

// Create new event
export const createEvent = (data) => axios.post(`${API_URL}/events`, data);

// Get all events
export const fetchEvents = () => axios.get(`${API_URL}/events`);

// Update event
export const updateEvent = (id, data) => axios.put(`${API_URL}/events/${id}`, data);

// Delete event
export const deleteEvent = (id) => axios.delete(`${API_URL}/events/${id}`);

// ------------------ BOOKINGS ------------------

// Create booking
export const createBooking = (data) => axios.post(`${API_URL}/bookings`, data);

// Get all bookings
export const fetchBookings = () => axios.get(`${API_URL}/bookings`);

// Delete booking
export const deleteBooking = (id) => axios.delete(`${API_URL}/bookings/${id}`);
