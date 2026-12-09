import React from 'react';

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
    <div className="container footer-container">
      
      <div className="footer-brand">
        <img src="/assets/images/crafture-logo.png" alt="Crafture Logo" className="footer-logo-img" width="132" height="38" />
      </div>

      <nav aria-label="Footer Navigation" className="footer-nav">
        <a href="#problem">Problem</a>
        <a href="#careergps">Career GPS</a>
        <a href="#features">Features</a>
        <a href="#human">Human + AI</a>
        <a href="#pricing">Pricing</a>
        <a href="#community">Community</a>
        <a href="#faq">FAQ</a>
      </nav>

      <div className="footer-copy">
        © 2026 Crafture Inc. All rights reserved.
      </div>

    </div>
  </footer>
  );
}
