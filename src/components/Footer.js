import React from 'react';

function Footer({ name }) {
  return (
    <footer className="footer">
      <div className="container footerInner">
        <span className="muted">© {new Date().getFullYear()} {name}</span>
      </div>
    </footer>
  );
}

export default Footer;

