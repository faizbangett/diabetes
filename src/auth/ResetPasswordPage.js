import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './auth.css';

function ResetPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      setMessage('Mohon masukkan email terdaftar');
      return;
    }
    // Mock: seolah mengirim email reset
    setMessage('Jika email terdaftar, tautan reset telah dikirim.');
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Atur Ulang Password</h1>
        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          {message && <div className="info-text">{message}</div>}
          <button type="submit" className="primary-btn">Kirim Tautan</button>
        </form>
        <div className="auth-footer">
          <Link to="/login">Kembali ke Login</Link>
        </div>
      </div>
    </div>
  );
}

export default ResetPasswordPage;

