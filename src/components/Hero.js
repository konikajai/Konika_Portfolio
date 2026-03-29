import React from 'react';

function Hero({ personalDetails }) {
  return (
    <section className="hero section">
      <div className="heroGrid">
        <div className="heroLeft">
          <div className="heroKicker">Frontend Developer</div>
          <h1 className="heroTitle">{personalDetails.name} - Building modern UI with React</h1>
          <p className="heroSummary">{personalDetails.profileSummary}</p>

          <div className="heroBadges" aria-label="Highlights">
            {['React.js', 'Redux', 'Context API', 'Next.js', 'Tailwind CSS', 'Electron.js'].map((t) => (
              <span key={t} className="badge">
                {t}
              </span>
            ))}
          </div>

          <div className="heroCtas">
            <a className="btn btnPrimary" href="#projects">
              View Projects
            </a>
            <a className="btn btnGhost" href="#contact">
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

