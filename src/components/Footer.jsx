import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-top">
          <a href="#home" className="logo">
            Abhinav<span>.dev</span>
          </a>
          <p>Building modern, responsive and user-friendly web applications.</p>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} Abhinav Nakka. All rights reserved.</p>
          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
