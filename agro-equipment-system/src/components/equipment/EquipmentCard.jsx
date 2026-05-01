// src/components/equipment/EquipmentCard.jsx
import React, { useState } from 'react';
import { useEquipment } from '../../context/EquipmentContext';
import { Tractor, Droplet, Sprout, Wrench, MapPin, Calendar, Clock, DollarSign } from 'lucide-react';
import './EquipmentCard.css';

const EquipmentCard = ({ equipment }) => {
  const [showRentalModal, setShowRentalModal] = useState(false);
  const { addToRentalCart } = useEquipment();

  const getCategoryIcon = (category) => {
    switch(category) {
      case 'Tractors': return <Tractor size={24} />;
      case 'Irrigation Systems': return <Droplet size={24} />;
      case 'Harvesting Equipment': return <Sprout size={24} />;
      default: return <Wrench size={24} />;
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'available': return '#10b981';
      case 'rented': return '#f59e0b';
      case 'maintenance': return '#ef4444';
      case 'reserved': return '#3b82f6';
      default: return '#6b7280';
    }
  };

  const calculateEndDate = (startDate, rentalType, duration) => {
    const date = new Date(startDate);
    switch(rentalType) {
      case 'hourly': return new Date(date.getTime() + duration * 60 * 60 * 1000);
      case 'daily': return new Date(date.setDate(date.getDate() + duration));
      case 'weekly': return new Date(date.setDate(date.getDate() + duration * 7));
      case 'monthly': return new Date(date.setMonth(date.getMonth() + duration));
      default: return date;
    }
  };

  return (
    <div className="equipment-card">
      <div className="equipment-header">
        <div className="equipment-icon">
          {getCategoryIcon(equipment.category)}
        </div>
        <div className="equipment-status" style={{ backgroundColor: getStatusColor(equipment.status) }}>
          {equipment.status.toUpperCase()}
        </div>
      </div>

      <div className="equipment-image">
        <img src={`https://picsum.photos/400/300?random=${equipment.id}`} alt={equipment.name} />
      </div>

      <div className="equipment-info">
        <h3>{equipment.name}</h3>
        <p className="brand-model">{equipment.brand} {equipment.model} ({equipment.year})</p>
        
        <div className="specs">
          {equipment.horsepower && (
            <span className="spec">⚡ {equipment.horsepower} HP</span>
          )}
          {equipment.engineHours && (
            <span className="spec">⏱️ {equipment.engineHours} hrs</span>
          )}
          <span className="spec">📍 {equipment.location}</span>
        </div>

        <div className="season-badges">
          {equipment.peakSeason?.map(season => (
            <span key={season} className={`season-badge season-${season.toLowerCase()}`}>
              {season}
            </span>
          ))}
        </div>

        <div className="rental-rates">
          <div className="rate">
            <Clock size={16} />
            <span>Hourly: ${equipment.rentalRate.hourly}</span>
          </div>
          <div className="rate">
            <Calendar size={16} />
            <span>Daily: ${equipment.rentalRate.daily}</span>
          </div>
          <div className="rate">
            <DollarSign size={16} />
            <span>Weekly: ${equipment.rentalRate.weekly}</span>
          </div>
        </div>

        <div className="maintenance-info">
          <Wrench size={14} />
          <span>Next Service: {new Date(equipment.nextMaintenanceDue).toLocaleDateString()}</span>
        </div>
      </div>

      <div className="equipment-actions">
        <button 
          className="btn-view-details"
          onClick={() => setShowRentalModal(true)}
          disabled={equipment.status !== 'available'}
        >
          {equipment.status === 'available' ? 'Rent Now' : 'Not Available'}
        </button>
        <button className="btn-view-specs">View Specifications</button>
      </div>

      {showRentalModal && (
        <RentalModal 
          equipment={equipment}
          onClose={() => setShowRentalModal(false)}
          onRent={addToRentalCart}
          calculateEndDate={calculateEndDate}
        />
      )}
    </div>
  );
};

// Rental Modal Component
const RentalModal = ({ equipment, onClose, onRent, calculateEndDate }) => {
  const [rentalType, setRentalType] = useState('daily');
  const [duration, setDuration] = useState(1);
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);

  const totalCost = equipment.rentalRate[rentalType] * duration;

  const handleRent = () => {
    onRent(equipment, {
      rentalType,
      duration,
      startDate,
      endDate: calculateEndDate(startDate, rentalType, duration)
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="rental-modal" onClick={e => e.stopPropagation()}>
        <h2>Rent {equipment.name}</h2>
        
        <div className="rental-form">
          <div className="form-group">
            <label>Rental Type</label>
            <select value={rentalType} onChange={(e) => setRentalType(e.target.value)}>
              <option value="hourly">Hourly</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
          </div>

          <div className="form-group">
            <label>Duration ({rentalType})</label>
            <input
              type="number"
              min="1"
              value={duration}
              onChange={(e) => setDuration(parseInt(e.target.value))}
            />
          </div>

          <div className="form-group">
            <label>Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
            />
          </div>

          <div className="rental-summary">
            <h3>Rental Summary</h3>
            <p>Rate: ${equipment.rentalRate[rentalType]}/{rentalType}</p>
            <p>Duration: {duration} {rentalType}(s)</p>
            <p className="total">Total: ${totalCost}</p>
            <p className="deposit">Deposit Required: ${equipment.deposit}</p>
          </div>

          <div className="modal-actions">
            <button onClick={onClose}>Cancel</button>
            <button onClick={handleRent}>Confirm Rental</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EquipmentCard;