import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from './auth';
import './auth.css';

function LoginPage() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!identifier || !password) {
      setError('Mohon isi Email/Username dan Password');
      return;
    }
    const result = login({ identifier, password });
    if (!result.ok) {
      setError(result.error || 'Login gagal');
      return;
    }
    alert('Login berhasil');
    navigate('/app');
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Masuk</h1>
        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          <div className="form-group">
            <label htmlFor="identifier">Email atau Username</label>
            <input
              id="identifier"
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="email@domain.com atau username"
              autoComplete="username"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="password-field">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
              <button type="button" className="toggle-btn" onClick={() => setShowPassword((v) => !v)}>
                {showPassword ? 'Sembunyi' : 'Tampilkan'}
              </button>
            </div>
          </div>

          {error && <div className="error-text" role="alert">{error}</div>}

          <button type="submit" className="primary-btn">Login</button>
        </form>

        <div className="auth-links">
          <Link to="/reset-password">Lupa Password?</Link>
        </div>

        <div className="auth-footer">
          Belum punya akun? <Link to="/register">Daftar</Link>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;

