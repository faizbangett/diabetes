import React, { useState } from "react";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // ganti dengan request API jika sudah ada backend
    console.log("Email:", email, "Password:", password);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="logo-section">
          {/* contoh logo sederhana (tetes air + plus) */}
          <div className="drop-icon">💧</div>
          <h1 className="brand">
            Diabetes<br />Management
          </h1>
        </div>

        <h2 className="login-title">Login</h2>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <a href="#" className="forgot-link">Forgot password?</a>
          </div>

          <button type="submit" className="sign-btn">Sign in</button>
        </form>

        <p className="signup-text">
          Don’t have an account? <a href="#">Sign up</a>
        </p>

        <p className="two-factor">
          Two-factor authentication is required
        </p>
      </div>
    </div>
  );
}