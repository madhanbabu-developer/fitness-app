import React from 'react';
import { Link } from 'react-router-dom';
import { Dumbbell } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container nav-content">
        <Link to="/" className="brand">
          <Dumbbell className="brand-icon" />
          <span>FLEX<span className="brand-accent">FIT</span></span>
        </Link>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/exercises">Exercises</Link></li>
          <li><Link to="/calculator">Calculator</Link></li>
          <li><Link to="/tracker">Tracker</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
