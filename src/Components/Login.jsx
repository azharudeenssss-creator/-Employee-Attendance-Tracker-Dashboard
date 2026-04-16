import React, { useState } from "react";
import "../App.css";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [strengthScore, setStrengthScore] = useState(0); // 0–100 for meter
  const [error, setError] = useState("");

  // Calculate password strength score
  const checkStrength = (value) => {
    setPassword(value);
    let score = 0;

    if (value.length >= 6) score += 25;
    if (/[a-z]/.test(value)) score += 15;
    if (/[A-Z]/.test(value)) score += 20;
    if (/[0-9]/.test(value)) score += 20;
    if (/[^A-Za-z0-9]/.test(value)) score += 20;

    if (value.length === 0) score = 0; // reset if empty
    if (score > 100) score = 100; // cap at 100
    setStrengthScore(score);
  };

  const getStrengthColor = () => {
    if (strengthScore < 40) return "red";
    if (strengthScore < 70) return "orange";
    return "green";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username || !password) {
      setError("Please fill in all fields");
      return;
    }
    if (username === "admin" && password === "1234") {
      setError("");
      onLogin();
    } else {
      setError("Invalid credentials");
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h3><b>Welcome back!</b></h3>
      <h2>Employee Login</h2>

      {error && <div className="error-text">{error}</div>}

      <div className="form-group">
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>

      <div className="form-group">
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          value={password}
          onChange={(e) => checkStrength(e.target.value)}
        />
        <span
          className="toggle-eye"
          onClick={() => setShowPassword(!showPassword)}
        >
          👁️
        </span>
      </div>

      {/* Password strength meter */}
      {password && (
        <div className="strength-meter">
          <div
            className="strength-meter-fill"
            style={{
              width: `${strengthScore}%`,
              backgroundColor: getStrengthColor(),
            }}
          />
        </div>
      )}

      <button type="submit">Login</button>
    </form>
  );
}

export default Login;