import React, { useState } from 'react';
import EventForm from './components/EventForm';
import EventList from './components/EventList';
import BookingList from './components/BookingList';
import './App.css';

function App() {
  const [refreshEvents, setRefreshEvents] = useState(false);
  const [refreshBookings, setRefreshBookings] = useState(false);

  const triggerEventRefresh = () => setRefreshEvents(!refreshEvents);
  const triggerBookingRefresh = () => setRefreshBookings(!refreshBookings);

  return (
    <div className="App">
      <h1>EventMate </h1>
      <EventForm onEventCreated={triggerEventRefresh} />
      <EventList refresh={refreshEvents} onBooking={triggerBookingRefresh} />
      <BookingList refresh={refreshBookings} />
    </div>
  );
}

export default App;
