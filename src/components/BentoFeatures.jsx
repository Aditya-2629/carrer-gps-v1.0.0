'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MagicCard, NumberTicker, TextMorph, CraftureMascot } from './MagicPrimitives';

const ROLE_DATA = {
  'Data Analyst': {
    score: 91,
    missing: ['SQL Window Functions', 'Power BI / Tableau', 'A/B Testing'],
    matched: 'Matched 90+ US Analyst job posts',
  },
  'Software Engineer': {
    score: 94,
    missing: ['TypeScript', 'CI/CD Pipelines', 'System Design'],
    matched: 'Matched 90+ US SWE job posts',
  },
  'Product Manager': {
    score: 89,
    missing: ['Go-to-Market', 'User Retention', 'Roadmap Ownership'],
    matched: 'Matched 90+ US PM job posts',
  },
};

const GUARD_BADGES = [
  {
    id: 'buzzwords',
    label: 'AI Buzzwords',
    tip: 'Removes stiff words like "synergy" or "spearheaded" that sound robotic to US recruiters.',
  },
  {
    id: 'verbs',
    label: 'Repeated Verbs',
    tip: 'Flags bullets that start with "Managed" or "Helped" five times in a row.',
  },
  {
    id: 'star',
    label: 'STAR Check',
    tip: 'Checks that each bullet shows the task, your action, and the real outcome.',
  },
];

const FUNNEL_STAGES = [
  {
    id: 'Apps',
    label: 'Apps',
    fix: 'Day 1–2 Fix: Add top 6 missing skills from 90+ US JDs before sending more apps.',
  },
  {
    id: 'Screens',
    label: 'Screens',
    fix: 'Day 3–4 Fix: Update your LinkedIn headline and message the hiring manager directly.',
  },
  {
    id: 'Tech',
    label: 'Tech',
    fix: 'Day 5–6 Fix: Practice 5 real coding or role-specific problems using clear tradeoffs.',
  },
  {
    id: 'Final',
    label: 'Final',
    fix: 'Day 7 Fix: Prepare 4 STAR Method stories for team fit and salary negotiation.',
  },
];

export default function BentoFeatures() {
  const [activeRole, setActiveRole] = useState('Data Analyst');
  const [starMode, setStarMode] = useState('star'); // 'weak' | 'star'
  const [activeGuard, setActiveGuard] = useState('buzzwords');
  const [linkedinFixed, setLinkedinFixed] = useState(false);
  const [activeStage, setActiveStage] = useState('Apps');

  const roleInfo = ROLE_DATA[activeRole];
  const currentGuard = GUARD_BADGES.find((b) => b.id === activeGuard) || GUARD_BADGES[0];
  const currentStage = FUNNEL_STAGES.find((s) => s.id === activeStage) || FUNNEL_STAGES[0];

  return (
    <section className="section bento-section" id="features" aria-labelledby="features-heading">
      <div className="container">
        <div className="section-intro text-center">
          <div className="badge badge-emerald">Interactive Preview</div>
          <h2 className="section-heading text-balance" id="features-heading">
            Try the tools <span className="gradient-text">right here on the page.</span>
          </h2>
          <p className="section-subtext text-pretty">
            Click a role, flip a resume bullet, or test your LinkedIn visibility to see how Crafture Career GPS works.
          </p>
        </div>

        {/* 6-Card Interactive Fake-UI Bento Grid */}
        <div className="bento-grid">

          {/* Card 1: 90+ Real JD Keyword Scanner (2-col) */}
          <MagicCard className="bento-card bento-span-8">
            <div className="bento-card-content">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '12px' }}>
                <span className="badge-emerald-sm">90+ Real JD Keyword Scanner</span>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)' }}>
                  <NumberTicker value={roleInfo.score} suffix="% Match" />
                </div>
              </div>
              <h3 className="bento-title">Compare your resume against 90+ US job posts</h3>
              <p className="bento-desc text-pretty">
                Pick a target role below to see the exact missing skills recruiters look for first.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '14px' }}>
                {Object.keys(ROLE_DATA).map((role) => {
                  const active = activeRole === role;
                  return (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setActiveRole(role)}
                      style={{
                        padding: '8px 14px',
                        borderRadius: '10px',
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        border: active ? '1px solid #15803D' : '1px solid var(--border-subtle)',
                        background: active ? '#15803D' : 'var(--bg-surface-muted)',
                        color: active ? '#FFFFFF' : 'var(--text-secondary)',
                        transition: 'all 150ms ease',
                      }}
                    >
                      {role}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bento-mockup terminal-mockup" style={{ marginTop: '16px', borderRadius: '16px' }}>
              <div className="mockup-header">
                <span className="file-name">{roleInfo.matched}</span>
                <span className="badge-emerald-sm">TOP MISSING SKILLS</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' }}>
                {roleInfo.missing.map((skill) => (
                  <span
                    key={skill}
                    style={{
                      padding: '5px 10px',
                      borderRadius: '8px',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      background: 'var(--mint-bg)',
                      color: 'var(--mint-text)',
                      border: '1px solid var(--mint-border)',
                    }}
                  >
                    + {skill}
                  </span>
                ))}
              </div>
            </div>
          </MagicCard>

          {/* Card 2: STAR Bullet Rewriter (1-col) */}
          <MagicCard className="bento-card bento-span-4">
            <div className="bento-card-content">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '12px' }}>
                <span className="badge-emerald-sm">STAR Bullet Rewriter</span>
                <button
                  type="button"
                  onClick={() => setStarMode((m) => (m === 'weak' ? 'star' : 'weak'))}
                  style={{
                    padding: '5px 10px',
                    borderRadius: '8px',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    background: 'var(--bg-surface-muted)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--primary)',
                  }}
                >
                  {starMode === 'weak' ? 'Show STAR Fix' : 'Show Weak'}
                </button>
              </div>
              <h3 className="bento-title">Turn vague lines into clear STAR stories</h3>
            </div>

            <div className="bento-mockup" style={{ marginTop: '12px', borderRadius: '16px', minHeight: '112px' }}>
              <TextMorph textKey={starMode}>
                {starMode === 'weak' ? (
                  <div>
                    <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--crimson-text)', marginBottom: '6px' }}>
                      WEAK BULLET
                    </div>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      &ldquo;Helped the team with customer reports and fixed dashboard bugs.&rdquo;
                    </p>
                  </div>
                ) : (
                  <div>
                    <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '6px' }}>
                      STAR METHOD FIX
                    </div>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
                      &ldquo;Rebuilt weekly customer reports in SQL so product managers could spot drop-offs faster.&rdquo;
                    </p>
                  </div>
                )}
              </TextMorph>
            </div>
          </MagicCard>

          {/* Card 3: Words & Style Guard (1-col) */}
          <MagicCard className="bento-card bento-span-4">
            <div className="bento-card-content">
              <span className="badge-emerald-sm" style={{ display: 'inline-block', marginBottom: '12px' }}>
                Words &amp; Style Guard
              </span>
              <h3 className="bento-title">Sound like a real person</h3>
              <p className="bento-desc text-pretty">
                Hover or tap a check to see what we catch before you apply.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '14px' }}>
                {GUARD_BADGES.map((badge) => {
                  const active = activeGuard === badge.id;
                  return (
                    <button
                      key={badge.id}
                      type="button"
                      onMouseEnter={() => setActiveGuard(badge.id)}
                      onClick={() => setActiveGuard(badge.id)}
                      style={{
                        padding: '6px 11px',
                        borderRadius: '999px',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        border: active ? '1px solid #10B981' : '1px solid var(--border-subtle)',
                        background: active ? 'var(--mint-bg)' : 'var(--bg-surface-muted)',
                        color: active ? 'var(--mint-text)' : 'var(--text-secondary)',
                      }}
                    >
                      {badge.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bento-mini-log" style={{ marginTop: '14px', borderRadius: '16px' }}>
              <div className="log-row">{currentGuard.label}:</div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '4px', lineHeight: 1.45 }}>
                {currentGuard.tip}
              </div>
            </div>
          </MagicCard>

          {/* Card 4: LinkedIn Visibility Simulator (2-col) */}
          <MagicCard className="bento-card bento-span-8">
            <div className="bento-card-content">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '12px' }}>
                <span className="badge-emerald-sm">LinkedIn Visibility Simulator</span>
                <button
                  type="button"
                  onClick={() => setLinkedinFixed((f) => !f)}
                  className={linkedinFixed ? 'btn btn-secondary btn-sm' : 'btn btn-primary btn-sm'}
                  style={{ padding: '7px 14px', fontSize: '0.82rem' }}
                >
                  {linkedinFixed ? 'Reset Preview' : 'Apply Fix'}
                </button>
              </div>
              <h3 className="bento-title">Show up in real Hiring Manager searches</h3>
              <p className="bento-desc text-pretty">
                Click <strong>Apply Fix</strong> to match your headline and Open-to-Work settings to your years of experience.
              </p>
            </div>

            <div
              className="bento-mockup"
              style={{
                marginTop: '14px',
                borderRadius: '16px',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                gap: '16px',
                alignItems: 'center',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                    HIRING MANAGER QUERIES
                  </span>
                  <span
                    className={linkedinFixed ? 'badge-emerald-sm' : 'badge-crimson-sm'}
                  >
                    {linkedinFixed ? 'Top 5% Match' : 'Page 6 (Hidden)'}
                  </span>
                </div>
                <ol style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  <li className="tabular-nums"><strong>1.</strong> &ldquo;Data Analyst SQL Tableau&rdquo;</li>
                  <li className="tabular-nums"><strong>2.</strong> &ldquo;Product Analytics 3+ YOE&rdquo;</li>
                  <li className="tabular-nums"><strong>3.</strong> &ldquo;Reporting Analyst US Remote&rdquo;</li>
                </ol>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                  OPEN-TO-WORK &amp; YOE TAGS
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  <span className="badge-emerald-sm">{linkedinFixed ? 'Mid-Level (3–5 YOE)' : 'Generic Title'}</span>
                  <span className="badge-emerald-sm">{linkedinFixed ? 'US Remote + Hybrid' : 'City Missing'}</span>
                </div>
              </div>
            </div>
          </MagicCard>

          {/* Card 5: 90-Day Funnel & 7-Day Plan (1-col) */}
          <MagicCard className="bento-card bento-span-4">
            <div className="bento-card-content">
              <span className="badge-emerald-sm" style={{ display: 'inline-block', marginBottom: '12px' }}>
                90-Day Funnel &amp; 7-Day Plan
              </span>
              <h3 className="bento-title">Fix your weakest stage first</h3>
              <p className="bento-desc text-pretty">
                Tap a stage to see your 7-Day action step.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px', marginTop: '14px' }}>
                {FUNNEL_STAGES.map((stage) => {
                  const active = activeStage === stage.id;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setActiveStage(stage.id)}
                      style={{
                        padding: '8px 4px',
                        borderRadius: '10px',
                        fontSize: '0.76rem',
                        fontWeight: 700,
                        border: active ? '1px solid #15803D' : '1px solid var(--border-subtle)',
                        background: active ? '#15803D' : 'var(--bg-surface-muted)',
                        color: active ? '#FFFFFF' : 'var(--text-secondary)',
                      }}
                    >
                      {stage.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bento-mini-log" style={{ marginTop: '14px', borderRadius: '16px' }}>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-primary)', fontWeight: 500, lineHeight: 1.45 }}>
                {currentStage.fix}
              </div>
            </div>
          </MagicCard>

          {/* Card 6: Crafture Engine (AnimatedBeam + Mascot, 1-col) */}
          <MagicCard className="bento-card bento-span-8">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
              <div style={{ flex: '1 1 260px' }}>
                <span className="badge-emerald-sm" style={{ display: 'inline-block', marginBottom: '12px' }}>
                  Crafture Career Engine
                </span>
                <h3 className="bento-title">Resume + LinkedIn, checked together</h3>
                <p className="bento-desc text-pretty">
                  Both profiles feed into one clear report so your story matches everywhere recruiters look.
                </p>
              </div>
              <CraftureMascot size={56} />
            </div>

            {/* Animated SVG Beam connecting Resume & LinkedIn -> Crafture GPS */}
            <div
              className="bento-mockup"
              style={{
                marginTop: '16px',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                padding: '18px 20px',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ padding: '8px 14px', borderRadius: '10px', background: 'var(--bg-surface-white)', border: '1px solid var(--border-subtle)', fontSize: '0.82rem', fontWeight: 700 }}>
                  Resume PDF
                </div>
                <div style={{ padding: '8px 14px', borderRadius: '10px', background: 'var(--bg-surface-white)', border: '1px solid var(--border-subtle)', fontSize: '0.82rem', fontWeight: 700 }}>
                  LinkedIn URL
                </div>
              </div>

              <svg viewBox="0 0 180 80" style={{ flex: 1, maxWidth: '200px', height: '72px' }} aria-hidden="true">
                <path d="M 0 18 C 70 18, 100 40, 180 40" stroke="var(--border-subtle)" strokeWidth="2.5" fill="none" />
                <path d="M 0 62 C 70 62, 100 40, 180 40" stroke="var(--border-subtle)" strokeWidth="2.5" fill="none" />
                <motion.path
                  d="M 0 18 C 70 18, 100 40, 180 40"
                  stroke="#10B981"
                  strokeWidth="2.5"
                  strokeDasharray="12 14"
                  fill="none"
                  animate={{ strokeDashoffset: [26, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
                />
                <motion.path
                  d="M 0 62 C 70 62, 100 40, 180 40"
                  stroke="#15803D"
                  strokeWidth="2.5"
                  strokeDasharray="12 14"
                  fill="none"
                  animate={{ strokeDashoffset: [26, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
                />
              </svg>

              <div
                style={{
                  padding: '12px 16px',
                  borderRadius: '14px',
                  background: '#15803D',
                  color: '#FFFFFF',
                  fontWeight: 700,
                  fontSize: '0.86rem',
                  textAlign: 'center',
                }}
              >
                Career GPS Report
              </div>
            </div>
          </MagicCard>

        </div>
      </div>
    </section>
  );
}
