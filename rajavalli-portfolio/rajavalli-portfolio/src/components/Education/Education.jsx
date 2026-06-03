import React from 'react';
import './Education.css';

const Education = () => {
  return (
    <section id="education" className="edu-viewport">
      <div className="edu-bounding-box">
        <h2 className="section-title">Education & Certifications</h2>
        <div className="edu-split-panel-layout">
          
          <div className="edu-main-glass-card glass-panel">
            <span className="edu-timeline-badge">2024 - 2027 (Expected)</span>
            <h3 className="edu-degree-heading">BCA Specialised in DevOps & Automation</h3>
            <h4 className="edu-inst-heading">Rathinam College of Arts and Science</h4>
            <p className="edu-location-context">Coimbatore, Tamil Nadu</p>
            <div className="edu-score-callout">
              <span className="score-lbl">Current Tracking Status</span>
              <span className="score-val">8.81 / 10.0 CGPA</span>
            </div>
          </div>

          <div className="edu-certs-glass-card glass-panel">
            <h3 className="certs-card-title">Verified Certifications</h3>
            <div className="cert-rows-stack">
              <div className="cert-row-item">
                <p className="cert-name">Introduction to HTML, CSS & JavaScript</p>
                <p className="cert-meta">IBM (Coursera) | Oct 2025</p>
              </div>
              <div className="cert-row-item">
                <p className="cert-name">React Fundamentals</p>
                <p className="cert-meta">Board Infinity (Coursera) | Oct 2025</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Education;