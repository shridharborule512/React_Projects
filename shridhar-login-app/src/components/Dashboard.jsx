import React from 'react';
import { useAuth } from '../contexts/AuthContext';  // Note: ../ not ./
import Navbar from './Navbar';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div>
      <Navbar />
      <div className="dashboard-container">
        <h1>Dashboard</h1>
        <div className="dashboard-content">
          <div className="welcome-card">
            <h2>Welcome back, {user?.name}!</h2>
            <p><strong>Username:</strong> {user?.username}</p>
            <p><strong>Email:</strong> {user?.email || 'Not provided'}</p>
            <p><strong>User ID:</strong> {user?.id}</p>
            <p><strong>Role:</strong> {user?.role}</p>
          </div>
          
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Total Users</h3>
              <p>1,234</p>
            </div>
            <div className="stat-card">
              <h3>Revenue</h3>
              <p>$12,345</p>
            </div>
            <div className="stat-card">
              <h3>Orders</h3>
              <p>567</p>
            </div>
            <div className="stat-card">
              <h3>Products</h3>
              <p>89</p>
            </div>
          </div>

          {/* User-specific content based on role */}
          {user?.role === 'admin' && (
            <div className="admin-panel">
              <h3>Admin Controls</h3>
              <div className="admin-actions">
                <button className="admin-btn">Manage Users</button>
                <button className="admin-btn">System Settings</button>
                <button className="admin-btn">View Logs</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;