import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const CreateEmployee = () => {
  const navigate = useNavigate();
  const [employee, setEmployee] = useState({
    name: '',
    role: '',
    salary: ''
  });
  const [error, setError] = useState('');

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
      // Get current employees to generate new integer ID
      const response = await axios.get('http://localhost:3001/employees');
      const employees = response.data;
      
      // Find the maximum integer ID
      const maxId = employees.length > 0 
        ? Math.max(...employees.map(emp => {
            // Ensure we're only comparing numeric IDs
            return typeof emp.id === 'number' ? emp.id : 0;
          })) 
        : 0;
      
      const newEmployee = {
        id: maxId + 1, // This will be an integer
        name: employee.name,
        role: employee.role,
        salary: parseFloat(employee.salary)
      };

      await axios.post('http://localhost:3001/employees', newEmployee);
      navigate('/view');
    } catch (error) {
      console.error('Error creating employee:', error);
      setError('Error creating employee. Please try again.');
    }
  };

  return (
    <div className="form-container">
      <h2>Create New Employee</h2>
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
          Create Employee
        </button>
      </form>
      
      <Link to="/view" className="btn-back">
        Back to List
      </Link>
    </div>
  );
};

export default CreateEmployee;