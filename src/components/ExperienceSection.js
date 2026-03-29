import React from 'react';

function ExperienceSection({ experience }) {
  return (
    <section id="experience" className="section">
      <div className="sectionHeader">
        <h2>Experience</h2>
        <p className="sectionSub">What I built and how I built it — the techniques behind each role.</p>
      </div>

      <div className="stack">
        {experience.map((job) => (
          <article key={job.company} className="card jobCard">
            <div className="jobHeader">
              <div className="jobHeaderMain">
                <h3 className="jobCompanyTitle">{job.company}</h3>
                <p className="jobRoleLine">
                  <span>{job.role}</span>
                  <span className="jobPipe"> | </span>
                  <span>{job.period}</span>
                  <span className="jobPipe"> | </span>
                  <span>{job.location}</span>
                </p>
                {job.techStack && (
                  <p className="jobTechStack">
                    <span className="jobTechLabel">Tech Stack:</span> {job.techStack}
                  </p>
                )}
                {job.team ? <p className="jobTeam">{job.team}</p> : null}
              </div>
            </div>

            <ul className="bullets jobHighlights">
              {job.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ExperienceSection;

