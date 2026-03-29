import React from 'react';

function ProjectsSection({ projects }) {
  return (
    <section id="projects" className="section">
      <div className="sectionHeader">
        <h2>Projects</h2>
        <p className="sectionSub">Highlights of the applications I have worked on.</p>
      </div>

      <div className="projectsGrid">
        {projects.map((p) => (
          <div key={p.name} className="card projectCard">
            {p.imageSrc ? (
              <img
                className="projectImage"
                src={p.imageSrc}
                alt={p.imageAlt || p.name}
                loading="lazy"
                decoding="async"
              />
            ) : null}
            <div className="projectTop">
              <div className="projectName">{p.name}</div>
              <div className="projectTech">{p.techStack}</div>
            </div>
            <ul className="bullets">
              {p.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection;

