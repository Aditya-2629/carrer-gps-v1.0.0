'use client';

import React, { useState } from 'react';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://carrer-gps-asess.onrender.com';

const FUNNEL_STAGES = [
  {
    id: 'resume',
    label: 'Resume',
    group: 'resume',
    detail: 'Your resume is the first filter. If the wording does not match the job post, an ATS or a busy recruiter moves on in seconds.',
  },
  {
    id: 'screen',
    label: 'Screen',
    group: 'callbacks',
    detail: 'No callbacks usually means the problem sits before the interview — wrong roles, wrong keywords, or no clear targeting.',
  },
  {
    id: 'tech',
    label: 'Technical',
    group: 'interview',
    bottleneck: true,
    detail: 'The most common hidden bottleneck: you pass screens, then stall here. The fix is preparation, not more applications.',
  },
  {
    id: 'final',
    label: 'Final',
    group: 'interview',
    detail: 'Final rounds test fit and story, not just skill. Weak STAR stories and shaky salary answers cost offers here.',
  },
  {
    id: 'offer',
    label: 'Offer',
    group: 'linkedin',
    detail: 'By offer stage, your whole public story matters — LinkedIn, positioning, and references all get a second look.',
  },
];

const PAIN_GROUPS = [
  {
    id: 'callbacks',
    title: 'Low Callbacks & Irrelevant Apps',
    stage: 'Screen stage',
    items: [
      'Hundreds of applications, zero replies',
      'Applying to the wrong roles for your profile',
      'Months pass with no measurable progress',
      'No structured strategy or way to track what works',
    ],
  },
  {
    id: 'resume',
    title: 'Resume & ATS Gaps',
    stage: 'Resume stage',
    items: [
      'Resume does not match the job descriptions',
      'Weak keyword alignment and poor ATS compatibility',
      'Missing the skills the market is actually asking for',
      'Experience value is not coming through on the page',
    ],
  },
  {
    id: 'linkedin',
    title: 'LinkedIn & Networking',
    stage: 'Discovery',
    items: [
      'Profile is not attracting recruiters',
      'Struggling with networking and referrals',
      'Weak positioning against other candidates',
    ],
  },
  {
    id: 'interview',
    title: 'Interview & Stage Failures',
    stage: 'Technical & Final stages',
    items: [
      'Rejected without ever knowing why',
      'No idea which stage of the funnel is failing',
      'Passing screens but failing technical rounds',
    ],
  },
];

