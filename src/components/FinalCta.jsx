import React from 'react';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://carrer-gps-asess.onrender.com';

export default function FinalCta() {
  return (
    <section className="section final-cta-section" id="finalcta" aria-labelledby="cta-heading">
      <div className="container final-cta-container text-center">

        <div className="final-cta-orb" aria-hidden="true"></div>

        <div className="badge badge-emerald">Get Started</div>

        <h2 className="cta-heading" id="cta-heading">
          Ready to<br />
          <span className="gradient-text">Stop Guessing?</span>
        </h2>

        <p className="cta-subtext">
          Upload your resume and LinkedIn. See what is blocking your interviews in 2 minutes.
        </p>

        <div className="cta-btn-wrap">
          <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-xl btn-shimmer" id="finalActionBtn">
            <span>Check My Job Search →</span>
          </a>
          <p className="cta-trust-note">
            Free · No credit card · Takes 2 minutes
          </p>
        </div>

      </div>
    </section>
  );
}
