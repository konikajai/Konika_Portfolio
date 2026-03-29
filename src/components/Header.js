import React from 'react';

function Header({ brandName }) {
  return (
    <header className="siteHeader">
      <div className="container headerInner">
        <div className="brand">
          <span className="brandMark" aria-hidden="true">
            {'</>'}
          </span>
          <span className="brandName">{brandName}</span>
        </div>

        <nav className="navLinks" aria-label="Primary">
          <a className="navLink" href="#about">
            About
          </a>
          <a className="navLink" href="#skills">
            Skills
          </a>
          <a className="navLink" href="#experience">
            Experience
          </a>
          <a className="navLink" href="#projects">
            Projects
          </a>
          <a className="navLink" href="#education">
            Education
          </a>
          <a className="navLink" href="#contact">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;

