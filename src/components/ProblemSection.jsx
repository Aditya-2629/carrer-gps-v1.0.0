import React from 'react';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://carrer-gps-asess.onrender.com';

export default function ProblemSection() {
  const cards = [
    {
      tag: 'PAIN 01',
      pain: '“I apply to 100s of jobs and get zero callbacks.”',
      fix: 'Scans your resume against 90+ real US JDs to catch missing ATS keywords and skills hidden only in a skills list.',
      tool: 'Tool: 90+ JD Keyword Scanner & ATS Resume Audit',
    },
    {
      tag: 'PAIN 02',
      pain: '“My resume sounds generic or recruiters skip my LinkedIn.”',
      fix: 'Rewrites weak bullets with the STAR Method (no fake numbers), removes AI buzzwords, and gives you YOE-matched Open-to-Work titles + 3 Hiring Manager search queries.',
      tool: 'Tool: STAR Bullet Lab & LinkedIn Visibility Studio',
    },
    {
      tag: 'PAIN 03',
      pain: '“I don’t know if the problem is my resume, screening calls, or interviews.”',
      fix: 'Audits your 90-day funnel to pinpoint your exact bottleneck stage and builds a step-by-step 7-day + 30/60/90 action plan.',
      tool: 'Tool: 90-Day Funnel Diagnostic & Action Roadmap',
    },
  ];

  return (
    <section className="section problem-section" id="problem" aria-labelledby="problem-heading">
      <div className="container">

        <div className="section-intro text-center">
          <div className="badge badge-crimson">
            <span className="pulse-dot crimson" aria-hidden="true"></span>
            Why Am I Not Getting Interview Calls?
          </div>
          <h2 className="section-heading text-balance" id="problem-heading">
            How to fix your <span className="text-crimson">job search rejection funnel.</span>
          </h2>
          <p className="section-subtext text-pretty">
            Most US job seekers don&apos;t lack skill. See the three problems that block callbacks and the exact tool inside Career GPS that fixes each one.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '24px',
            marginBottom: '32px',
          }}
        >
          {cards.map((item) => (
            <div
              key={item.tag}
              className="pain-card glass-panel"
              style={{
                borderRadius: '20px',
                padding: '28px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '16px',
              }}
            >
              <div>
                <div className="pain-header" style={{ marginBottom: '12px' }}>
                  <span className="pain-tag">{item.tag}</span>
                  <span className="badge-emerald-sm">Solved in Report</span>
                </div>
                <h3 className="pain-title" style={{ fontSize: '1.12rem', lineHeight: 1.4, marginBottom: '12px' }}>
                  {item.pain}
                </h3>
                <p className="pain-desc text-pretty" style={{ lineHeight: 1.55 }}>
                  <strong style={{ color: 'var(--primary)' }}>Fix: </strong>
                  {item.fix}
                </p>
              </div>

              <div
                style={{
                  padding: '10px 12px',
                  borderRadius: '12px',
                  background: 'var(--mint-bg)',
                  border: '1px solid var(--mint-border)',
                  color: 'var(--mint-text)',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                }}
              >
                {item.tool}
              </div>
            </div>
          ))}
        </div>

        <div className="problem-highlight-banner glass-panel" style={{ borderRadius: '20px' }}>
          <div className="banner-icon-wrap" style={{ background: 'var(--mint-bg)', borderColor: 'var(--mint-border)' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#15803D" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <path d="m9 12 2 2 4-4"/>
            </svg>
          </div>
          <div className="banner-text">
            <h3 className="banner-title">Run an ATS resume checker against real job descriptions</h3>
            <p className="banner-desc text-pretty">
              Upload your resume and LinkedIn. See how to pass ATS and recruiter screening in 2 minutes with a free 7-Day &amp; 30/60/90 Action Plan.
            </p>
          </div>
          <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm banner-btn">
            Check My Job Search
          </a>
        </div>

      </div>
    </section>
  );
}
