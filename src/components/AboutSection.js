import React from 'react';

function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="sectionHeader">
        <h2>About</h2>
        <p className="sectionSub">
          I focus on clean UI, scalable component design, and state management that stays reliable in complex apps.
        </p>
      </div>

      <div className="grid2">
        <div className="card">
          <h3 className="cardTitle">What I bring</h3>
          <ul className="bullets">
            <li>Responsive, scalable frontend experiences in React.</li>
            <li>Secure authentication and role-based UI flows.</li>
            <li>Clean UX for dashboards, forms, and business-critical features.</li>
            <li>State management with Redux and Context API.</li>
          </ul>
        </div>

        <div className="card">
          <h3 className="cardTitle">Working style</h3>
          <ul className="bullets">
            <li>Break down requirements into reusable components.</li>
            <li>Validate inputs and keep data consistent across layers.</li>
            <li>Prefer maintainable code over quick patches.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;

