import React from 'react';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://carrer-gps-asess.onrender.com';

export default function FinalCta() {
  return (
    <section className="section final-cta-section" id="finalcta" aria-labelledby="cta-heading">
      <div className="container final-cta-container text-center">

        <div className="final-cta-orb" aria-hidden="true"></div>

        <div className="badge badge-emerald">Get Started</div>

        <h2 className="cta-heading" id="cta-heading">
          Stop Guessing.<br />
          <span className="gradient-text">Know Exactly What to Fix.</span>
        </h2>

        <p className="cta-subtext">
          Run your free Career GPS check and see what is blocking your interviews in 2 minutes &mdash; or talk it through with a real coach first. Either way, you leave knowing your next step.
        </p>

        <div className="cta-btn-wrap">
          <div className="cta-actions-row">
            <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-xl btn-shimmer" id="finalActionBtn">
              <span>Start My Free Career GPS Report &rarr;</span>
            </a>
            <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-xl" id="finalBookCallBtn">
              <span>Book a Free 1:1 Strategy Call</span>
            </a>
          </div>
          <p className="cta-trust-note">
            Free &middot; No credit card &middot; Takes 2 minutes
          </p>
          <p className="cta-next-step">
            Your report covers your match score, missing skills, STAR bullet fixes, and your 7-day + 30/60/90 day career roadmap.
          </p>
        </div>

      </div>
    </section>
  );
}
