import React from 'react';
import "./Footer.css";

const Footer = ({ darkMode }) => {
  return (
        <footer className="main-footer">
          <div className="footer-left">
            <p>&copy; 2025 TLP APP. All rights reserved.</p>
          </div>
          
          <div className="footer-right">
            <span>Version 1.0.1</span>
            <button className="theme-toggle-btn">
            <i className={darkMode ? 'fas fa-sun' : 'fas fa-moon'}></i>
            </button>
          </div>
        </footer>
  )
}

export default Footer
