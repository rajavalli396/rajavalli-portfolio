import React from 'react';
import './Navbar.css';

const Navbar = ({ theme, toggleTheme }) => {
  return (
    <nav className="nav-container reveal-frame">
      <div className="nav-blur-shell glass-panel">
        <div className="brand-signature">Rajavalli</div>
        <div className="nav-links-cluster">
          <a href="#home">Home</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Work</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>
        <button className="theme-toggle-action" onClick={toggleTheme}>
          {theme === 'dark' ? 'LIGHT LOOK' : 'DARK LOOK'}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;