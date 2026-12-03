import { useState } from "react";
import "./Login.css";

export default function Login({ onLoginSuccess, onBack }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    setError("");

    const endpoint = isSignUp ? "/api/signup" : "/api/login";
    const payload = isSignUp ? { name, email, password } : { email, password };

    try {
      const response = await fetch(`http://localhost:5000${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Request failed");
        return;
      }

      // Logs the user in immediately and loads Home page with their name
      onLoginSuccess(data.user.name);
    } catch (err) {
      setError(
        'Cannot reach backend. Make sure "node server.js" is running on port 5000.',
      );
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <h2 className="login-brand">☀️ SunPeak Solar</h2>
          <p className="login-subtitle">
            {isSignUp
              ? "Create a new solar account"
              : "Sign in to access your solar portal"}
          </p>
        </div>

        {error && <div className="error-msg">{error}</div>}

        {isSignUp && (
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              className="form-input"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        )}

        <div className="form-group">
          <label>Email Address</label>
          <input
            type="text"
            className="form-input"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
          {isSignUp ? "Sign Up" : "Sign In"}
        </button>

        <div className="toggle-mode">
          {isSignUp ? "Already have an account?" : "Don't have an account?"}
          <span
            className="toggle-link"
            onClick={() => {
              setIsSignUp(!isSignUp);
              setError("");
            }}
          >
            {isSignUp ? "Sign In" : "Sign Up"}
          </span>
        </div>

        <button type="button" onClick={onBack} className="btn-back">
          ← Back to Home
        </button>
      </div>
    </div>
  );
}
