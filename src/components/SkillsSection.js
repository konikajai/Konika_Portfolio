import React from 'react';

function SkillsSection({ skills }) {
  return (
    <section id="skills" className="section">
      <div className="sectionHeader">
        <h2>Skills</h2>
        <p className="sectionSub">A quick snapshot of my frontend and tooling strengths.</p>
      </div>

      <div className="skillsGrid">
        {skills.map((group) => (
          <div key={group.title} className="card skillCard">
            <h3 className="cardTitle">{group.title}</h3>
            <div className="pillWrap">
              {group.items.map((item) => (
                <span key={item} className="pill">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SkillsSection;

