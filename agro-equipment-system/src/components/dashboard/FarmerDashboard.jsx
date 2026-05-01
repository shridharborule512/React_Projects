// src/components/dashboard/FarmerDashboard.jsx
import React, { useState } from 'react';
import { useEquipment } from '../../context/EquipmentContext';  // Make sure this path is correct
import { 
  TrendingUp, 
  Package, 
  Users, 
  DollarSign, 
  Calendar, 
  MapPin, 
  AlertCircle,
  Clock,
  Wrench,
  CheckCircle
} from 'lucide-react';
import './FarmerDashboard.css';

const FarmerDashboard = () => {
  const { allEquipment = [], rentalCart = [], loading = false } = useEquipment();
  const [selectedSeason, setSelectedSeason] = useState('Spring');

  // Calculate dashboard statistics safely
  const stats = {
    totalEquipment: allEquipment?.length || 0,
    availableEquipment: allEquipment?.filter(e => e.status === 'available').length || 0,
    activeRentals: rentalCart?.length || 0,
    monthlyRevenue: 45800,
    popularEquipment: allEquipment?.sort((a,b) => (b.totalRentals || 0) - (a.totalRentals || 0))[0],
    maintenanceDue: allEquipment?.filter(e => {
      if (!e.nextMaintenanceDue) return false;
      const daysUntil = Math.ceil((new Date(e.nextMaintenanceDue) - new Date()) / (1000*60*60*24));
      return daysUntil <= 14;
    }).length || 0
  };

  const seasonalRecommendations = {
    Spring: ['Tractors for Plowing', 'Planting Equipment', 'Fertilizer Spreaders'],
    Summer: ['Irrigation Systems', 'Sprayers', 'Hay Equipment'],
    Fall: ['Combine Harvesters', 'Grain Carts', 'Tillage Equipment'],
    Winter: ['Snow Removal Equipment', 'Workshop Tools', 'Equipment Storage']
  };

  if (loading) {
    return (
      <div className="farmer-dashboard">
        <div className="loading">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="farmer-dashboard">
      <header className="dashboard-header">
        <h1>🌾 Agro Farm Equipment Dashboard</h1>
        <div className="season-selector">
          <label>Current Season:</label>
          <select value={selectedSeason} onChange={(e) => setSelectedSeason(e.target.value)}>
            <option>Spring</option>
            <option>Summer</option>
            <option>Fall</option>
            <option>Winter</option>
          </select>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <Package size={32} />
          <div className="stat-info">
            <h3>Total Equipment</h3>
            <p className="stat-value">{stats.totalEquipment}</p>
            <span className="stat-sub">{stats.availableEquipment} Available</span>
          </div>
        </div>

        <div className="stat-card">
          <DollarSign size={32} />
          <div className="stat-info">
            <h3>Monthly Revenue</h3>
            <p className="stat-value">${stats.monthlyRevenue.toLocaleString()}</p>
            <span className="stat-trend up">
              <TrendingUp size={14} /> +12% vs last month
            </span>
          </div>
        </div>

        <div className="stat-card">
          <Users size={32} />
          <div className="stat-info">
            <h3>Active Rentals</h3>
            <p className="stat-value">{stats.activeRentals}</p>
            <span>Currently rented</span>
          </div>
        </div>

        <div className="stat-card warning">
          <AlertCircle size={32} />
          <div className="stat-info">
            <h3>Maintenance Due</h3>
            <p className="stat-value">{stats.maintenanceDue}</p>
            <span>Equipment needs service</span>
          </div>
        </div>
      </div>

      {/* Seasonal Recommendations */}
      <div className="seasonal-section">
        <h2>
          <Calendar size={24} />
          {selectedSeason} Season Recommendations
        </h2>
        <div className="recommendations-grid">
          {seasonalRecommendations[selectedSeason].map((rec, index) => (
            <div key={index} className="recommendation-card">
              <CheckCircle size={20} />
              <span>{rec}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Equipment */}
      {stats.popularEquipment && (
        <div className="popular-equipment">
          <h2>Most Popular Equipment</h2>
          <div className="popular-card">
            <div className="popular-info">
              <h3>{stats.popularEquipment.name}</h3>
              <p>Rented {stats.popularEquipment.totalRentals || 0} times</p>
              <div className="rating">⭐ {stats.popularEquipment.rating || 4.5}/5</div>
            </div>
            <div className="popular-stats">
              <div>📍 {stats.popularEquipment.location}</div>
              <div>⚡ {stats.popularEquipment.horsepower || 'N/A'} HP</div>
            </div>
          </div>
        </div>
      )}

      {/* Recent Activity Feed */}
      <div className="activity-feed">
        <h2>Recent Activity</h2>
        <div className="activity-list">
          <div className="activity-item">
            <Clock size={16} />
            <span>John Deere Tractor rented for 3 days</span>
            <small>2 hours ago</small>
          </div>
          <div className="activity-item">
            <Wrench size={16} />
            <span>Combine Harvester scheduled for maintenance</span>
            <small>Yesterday</small>
          </div>
          <div className="activity-item">
            <MapPin size={16} />
            <span>Irrigation system moved to North Field</span>
            <small>2 days ago</small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FarmerDashboard;