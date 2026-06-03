import React from 'react';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      company: "Tata iQ (Tata Group)",
      role: "Data Analytics Job Simulation Forage",
      date: "June 2025",
      points: [
        "Engineered robust data ingestion pipelines and server-side validation frameworks using generative analytics tools to perform rigorous EDA and assess high-dimensional data quality.",
        "Architected and deployed a secure, compliant predictive risk-scoring backend engine, translating analytical models into automated, low-latency collection workflows that minimized financial exposure."
      ]
    },
    {
      company: "Mastercard",
      role: "Cybersecurity Virtual Experience Forage",
      date: "Dec 2024",
      points: [
        "Hardened enterprise security posture by systematically analyzing complex corporate attack surfaces, profiling threat vectors, and engineering proactive incident response frameworks.",
        "Audited cross-functional business units for strict data privacy and regulatory compliance, deploying targeted, metrics-driven risk mitigation programs to safeguard critical information assets."
      ]
    }
  ];

  return (
    <section id="experience" className="exp-viewport">
      <div className="exp-bounding-box">
        <h2 className="section-title">Industry Experiences</h2>
        <div className="exp-vertical-stream">
          {experiences.map((item, idx) => (
            <div className="exp-stream-card glass-panel" key={idx}>
              <div className="exp-stream-hdr">
                <div>
                  <h3 className="exp-company-title">{item.company}</h3>
                  <h4 className="exp-role-subtitle">{item.role}</h4>
                </div>
                <span className="exp-stream-date">{item.date}</span>
              </div>
              <ul className="exp-stream-body">
                {item.points.map((pt, pIdx) => (
                  <li key={pIdx}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;