// src/components/maintenance/MaintenanceSchedule.js
import React, { useState } from 'react';
import { useEquipment } from '../../context/EquipmentContext';
import { Calendar, AlertTriangle, CheckCircle, Clock, Wrench } from 'lucide-react';
import './MaintenanceSchedule.css';

const MaintenanceSchedule = () => {
  const { allEquipment } = useEquipment();
  const [selectedEquipment, setSelectedEquipment] = useState(null);

  const getMaintenanceStatus = (equipment) => {
    const today = new Date();
    const nextMaintenance = new Date(equipment.nextMaintenanceDue);
    const daysDiff = Math.ceil((nextMaintenance - today) / (1000 * 60 * 60 * 24));

    if (daysDiff < 0) return 'overdue';
    if (daysDiff <= 7) return 'urgent';
    if (daysDiff <= 30) return 'upcoming';
    return 'good';
  };

  const equipmentNeedingMaintenance = allEquipment.filter(equip => {
    const status = getMaintenanceStatus(equip);
    return status === 'overdue' || status === 'urgent';
  });

  return (
    <div className="maintenance-schedule">
      <div className="maintenance-header">
        <h2>Maintenance Schedule</h2>
        <div className="alert-badge">
          <AlertTriangle size={20} />
          <span>{equipmentNeedingMaintenance.length} Need Attention</span>
        </div>
      </div>

      <div className="maintenance-grid">
        {allEquipment.map(equipment => {
          const status = getMaintenanceStatus(equipment);
          return (
            <div key={equipment.id} className={`maintenance-card status-${status}`}>
              <div className="card-header">
                <Wrench size={24} />
                <h3>{equipment.name}</h3>
              </div>
              
              <div className="maintenance-details">
                <div className="detail">
                  <Clock size={16} />
                  <span>Engine Hours: {equipment.engineHours}</span>
                </div>
                <div className="detail">
                  <Calendar size={16} />
                  <span>Last Service: {new Date(equipment.lastMaintenance).toLocaleDateString()}</span>
                </div>
                <div className="detail">
                  <AlertTriangle size={16} />
                  <span>Next Service: {new Date(equipment.nextMaintenanceDue).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="progress-bar">
                <div 
                  className="progress"
                  style={{ 
                    width: `${(equipment.engineHours / equipment.maintenanceIntervalHours) * 100}%`,
                    backgroundColor: status === 'overdue' ? '#dc2626' : status === 'urgent' ? '#f59e0b' : '#10b981'
                  }}
                />
              </div>

              <button 
                className="btn-schedule-service"
                onClick={() => setSelectedEquipment(equipment)}
              >
                Schedule Service
              </button>
            </div>
          );
        })}
      </div>

      {selectedEquipment && (
        <ServiceSchedulerModal 
          equipment={selectedEquipment}
          onClose={() => setSelectedEquipment(null)}
        />
      )}
    </div>
  );
};

const ServiceSchedulerModal = ({ equipment, onClose }) => {
  const [serviceDate, setServiceDate] = useState('');
  const [serviceType, setServiceType] = useState('routine');
  const [notes, setNotes] = useState('');

  const handleSchedule = () => {
    // API call to schedule maintenance
    console.log('Scheduling maintenance:', {
      equipmentId: equipment.id,
      date: serviceDate,
      type: serviceType,
      notes
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="service-modal">
        <h2>Schedule Service for {equipment.name}</h2>
        
        <div className="service-form">
          <div className="form-group">
            <label>Service Date</label>
            <input 
              type="date" 
              value={serviceDate}
              onChange={(e) => setServiceDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
            />
          </div>

          <div className="form-group">
            <label>Service Type</label>
            <select value={serviceType} onChange={(e) => setServiceType(e.target.value)}>
              <option value="routine">Routine Maintenance</option>
              <option value="repair">Repair</option>
              <option value="inspection">Inspection</option>
              <option value="emergency">Emergency Service</option>
            </select>
          </div>

          <div className="form-group">
            <label>Notes</label>
            <textarea 
              rows="4"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Describe any issues or specific service requirements..."
            />
          </div>

          <div className="modal-actions">
            <button onClick={onClose}>Cancel</button>
            <button onClick={handleSchedule}>Schedule Service</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MaintenanceSchedule;