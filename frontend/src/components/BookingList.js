import React, { useEffect, useState } from 'react';
import { fetchBookings, deleteBooking } from '../api/api';

const BookingList = ({ refresh }) => {
  const [bookings, setBookings] = useState([]);

  const getBookings = async () => {
    try {
      const res = await fetchBookings();
      setBookings(res.data);
    } catch (err) {
      console.error('Error fetching bookings:', err);
    }
  };

  useEffect(() => {
    getBookings();
  }, [refresh]); // refetch when refresh changes

  const handleCancelBooking = async (id) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await deleteBooking(id);
        getBookings(); // refresh list after deletion
        alert('Booking cancelled successfully!');
      } catch (err) {
        console.error('Error cancelling booking:', err);
        alert('Failed to cancel booking.');
      }
    }
  };

  return (
    <div>
      <h2>All Bookings</h2>
      {bookings.length === 0 && <p>No bookings yet.</p>}
      {bookings.map((b) => (
        <div key={b._id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
          <h3>Event: {b.event.title}</h3>
          <p>Name: {b.name}</p>
          <p>Email: {b.email}</p>
          <p>Tickets Booked: {b.ticketsBooked}</p>
          <button
            onClick={() => handleCancelBooking(b._id)}
            style={{ marginTop: '10px', backgroundColor: '#f44336', color: '#fff', border: 'none', padding: '5px 10px', cursor: 'pointer' }}
          >
            Cancel Booking
          </button>
        </div>
      ))}
    </div>
  );
};

export default BookingList;
