import React from 'react';

export default function ProcessTimeline() {
  const steps = [
    {
      num: '01',
      title: 'Assess',
      desc: 'Upload your resume and LinkedIn. The AI career assessment reads both and scores your career health in about 2 minutes.',
    },
    {
      num: '02',
      title: 'Diagnose',
      desc: 'Your job search bottleneck diagnosis pinpoints the exact stage where you stall — resume, screen, or interview.',
    },
    {
      num: '03',
      title: 'Optimise',
      desc: 'ATS resume optimization, LinkedIn recruiter SEO, and STAR method resume rewrites — all inside one clear report.',
    },
    {
      num: '04',
      title: 'Execute',
      desc: 'Follow your 30/60/90 day career roadmap one clear action at a time, and track every application in one place.',
    },
    {
      num: '05',
      title: 'Improve',
      desc: 'Re-run the check after each fix and watch your scores move as your funnel gets healthier, week by week.',
    },
  ];

  return (
    <section className="section process-section" id="howitworks" aria-labelledby="process-heading">
      <div className="container process-container">

        <div className="section-intro">
          <div className="badge badge-emerald">How It Works</div>
          <h2 className="section-heading text-balance" id="process-heading">
            Assess. Diagnose. Optimise. <span className="gradient-text">Execute. Improve.</span>
          </h2>
          <p className="section-subtext text-pretty">
            Crafture is a career intelligence platform, not a consultancy — a connected loop that keeps making your
            job search sharper, instead of a one-off report you read once and forget.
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
