import React from "react";
import "./dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard-container">
      <h2>📊 User Dashboard</h2>
      <p>Welcome back! Here are some quick insights:</p>

      <div className="dashboard-cards">
        <div className="card">
          <h3>Profile</h3>
          <p>Update your personal details and account settings.</p>
        </div>
        <div className="card">
          <h3>Activities</h3>
          <p>Track your recent logins, registrations and actions.</p>
        </div>
        <div className="card">
          <h3>Notifications</h3>
          <p>Stay updated with the latest alerts and messages.</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;