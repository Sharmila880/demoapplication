import React from "react";
import "./homepage.css";

function Homepage() {
  return (
    <div className="homepage-container">
      <h1>🌟 Welcome to Demo Application 🌟</h1>
      <p className="subtitle">
        A simple React project with Login, Registration, and Dashboard.
      </p>

      <div className="homepage-buttons">
        <button onClick={() => window.location.href = "/login"}>Login</button>
        <button onClick={() => window.location.href = "/register"}>Register</button>
        <button onClick={() => window.location.href = "/dashboard"}>Go to Dashboard</button>
      </div>
    </div>
  );
}

export default Homepage;