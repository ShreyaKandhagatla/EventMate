import React, { useEffect, useState } from 'react';
import BookingForm from './BookingForm';
import { fetchEvents, updateEvent, deleteEvent } from '../api/api';
import './EventList.css';
const EventList = ({ refresh, onBooking }) => {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [editingEvent, setEditingEvent] = useState(null);
  const [editData, setEditData] = useState({ title: '', description: '', date: '', location: '', totalTickets: '', ticketsAvailable: '' });

  const getEvents = async () => {
    const res = await fetchEvents();
    setEvents(res.data);
  };

  useEffect(() => {
    getEvents();
  }, [refresh]);

  // Start editing
  const handleEdit = (event) => {
    setEditingEvent(event._id);
    setEditData({ ...event, date: event.date.slice(0, 10) });
  };

  // Save edits
  const saveEdit = async (id) => {
    await updateEvent(id, editData);
    setEditingEvent(null);
    getEvents();
  };

  // Delete event
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      await deleteEvent(id);
      getEvents();
    }
  };

  return (
    <div>
      <h2>All Events</h2>
      {events.map((event) => (
        <div key={event._id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
          {editingEvent === event._id ? (
            <div>
              <input value={editData.title} onChange={(e) => setEditData({ ...editData, title: e.target.value })} />
              <input value={editData.description} onChange={(e) => setEditData({ ...editData, description: e.target.value })} />
              <input type="date" value={editData.date} onChange={(e) => setEditData({ ...editData, date: e.target.value })} />
              <input value={editData.location} onChange={(e) => setEditData({ ...editData, location: e.target.value })} />
              <input type="number" value={editData.totalTickets} onChange={(e) => setEditData({ ...editData, totalTickets: e.target.value })} />
              <input type="number" value={editData.ticketsAvailable} onChange={(e) => setEditData({ ...editData, ticketsAvailable: e.target.value })} />
              <button onClick={() => saveEdit(event._id)}>Save</button>
              <button onClick={() => setEditingEvent(null)}>Cancel</button>
            </div>
          ) : (
            <div>
              <h3>{event.title}</h3>
              <p>{event.description}</p>
              <p>Date: {new Date(event.date).toLocaleDateString()}</p>
              <p>Location: {event.location}</p>
              <p>Tickets Available: {event.ticketsAvailable}</p>
              <button className="book-btn" onClick={() => setSelectedEvent(event)}>Book Tickets</button>
              <button className="book-btn" onClick={() => handleEdit(event)}>Edit</button>
              <button className="delete-btn" onClick={() => handleDelete(event._id)}>Delete</button>
            </div>
          )}
        </div>
      ))}

      {selectedEvent && (
        <BookingForm
          event={selectedEvent}
          onClose={() => {
            setSelectedEvent(null);
            onBooking();
          }}
        />
      )}
    </div>
  );
};

export default EventList;
