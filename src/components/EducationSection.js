import React from 'react';

function EducationSection({ education }) {
  return (
    <section id="education" className="section">
      <div className="sectionHeader">
        <h2>Education</h2>
        <p className="sectionSub">Academic background.</p>
      </div>

      <div className="card educationCard">
        <h3 className="cardTitle">{education.degree}</h3>
        <div className="educationMeta">
          <span>{education.college}</span> <span className="dot">•</span>{' '}
          <span>{education.university}</span> <span className="dot">•</span>{' '}
          <span>{education.period}</span>
        </div>
      </div>
    </section>
  );
}

export default EducationSection;

