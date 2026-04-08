import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/view" className="navbar-brand">
          Employee Management System
        </Link>
        <ul className="nav-menu">
          <li>
            <Link to="/view" className="nav-item">View All</Link>
          </li>
          <li>
            <Link to="/create" className="nav-item">Create</Link>
          </li>
          <li>
            <Link to="/view" className="nav-item">Update</Link>
          </li>
          <li>
            <Link to="/view" className="nav-item">Delete</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;