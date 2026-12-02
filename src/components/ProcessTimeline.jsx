import React from 'react';

export default function ProcessTimeline() {
  const steps = [
    {
      num: '01',
      title: 'Upload Resume & LinkedIn',
      desc: 'Drop in your current resume and LinkedIn link. No credit card or long forms needed — takes under 2 minutes.',
    },
    {
      num: '02',
      title: 'Compare Against 90+ US JDs',
      desc: 'We check your profile against 90+ real US job descriptions in your field to spot missing keywords, layout errors, and weak bullets.',
    },
    {
      num: '03',
      title: 'Get Your Personalized 7-Day Action Plan & 30-60-90 Day Career Roadmap',
      desc: 'Receive a clear report showing what to fix first, STAR Method bullet upgrades, and a step-by-step plan to land more interviews.',
    },
  ];

  return (
    <section className="section process-section" id="howitworks" aria-labelledby="process-heading">
      <div className="container process-container">

        <div className="section-intro">
          <div className="badge badge-emerald">How It Works</div>
          <h2 className="section-heading text-balance" id="process-heading">
            Three simple steps. <span className="gradient-text">Clear answers in 2 minutes.</span>
          </h2>
          <p className="section-subtext text-pretty">
            Stop guessing what recruiters want. See the exact fixes that turn silent applications into phone screens.
          </p>
        </div>

        <div className="timeline-wrapper">
          <div className="timeline-line-track">
            <div className="timeline-fill-bar" id="timelineFillBar"></div>
          </div>

          <div className="timeline-steps-list">
            {steps.map((step) => (
              <div key={step.num} className="timeline-step-item">
                <div className="step-badge-node tabular-nums">{step.num}</div>
                <div className="step-card glass-panel" style={{ borderRadius: '18px' }}>
                  <h3 className="step-card-title">{step.title}</h3>
                  <p className="step-card-desc text-pretty">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
