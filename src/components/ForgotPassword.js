import React, { useState } from "react";
import "./Login.css";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Reset password for:", email);
    // ganti dengan Firebase sendPasswordResetEmail jika sudah siap
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2 className="login-title">Reset Password</h2>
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
          <button type="submit" className="sign-btn">Send Reset Link</button>
        </form>
      </div>
    </div>
  );
}