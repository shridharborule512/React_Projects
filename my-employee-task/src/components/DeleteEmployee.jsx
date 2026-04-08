import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const DeleteEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchEmployee();
  }, [id]);

  const fetchEmployee = async () => {
    try {
      // Convert id to integer
      const employeeId = parseInt(id);
      const response = await axios.get(`http://localhost:3001/employees/${employeeId}`);
      setEmployee(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching employee:', error);
      setError('Employee not found');
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:3001/employees/${employee.id}`);
      navigate('/view');
    } catch (error) {
      console.error('Error deleting employee:', error);
      setError('Error deleting employee. Please try again.');
    }
  };

  if (loading) {
    return <div className="loading">Loading employee data...</div>;
  }

  if (error) {
    return (
      <div className="form-container">
        <div className="error-message">{error}</div>
        <Link to="/view" className="btn-back">Back to List</Link>
      </div>
    );
  }

  return (
    <div className="form-container">
      <h2>Delete Employee</h2>
      <div className="error-message">
        <p>Are you sure you want to delete this employee?</p>
      </div>
      
      <div className="employee-details" style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '4px' }}>
        <p><strong>ID:</strong> {employee.id}</p>
        <p><strong>Name:</strong> {employee.name}</p>
        <p><strong>Role:</strong> {employee.role}</p>
        <p><strong>Salary:</strong> ${employee.salary.toLocaleString()}</p>
      </div>

      <div style={{ display: 'flex', gap: '10px' }}>
        <button onClick={handleDelete} className="btn-delete" style={{ flex: 1 }}>
          Confirm Delete
        </button>
        <Link to="/view" className="btn-back" style={{ textAlign: 'center', flex: 1 }}>
          Cancel
        </Link>
      </div>
    </div>
  );
};

export default DeleteEmployee;