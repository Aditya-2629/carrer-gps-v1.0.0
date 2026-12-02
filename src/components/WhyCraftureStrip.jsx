import React from 'react';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://carrer-gps-asess.onrender.com';

export default function WhyCraftureStrip() {
  const pillars = [
    {
      badge: '8+ Years US Recruiting',
      title: 'Built by Real US Recruiters (8+ Years)',
      desc: "We know why ATS filters and hiring managers reject resumes in 6 seconds — this isn't a generic ChatGPT wrapper.",
    },
    {
      badge: '3,000+ Placements',
      title: '3,000+ Placements Across Domains',
      desc: 'Proven across Software Engineering, Data & AI, Product, Cloud/DevOps, and Business Analysts (including CPT / OPT / H-1B / Green Card / US Citizen job seekers).',
    },
    {
      badge: '90+ Live US JDs',
      title: 'Real Market Data, Zero Guesswork',
      desc: 'Every score and fix comes from 90+ live US job postings and your actual 90-day application-to-offer funnel.',
    },
  ];

  return (
    <section className="section" id="whycrafture" aria-labelledby="why-crafture-heading" style={{ paddingTop: '48px', paddingBottom: '48px' }}>
      <div className="container">
        <div className="section-intro text-center" style={{ marginBottom: '36px' }}>
          <div className="badge badge-emerald">
            <span className="pulse-dot" aria-hidden="true"></span>
            Real US Staffing Experience
          </div>
          <h2 className="section-heading text-balance" id="why-crafture-heading">
            Why Crafture <span className="gradient-text">Beats Generic AI Tools</span>
          </h2>
          <p className="section-subtext text-pretty">
            Built from 8+ years of US recruiting and 3,000+ real placements — not guesswork prompts.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '20px',
          }}
        >
          {pillars.map((item) => (
            <div
              key={item.title}
              className="glass-panel"
              style={{
                borderRadius: '20px',
                padding: '26px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <span className="badge-emerald-sm" style={{ alignSelf: 'flex-start' }}>
                {item.badge}
              </span>
              <h3 style={{ fontSize: '1.12rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.35 }}>
                {item.title}
              </h3>
              <p className="text-pretty" style={{ fontSize: '0.93rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center" style={{ marginTop: '28px' }}>
          <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg btn-shimmer">
            Check My Job Search →
          </a>
        </div>
      </div>
    </section>
  );
}
