import React, { useState } from "react";
import "./Login.css"; // You can use your existing CSS file

function Auth({ onLoginSuccess }) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const toggleMode = () => {
    setIsRegistering(!isRegistering);
    setError("");
    setSuccessMessage("");
    setCredentials({ username: "", password: "" }); // Clear inputs on switch
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");
    setLoading(true);

    // Dynamically choose the URL based on the mode
    const endpoint = isRegistering ? "register" : "login";
    const url = `http://localhost:5000/api/auth/${endpoint}`;

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `${isRegistering ? "Registration" : "Login"} failed`);
      }

      if (isRegistering) {
        // Registration success behavior
        setSuccessMessage("Registration successful! You can now log in.");
        setIsRegistering(false); // Flip back to login mode automatically
        setCredentials({ username: "", password: "" });
      } else {
        // Login success behavior
        localStorage.setItem("anso_token", data.token);
        localStorage.setItem("anso_user", JSON.stringify(data.user));
        onLoginSuccess();
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-brand">
          <div className="brand-logo">A</div>
          <h2>Anso Loan System</h2>
          <p>
            {isRegistering
              ? "Create an account to manage loans"
              : "Sign in to manage loans and clients"}
          </p>
        </div>

        {error && <div className="login-error" style={{ color: "red", marginBottom: "15px" }}>{error}</div>}
        {successMessage && <div className="login-success" style={{ color: "green", marginBottom: "15px" }}>{successMessage}</div>}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              name="username"
              placeholder="Enter your username"
              value={credentials.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              value={credentials.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="login-btn" disabled={loading}>
            {loading
              ? "Processing..."
              : isRegistering
              ? "Register Account"
              : "Login to Dashboard"}
          </button>
        </form>

        <div className="auth-toggle" style={{ marginTop: "20px", textAlign: "center" }}>
          <p style={{ fontSize: "14px", color: "#666" }}>
            {isRegistering ? "Already have an account?" : "Don't have an account?"}{" "}
            <button
              type="button"
              onClick={toggleMode}
              style={{
                background: "none",
                border: "none",
                color: "#007bff",
                cursor: "pointer",
                textDecoration: "underline",
                padding: 0,
                font: "inherit"
              }}
            >
              {isRegistering ? "Login here" : "Register here"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Auth;