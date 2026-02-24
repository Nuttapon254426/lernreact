
import React, { useState } from 'react';    
import './Nav.css';
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
    const name = 'Nuttapon';
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
  <nav className="navbar">
  <div className="navbar-container">
    <div className="navbar-logo">
      <h1>{name}'s Brand</h1>
    </div>
    
    {/* Hamburger menu button for mobile */}
    <button className="navbar-toggle" onClick={toggleMenu}>
      <span className="hamburger"></span>
    </button>
    
    {/* Navigation links */}
    <ul className={`navbar-menu ${isOpen ? 'active' : ''}`}>
      <li className="navbar-item">
        <a href="#home" className="navbar-link">Home</a>
      </li>
      <li className="navbar-item">
        <a href="#about" className="navbar-link">About</a>
      </li>
      <li className="navbar-item">
        <a href="#services" className="navbar-link">Services</a>
      </li>
      <li className="navbar-item">
        <a href="#contact" className="navbar-link">Contact</a>
      </li>
    </ul>
  </div>
</nav>

  );
}

export default Navbar;
