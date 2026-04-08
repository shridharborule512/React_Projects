import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const UpdateEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState({
    name: '',
    role: '',
    salary: ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchEmployee();
  }, [id]);

  const fetchEmployee = async () => {
    try {
      // Convert id to integer for consistent comparison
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

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!employee.name || !employee.role || !employee.salary) {
      setError('Please fill in all fields');
      return;
    }

    if (employee.salary <= 0) {
      setError('Salary must be greater than 0');
      return;
    }

    try {
      const updatedEmployee = {
        ...employee,
        id: parseInt(employee.id), // Ensure ID is integer
        salary: parseFloat(employee.salary)
      };
      
      await axios.put(`http://localhost:3001/employees/${employee.id}`, updatedEmployee);
      navigate('/view');
    } catch (error) {
      console.error('Error updating employee:', error);
      setError('Error updating employee. Please try again.');
    }
  };

  if (loading) {
    return <div className="loading">Loading employee data...</div>;
  }

  return (
    <div className="form-container">
      <h2>Update Employee</h2>
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={employee.name}
            onChange={handleChange}
            placeholder="Enter employee name"
            required
          />
        </div>

        <div className="form-group">
          <label>Role:</label>
          <input
            type="text"
            name="role"
            value={employee.role}
            onChange={handleChange}
            placeholder="Enter job role"
            required
          />
        </div>

        <div className="form-group">
          <label>Salary:</label>
          <input
            type="number"
            name="salary"
            value={employee.salary}
            onChange={handleChange}
            placeholder="Enter salary amount"
            required
          />
        </div>

        <button type="submit" className="btn-submit">
          Update Employee
        </button>
      </form>
      
      <Link to="/view" className="btn-back">
        Back to List
      </Link>
    </div>
  );
};

export default UpdateEmployee;