import React from 'react';

const EmailIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/>
    <polyline points="2,4 12,13 22,4"/>
  </svg>
);
const PhoneIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.5 1.18 2 2 0 012.68 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.18 6.18l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92v2z"/>
  </svg>
);
const LinkedInIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.327-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);
const LocationIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

function ContactSection({ personalDetails }) {
  const contactItems = [
    {
      icon: <EmailIcon />,
      label: 'Email',
      value: personalDetails.email,
      href: `mailto:${personalDetails.email}`,
      accent: '#4cc9f0',
    },
    {
      icon: <PhoneIcon />,
      label: 'Phone',
      value: personalDetails.phone,
      href: `tel:${personalDetails.phone}`,
      accent: '#7c3aed',
    },
    {
      icon: <LinkedInIcon />,
      label: 'LinkedIn',
      value: 'konika-jain-384379209',
      href: 'https://www.linkedin.com/in/konika-jain-384379209/',
      accent: '#0a66c2',
    },
    {
      icon: <LocationIcon />,
      label: 'Location',
      value: personalDetails.location,
      href: null,
      accent: '#f59e0b',
    },
  ];

  return (
    <section id="contact" className="section contactSection">
      <div className="sectionHeader">
        <h2>Contact</h2>
        <p className="sectionSub">Feel free to reach out — I'm open to frontend opportunities.</p>
      </div>

      <div className="contactLayout">
        {/* Left — headline */}
        <div className="contactHero">
          <div className="contactGlow" />
          <p className="contactTagline">Let's build something <span className="contactAccent">amazing</span> together.</p>
          <p className="contactDesc">
            I'm actively looking for frontend developer roles. Whether it's a full-time position,
            freelance project, or just a quick chat — I'd love to connect.
          </p>
          <a
            className="contactCta"
            href={`mailto:${personalDetails.email}`}
          >
            <EmailIcon />
            Send me an email
          </a>
        </div>

        {/* Right — info cards */}
        <div className="contactCards">
          {contactItems.map(({ icon, label, value, href, accent }) => (
            <div
              key={label}
              className="contactCard"
              style={{ '--contact-accent': accent }}
            >
              <div className="contactCardIcon">{icon}</div>
              <div className="contactCardBody">
                <span className="contactCardLabel">{label}</span>
                {href ? (
                  <a
                    className="contactCardValue"
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                  >
                    {value}
                  </a>
                ) : (
                  <span className="contactCardValue">{value}</span>
                )}
              </div>
              <div className="contactCardArrow">→</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
