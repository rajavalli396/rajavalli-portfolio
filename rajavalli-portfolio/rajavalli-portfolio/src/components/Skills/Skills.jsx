import React from 'react';
import './Skills.css';

const Skills = () => {
  const categories = [
    { name: "Backend Core", stack: ["Java", "Spring Boot"] },
    { name: "Frontend Development", stack: ["React JS", "CSS3", "JavaScript (ES6+)", "HTML5"] },
    { name: "Database & Architecture", stack: ["MySQL", "Git", "Android Studio"] },
    { name: "Alternative Core Layouts", stack: ["C/C++", "Python"] }
  ];

  return (
    <section id="skills" className="skills-viewport">
      <div className="skills-bounding-box">
        <h2 className="section-title">Technical Competence</h2>
        <div className="skills-masonry">
          {categories.map((cat, idx) => (
            <div className="skills-card-glass glass-panel" key={idx}>
              <h3 className="skills-group-header">{cat.name}</h3>
              <div className="skills-pill-cloud">
                {cat.stack.map((skill, sIdx) => (
                  <span className="skill-item-pill" key={sIdx}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;