// src/components/equipment/EquipmentList.jsx
import React from 'react';
import { useEquipment } from '../../context/EquipmentContext';
import EquipmentCard from './EquipmentCard';

const EquipmentList = () => {
  const { equipment = [], loading = false } = useEquipment();

  if (loading) {
    return (
      <div className="equipment-list-container">
        <div className="loading">Loading equipment...</div>
      </div>
    );
  }

  if (!equipment || equipment.length === 0) {
    return (
      <div className="equipment-list-container">
        <h2>Available Equipment</h2>
        <div className="no-equipment">No equipment found.</div>
      </div>
    );
  }

  return (
    <div className="equipment-list-container">
      <h2>Available Equipment</h2>
      <div className="equipment-grid">
        {equipment.map(item => (
          <EquipmentCard key={item.id} equipment={item} />
        ))}
      </div>
    </div>
  );
};

export default EquipmentList;