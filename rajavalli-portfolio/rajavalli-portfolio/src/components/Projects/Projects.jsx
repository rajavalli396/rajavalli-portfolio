import React from 'react';
import './Projects.css';

const Projects = () => {
  return (
    <section id="projects" className="projects-viewport">
      <div className="projects-bounding-box">
        <h2 className="section-title">Core Systems Architecture</h2>
        <div className="projects-grid-stack">
          
          {/* Main Architecture Project[cite: 4] */}
          <div className="project-block-glass glass-panel">
            <div className="project-hdr-meta">
              <span className="project-tag">Enterprise System Solution</span>
            </div>
            <h3 className="project-title-label">Bloom Spot: AI-Powered Hall Booking & Event Platform</h3>
            <ul className="project-bullet-list">
              <li>Architected the core backend engine for an automated event discovery platform, implementing complex preference-matching algorithms and multi-layered constraint validation to eliminate race conditions and scheduling conflicts.</li>
              <li>Designed highly performant MySQL relational schemas and optimized database queries to handle concurrent, high-frequency real-time reservation logs while securing transactional integrity.</li>
            </ul>
          </div>

          {/* Hackathon Infrastructure[cite: 4] */}
          <div className="project-block-glass glass-panel hackathon-accent-card">
            <div className="project-hdr-meta">
              <span className="project-tag active-tag">Interofest Hackathon | 2026</span>
            </div>
            <h3 className="project-title-label">Bloom Spot AI Backend Micro-Engine Deployment</h3>
            <h4 className="project-institution-sub">Sree Sakthi Engineering College</h4>
            <ul className="project-bullet-list">
              <li>Architected and deployed the core enterprise backend for 'Bloom Spot AI' using Spring Boot, seamlessly integrating advanced AI inference engines and secure REST APIs under a high-pressure development cycle.</li>
              <li>Served as the lead technical presenter to the evaluation panel, authoritatively demonstrating data workflows, system scalability metrics, and backend structural efficiency.</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Projects;