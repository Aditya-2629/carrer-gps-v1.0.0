import React from 'react';

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer-container">

        <div className="footer-brand">
          <img src="/assets/images/crafture-logo.png" alt="Crafture Logo" className="footer-logo-img" width="132" height="38" />
          
        </div>

        <nav aria-label="Footer Navigation" className="footer-nav">
          <a href="#problem">Why No Calls</a>
          <a href="#features">Tools</a>
          <a href="#beforeafter">Before &amp; After</a>
          <a href="#howitworks">How It Works</a>
          <a href="#pricing">Pricing</a>
          <a href="#community">Reviews</a>
          <a href="#faq">FAQ</a>
        </nav>

        <div className="footer-copy">
          © 2026 Crafture Inc. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
