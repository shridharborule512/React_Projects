import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import EmployeeList from './components/EmployeeList';
import CreateEmployee from './components/CreateEmployee';
import UpdateEmployee from './components/UpdateEmployee';
import DeleteEmployee from './components/DeleteEmployee';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <div className="container">
          <Routes>
            <Route path="/" element={<EmployeeList />} />
            <Route path="/view" element={<EmployeeList />} />
            <Route path="/create" element={<CreateEmployee />} />
            <Route path="/update/:id" element={<UpdateEmployee />} />
            <Route path="/delete/:id" element={<DeleteEmployee />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;