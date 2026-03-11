import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function BookingHistory() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.get('http://localhost:5000/api/bookings', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setBookings(res.data);
    } catch(err) {
      setError('Failed to load bookings');
    }
    setLoading(false);
  };

  const handleCancel = async (id) => {
    setMsg('');
    setError('');
    try {
      await axios.put(`http://localhost:5000/api/bookings/${id}/cancel`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMsg('Booking cancelled');
      fetchBookings();
    } catch(err) {
      setError(err.response?.data?.msg || 'Cancel failed');
    }
  };

  return (
    <div>
      <h2>My Bookings</h2>
      {msg && <div className="success-msg">{msg}</div>}
      {error && <div className="error-msg">{error}</div>}
      {loading && <p>Loading...</p>}

      {!loading && bookings.length === 0 && <p>No bookings yet.</p>}

      {bookings.map(booking => (
        <div className="booking-card" key={booking._id}>
          <div className="booking-info">
            <p><strong>Flight:</strong> {booking.flight?.flightNumber || 'N/A'}</p>
            <p><strong>Route:</strong> {booking.flight?.from} &rarr; {booking.flight?.to}</p>
            <p><strong>Date:</strong> {booking.flight?.date ? new Date(booking.flight.date).toLocaleDateString() : 'N/A'}</p>
            <p><strong>Seats:</strong> {booking.numberOfSeats}</p>
            <p><strong>Total Price:</strong> ${booking.totalPrice}</p>
            <p><strong>Booked on:</strong> {new Date(booking.bookingDate || booking.createdAt).toLocaleDateString()}</p>
            <p>
              <strong>Status: </strong>
              <span className={booking.status === 'confirmed' ? 'status-confirmed' : 'status-cancelled'}>
                {booking.status}
              </span>
            </p>
          </div>
          <div>
            {booking.status === 'confirmed' && (
              <button className="btn btn-danger btn-sm" onClick={() => handleCancel(booking._id)}>
                Cancel
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default BookingHistory;
