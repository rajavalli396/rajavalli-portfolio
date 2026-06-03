import React from 'react';
import profileImg from '../../assets/profile.png';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-viewport reveal-frame">
      <div className="hero-inner-glass glass-panel">
        <div className="hero-left-editorial">
          <h1 className="hero-greeting">Hi, I'm Rajavalli</h1>
          <h2 className="hero-role-title">Backend Developer.</h2>
          <p className="hero-resume-summary">
            Innovative Backend Developer specializing in Java, Spring Boot, and MySQL database management, pursuing a BCA in DevOps and Automation. Demonstrates strong expertise in backend system architecture, asynchronous data processing, and securing RESTful endpoints.
          </p>
          <div className="hero-action-row">
            <a href="#contact" className="hero-cta-btn">Contact Me</a>
            <div className="hero-sub-meta">
              <span>Coimbatore, TN</span>
              <span className="bullet-divider">•</span>
              <a href="https://linkedin.com/in/rajavalli-shanmugasundaram" target="_blank" rel="noreferrer">Linkedin</a>
            </div>
          </div>
        </div>
        <div className="hero-right-visual">
          <div className="avatar-canvas-wrapper">
            <img src={profileImg} alt="Rajavalli Shanmugasundaram Profile" className="avatar-graphic" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;