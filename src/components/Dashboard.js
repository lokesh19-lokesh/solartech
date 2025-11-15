import React from 'react';
import './Dashboard.css';

const Dashboard = ({ userType, onLogout }) => {
  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>SolarTech Dashboard</h1>
        <button onClick={onLogout}>Logout</button>
      </header>
      <main className="dashboard-main">
        <h2>Welcome, {userType === 'admin' ? 'Admin' : 'User'}!</h2>
        {userType === 'admin' ? (
          <div className="admin-content">
            <h3>Admin Dashboard</h3>
            <p>As an admin, you have full control over the system.</p>
            <div className="dashboard-grid">
              <div className="dashboard-card">
                <h4>User Management</h4>
                <p>Manage user accounts, roles, and permissions.</p>
                <button>Manage Users</button>
              </div>
              <div className="dashboard-card">
                <h4>System Reports</h4>
                <p>View detailed reports on system usage and performance.</p>
                <button>View Reports</button>
              </div>
              <div className="dashboard-card">
                <h4>Settings</h4>
                <p>Configure system settings and preferences.</p>
                <button>System Settings</button>
              </div>
              <div className="dashboard-card">
                <h4>Analytics</h4>
                <p>Access advanced analytics and insights.</p>
                <button>View Analytics</button>
              </div>
            </div>
          </div>
        ) : (
          <div className="user-content">
            <h3>User Dashboard</h3>
            <p>Access your personal services and information.</p>
            <div className="dashboard-grid">
              <div className="dashboard-card">
                <h4>My Profile</h4>
                <p>View and update your personal information.</p>
                <button>View Profile</button>
              </div>
              <div className="dashboard-card">
                <h4>Services</h4>
                <p>Browse and access available services.</p>
                <button>Access Services</button>
              </div>
              <div className="dashboard-card">
                <h4>Activity History</h4>
                <p>Review your recent activities and transactions.</p>
                <button>View History</button>
              </div>
              <div className="dashboard-card">
                <h4>Support</h4>
                <p>Get help and contact support.</p>
                <button>Contact Support</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
