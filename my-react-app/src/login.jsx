import { useState } from "react";
import "./Login.css";

export default function Login({ onLoginSuccess, onBack }) {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    onLoginSuccess(name || "User");
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <h2 className="login-brand">☀️ SunPeak Solar</h2>
          <p className="login-subtitle">Sign in to access your solar portal</p>
        </div>

        <div className="form-group">
          <label>Email or Name</label>
          <input
            type="text"
            className="form-input"
            placeholder="Enter your name or email"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            className="form-input"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="button" onClick={handleSubmit} className="btn-submit">
          Sign In
        </button>

        <button type="button" onClick={onBack} className="btn-back">
          ← Back to Home
        </button>
      </div>
    </div>
  );
}
