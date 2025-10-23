import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from './auth';
import './auth.css';

function isStrongPassword(value) {
  // minimal 8 karakter, mengandung huruf, angka, dan simbol
  const lengthOk = value.length >= 8;
  const hasLetter = /[A-Za-z]/.test(value);
  const hasNumber = /\d/.test(value);
  const hasSymbol = /[^A-Za-z0-9]/.test(value);
  return lengthOk && hasLetter && hasNumber && hasSymbol;
}

function RegisterPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!fullName || !email || !username || !password || !confirmPassword) {
      setError('Mohon lengkapi semua field');
      return;
    }
    if (password !== confirmPassword) {
      setError('Password dan konfirmasi tidak sama');
      return;
    }
    if (!isStrongPassword(password)) {
      setError('Password harus minimal 8 karakter dan mengandung huruf, angka, dan simbol');
      return;
    }
    if (!agree) {
      setError('Anda harus menyetujui syarat dan ketentuan');
      return;
    }
    const result = registerUser({ fullName, email, username, password });
    if (!result.ok) {
      setError(result.error || 'Registrasi gagal');
      return;
    }
    alert('Registrasi berhasil. Silakan login.');
    navigate('/login');
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Daftar</h1>
        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          <div className="form-group">
            <label htmlFor="fullName">Nama Lengkap</label>
            <input id="fullName" type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
          </div>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input id="username" type="text" value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" />
          </div>
          <div className="form-group">
            <label htmlFor="confirmPassword">Konfirmasi Password</label>
            <input id="confirmPassword" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} autoComplete="new-password" />
          </div>
          <div className="form-group checkbox">
            <label>
              <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
              <span>Saya menyetujui syarat dan ketentuan</span>
            </label>
          </div>

          {error && <div className="error-text" role="alert">{error}</div>}

          <button type="submit" className="primary-btn">Register</button>
        </form>
        <div className="auth-footer">
          Sudah punya akun? <Link to="/login">Masuk</Link>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;

