import React from 'react';
import { useAuth } from './contexts/AuthContext';
import Navbar from './Navbar';

const Profile = () => {
  const { user } = useAuth();

  return (
    <div>
      <Navbar />
      <div className="dashboard-container">
        <div className="dashboard-content">
          <h2>User Profile</h2>
          <div className="profile-info">
            <div className="profile-field">
              <label>Username:</label>
              <p>{user?.username}</p>
            </div>
            <div className="profile-field">
              <label>Full Name:</label>
              <p>{user?.name}</p>
            </div>
            <div className="profile-field">
              <label>Role:</label>
              <p>{user?.role}</p>
            </div>
            <div className="profile-field">
              <label>User ID:</label>
              <p>{user?.id}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;