export default function ProblemSection() {
  const [activeStage, setActiveStage] = useState('tech');
  const currentStage = FUNNEL_STAGES.find((s) => s.id === activeStage) || FUNNEL_STAGES[2];

  return (
    <section
      className="section problem-section"
      id="problem"
      aria-labelledby="problem-heading"
      style={{ background: '#17251F' }}
    >
      <div className="container">
        <div className="section-intro text-center">
          <div
            className="badge"
            style={{
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.18)',
              color: '#FDA4AF',
            }}
          >
            <span className="pulse-dot crimson" aria-hidden="true"></span>
            Job Search Bottleneck Diagnosis
          </div>
          <h2
            className="section-heading text-balance"
            id="problem-heading"
            style={{ color: '#FFFFFF' }}
          >
            Where exactly is your <span style={{ color: '#34D399' }}>job search breaking down?</span>
          </h2>
          <p className="section-subtext text-pretty" style={{ color: '#C9D6CE' }}>
            Most job seekers do not lack skill — they leak at one specific stage. Tap a stage below to see what
            usually goes wrong there, then find your own pattern in the pain points.
          </p>
        </div>

        {/* Interactive 5-stage diagnostic funnel */}
        <div
          style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: '20px',
            padding: '28px',
            marginBottom: '28px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.08em', color: '#C9D6CE' }}>
              THE 5-STAGE DIAGNOSTIC FUNNEL
            </span>
            <span style={{ fontSize: '0.78rem', color: '#C9D6CE' }}>
              Tap a stage to diagnose it
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'stretch', gap: '0', flexWrap: 'wrap' }}>
            {FUNNEL_STAGES.map((stage, i) => {
              const active = activeStage === stage.id;
              return (
                <React.Fragment key={stage.id}>
                  <button
                    type="button"
                    onClick={() => setActiveStage(stage.id)}
                    aria-pressed={active}
                    style={{
                      flex: '1 1 120px',
                      minWidth: '110px',
                      padding: '16px 10px 14px',
                      borderRadius: '14px',
                      border: active
                        ? '1.5px solid #15803D'
                        : stage.bottleneck
                          ? '1.5px solid rgba(220, 38, 38, 0.6)'
                          : '1.5px solid rgba(255,255,255,0.14)',
                      background: active ? '#15803D' : 'rgba(255,255,255,0.04)',
                      color: '#FFFFFF',
                      textAlign: 'center',
                      transition: 'all 150ms ease',
                    }}
                  >
                    <span
                      style={{
                        display: 'block',
                        fontFamily: 'var(--font-display)',
                        fontWeight: 800,
                        fontSize: '1rem',
                        marginBottom: '4px',
                      }}
                    >
                      {stage.label}
                    </span>
                    <span
                      style={{
                        display: 'inline-block',
                        fontSize: '0.64rem',
                        fontWeight: 800,
                        letterSpacing: '0.06em',
                        padding: '3px 8px',
                        borderRadius: '9999px',
                        background:
                          stage.bottleneck
                            ? '#DC2626'
                            : active
                              ? 'rgba(255,255,255,0.2)'
                              : 'rgba(255,255,255,0.1)',
                        color: '#FFFFFF',
                      }}
                    >
                      {stage.bottleneck ? 'BOTTLENECK' : `STAGE ${i + 1}`}
                    </span>
                  </button>
                  {i < FUNNEL_STAGES.length - 1 && (
                    <span
                      aria-hidden="true"
                      style={{
                        alignSelf: 'center',
                        color: '#34D399',
                        fontSize: '1.1rem',
                        fontWeight: 800,
                        padding: '0 6px',
                      }}
                    >
                      →
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          <p style={{ fontSize: '0.92rem', color: '#E5EAE6', lineHeight: 1.6, marginTop: '20px', marginBottom: 0 }}>
            <strong style={{ color: '#34D399' }}>{currentStage.label} stage: </strong>
            {currentStage.detail}
          </p>
        </div>

        {/* 14 pain points, grouped by category */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
            gap: '20px',
            marginBottom: '32px',
          }}
        >
          {PAIN_GROUPS.map((group) => {
            const highlighted = currentStage.group === group.id;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => {
                  const stage = FUNNEL_STAGES.find((s) => s.group === group.id);
                  if (stage) setActiveStage(stage.id);
                }}
                style={{
                  textAlign: 'left',
                  borderRadius: '20px',
                  padding: '24px',
                  background: highlighted ? 'rgba(21, 128, 61, 0.22)' : 'rgba(255,255,255,0.05)',
                  border: highlighted ? '1.5px solid #15803D' : '1px solid rgba(255,255,255,0.12)',
                  transition: 'all 150ms ease',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '12px' }}>
                  <span
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      letterSpacing: '0.06em',
                      color: highlighted ? '#6EE7B7' : '#C9D6CE',
                    }}
                  >
                    {group.stage.toUpperCase()}
                  </span>
                  {highlighted && (
                    <span
                      style={{
                        fontSize: '0.66rem',
                        fontWeight: 800,
                        background: '#15803D',
                        color: '#FFFFFF',
                        padding: '3px 8px',
                        borderRadius: '9999px',
                      }}
                    >
                      LINKED TO STAGE
                    </span>
                  )}
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.08rem',
                    fontWeight: 700,
                    color: '#FFFFFF',
                    marginBottom: '12px',
                    lineHeight: 1.35,
                  }}
                >
                  {group.title}
                </h3>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
                  {group.items.map((item) => (
                    <li
                      key={item}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '9px',
                        fontSize: '0.88rem',
                        color: '#E5EAE6',
                        lineHeight: 1.5,
                      }}
                    >
                      <span style={{ color: '#FDA4AF', fontWeight: 800, flexShrink: 0 }}>✕</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>

        <div
          className="problem-highlight-banner"
          style={{
            borderRadius: '20px',
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.14)',
            boxShadow: 'none',
          }}
        >
          <div className="banner-icon-wrap" style={{ background: 'rgba(21, 128, 61, 0.35)', border: '1px solid rgba(52, 211, 153, 0.4)' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#34D399" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <path d="m9 12 2 2 4-4"/>
            </svg>
          </div>
          <div className="banner-text">
            <h3 className="banner-title" style={{ color: '#FFFFFF' }}>
              Stop guessing which stage is failing you
            </h3>
            <p className="banner-desc text-pretty" style={{ color: '#C9D6CE' }}>
              Run the free check and get your bottleneck, your fixes, and a 30/60/90 day career roadmap — in about
              2 minutes.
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
