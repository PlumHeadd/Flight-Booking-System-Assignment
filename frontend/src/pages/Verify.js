import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Verify() {
  const [email, setEmail] = useState(localStorage.getItem('verifyEmail') || '');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await axios.post('http://localhost:5000/api/auth/verify', { email, code });
      setSuccess(true);
      localStorage.removeItem('verifyEmail');
    } catch(err) {
      setError(err.response?.data?.msg || 'Verification failed');
    }
    setLoading(false);
  };

  if (success) {
    return (
      <div className="form-container">
        <h2>Verified!</h2>
        <div className="success-msg">Your email has been verified successfully!</div>
        <Link to="/login" className="btn" style={{display:'block', textAlign:'center', textDecoration:'none'}}>Go to Login</Link>
      </div>
    );
  }

  return (
    <div className="form-container">
      <h2>Verify Email</h2>
      {error && <div className="error-msg">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email</label>
          <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Verification Code</label>
          <input type="text" value={code} onChange={e=>setCode(e.target.value)} placeholder="Enter 6-digit code" maxLength={6} required />
        </div>
        <button className="btn" disabled={loading}>
          {loading ? 'Verifying...' : 'Verify'}
        </button>
      </form>
    </div>
  );
}

export default Verify;
