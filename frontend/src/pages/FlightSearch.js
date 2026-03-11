import React, { useState, useEffect } from 'react';
import axios from 'axios';

function FlightSearch() {
  const [flights, setFlights] = useState([]);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [bookingMsg, setBookingMsg] = useState('');
  const [seatInputs, setSeatInputs] = useState({});

  const token = localStorage.getItem('token');

  const fetchFlights = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.get('http://localhost:5000/api/flights');
      setFlights(res.data);
    } catch(err) {
      setError('Failed to load flights');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchFlights();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setBookingMsg('');
    try {
      let query = new URLSearchParams();
      if(from) query.append('from', from);
      if(to) query.append('to', to);
      if(date) query.append('date', date);
      const res = await axios.get(`http://localhost:5000/api/flights/search?${query.toString()}`);
      setFlights(res.data);
    } catch(err) {
      setError('Search failed');
    }
    setLoading(false);
  };

  const handleBook = async (flightId) => {
    const seats = seatInputs[flightId] || 1;
    setBookingMsg('');
    setError('');
    try {
      await axios.post('http://localhost:5000/api/bookings',
        { flightId, numberOfSeats: parseInt(seats) },
        { headers: { Authorization: `Bearer ${token}` }}
      );
      setBookingMsg('Booking successful!');
      fetchFlights();
    } catch(err) {
      setError(err.response?.data?.msg || 'Booking failed');
    }
  };

  const updateSeats = (flightId, val) => {
    setSeatInputs(prev => ({...prev, [flightId]: val}));
  };

  return (
    <div>
      <h2>Search Flights</h2>
      <form className="search-form" onSubmit={handleSearch}>
        <div className="form-group">
          <label>From</label>
          <input type="text" value={from} onChange={e=>setFrom(e.target.value)} placeholder="City" />
        </div>
        <div className="form-group">
          <label>To</label>
          <input type="text" value={to} onChange={e=>setTo(e.target.value)} placeholder="City" />
        </div>
        <div className="form-group">
          <label>Date</label>
          <input type="date" value={date} onChange={e=>setDate(e.target.value)} />
        </div>
        <button className="btn" type="submit">Search</button>
      </form>

      {bookingMsg && <div className="success-msg">{bookingMsg}</div>}
      {error && <div className="error-msg">{error}</div>}
      {loading && <p>Loading...</p>}

      {!loading && flights.length === 0 && <p>No flights found.</p>}

      {flights.map(flight => (
        <div className="flight-card" key={flight._id}>
          <div className="flight-info">
            <h3>{flight.flightNumber}</h3>
            <p>{flight.from} &rarr; {flight.to}</p>
            <p>Date: {new Date(flight.date).toLocaleDateString()}</p>
            <p>Available Seats: {flight.availableSeats}</p>
          </div>
          <div style={{textAlign:'right'}}>
            <div className="flight-price">${flight.price}</div>
            {token && (
              <div className="flight-actions" style={{marginTop:'8px'}}>
                <input
                  type="number" min="1" max={flight.availableSeats}
                  value={seatInputs[flight._id] || 1}
                  onChange={e => updateSeats(flight._id, e.target.value)}
                />
                <button className="btn btn-sm" onClick={() => handleBook(flight._id)}>Book</button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default FlightSearch;
