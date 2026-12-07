'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://carrer-gps-asess.onrender.com';

/* ------------------------------------------------------------------ */
/*  SAMPLE DATA ONLY — clearly labelled dummy data for Alex Rivera.   */
/*  Nothing here is a real user result.                               */
/* ------------------------------------------------------------------ */

const OVERALL_SCORE = 72;

const SCORES = [
  { label: 'Resume Health', value: 74, note: 'Solid structure, thin on the keywords recruiters scan for.' },
  { label: 'LinkedIn Health', value: 64, note: 'Hard for recruiters to find in search.' },
  { label: 'JD Match', value: 68, note: 'Close to target roles, with a few clear gaps.' },
];

const PHASE_STAGES = [
  { id: 'resume', label: 'Resume', state: 'done' },
  { id: 'screen', label: 'Screen', state: 'done' },
  { id: 'tech', label: 'Technical', state: 'current' },
  { id: 'final', label: 'Final', state: 'todo' },
  { id: 'offer', label: 'Offer', state: 'todo' },
];

const BOTTLENECKS = [
  {
    title: 'Technical rounds',
    desc: 'Clears recruiter screens, then stalls at the technical stage. This is where the search is leaking.',
    tag: 'MAIN BOTTLENECK',
  },
  {
    title: 'LinkedIn is hard to find',
    desc: 'Headline and About section miss the terms recruiters actually search for.',
    tag: 'VISIBILITY',
  },
  {
    title: 'Resume misses live JD keywords',
    desc: 'Key tools from current job posts are missing or buried in a skills list.',
    tag: 'ATS GAP',
  },
];

const STRENGTHS = [
  'Clear, measurable impact in past roles',
  'Steady work history in analytics',
  'Strong SQL and reporting foundation',
];

const WEAKNESSES = [
  'Headline reads generic and forgettable',
  'Skills list misses tools from live job posts',
  'No ready STAR stories for technical rounds',
];

const MISSING_SKILLS = ['SQL Window Functions', 'Power BI', 'A/B Testing', 'Stakeholder Reporting'];

const RECOMMENDED_ACTIONS = [
  'Add the top missing skills from live job posts',
  'Rewrite the headline for recruiter search',
  'Prep four STAR stories for technical rounds',
  'Apply only to high-fit roles and track every stage',
];

const ROADMAP = {
  30: {
    title: 'Days 1–30 · Fix the foundation',
    items: [
      'Rewrite resume bullets in STAR format',
      'Add the missing keywords from live job posts',
      'Refresh the LinkedIn headline and About section',
      'Shortlist 20 high-fit roles to target first',
    ],
  },
  60: {
    title: 'Days 31–60 · Get seen and screened',
    items: [
      'Apply to high-fit roles every day, not in bursts',
      'Message hiring managers directly on LinkedIn',
      'Practise technical rounds with real role problems',
      'Track every application and reply in one place',
    ],
  },
  90: {
    title: 'Days 61–90 · Turn interviews into offers',
    items: [
      'Sharpen final-round stories and salary talking points',
      'Follow up on every open thread, no loose ends',
      'Re-run the check and compare scores with day one',
      'Double down on what is working, drop what is not',
    ],
  },
};

const ROADMAP_TABS = [
  { id: 30, label: '30 Days' },
  { id: 60, label: '60 Days' },
  { id: 90, label: '90 Days' },
];

function ScoreRing({ value, size = 148 }) {
  const r = 60;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} viewBox="0 0 148 148" role="img" aria-label={`Overall score ${value} out of 100`}>
        <circle cx="74" cy="74" r={r} fill="none" stroke="#E5EAE6" strokeWidth="11" />
        <motion.circle
          cx="74"
          cy="74"
          r={r}
          fill="none"
          stroke="#15803D"
          strokeWidth="11"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          whileInView={{ strokeDashoffset: offset }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          transform="rotate(-90 74 74)"
        />
      </svg>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, color: '#17251F', lineHeight: 1 }}>
          {value}
          <span style={{ fontSize: '1rem', color: '#64748B' }}>/100</span>
        </span>
        <span style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.08em', color: '#15803D', marginTop: '4px' }}>
          GOOD START
        </span>
      </div>
    </div>
  );
}

function ScoreBar({ label, value, note }) {
  return (
    <div style={{ marginBottom: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '6px' }}>
        <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#17251F' }}>{label}</span>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', fontWeight: 800, color: '#15803D' }}>
          {value}/100
        </span>
      </div>
      <div style={{ height: '8px', borderRadius: '9999px', background: '#E5EAE6', overflow: 'hidden' }}>
        <motion.div
          style={{ height: '100%', borderRadius: '9999px', background: '#15803D' }}
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>
      <p style={{ fontSize: '0.8rem', color: '#64748B', marginTop: '5px', lineHeight: 1.45 }}>{note}</p>
    </div>
  );
}

export default function SampleReportPreview() {
  const [roadmapTab, setRoadmapTab] = useState(30);
  const roadmap = ROADMAP[roadmapTab];

  return (
    <section className="section" id="sample-report" aria-labelledby="sample-report-heading">
      <div className="container">
        <div className="section-intro text-center">
          <div className="badge badge-emerald">A Peek Inside Your Report</div>
          <h2 className="section-heading text-balance" id="sample-report-heading">
            This is what your <span className="gradient-text">career health report</span> looks like.
          </h2>
          <p className="section-subtext text-pretty">
            One clear dashboard instead of guesswork. Scores, bottlenecks, and a plan — all from a two-minute
            AI career assessment.
          </p>
        </div>

        <div
          className="glass-panel"
          style={{ borderRadius: '24px', padding: '28px', maxWidth: '1020px', margin: '0 auto', overflow: 'hidden' }}
        >
          {/* Sample badge */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              paddingBottom: '20px',
              marginBottom: '24px',
              borderBottom: '1px solid var(--border-subtle)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <span
                style={{
                  background: '#FEF2F2',
                  border: '1px solid #FECACA',
                  color: '#DC2626',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  padding: '5px 10px',
                  borderRadius: '8px',
                  fontFamily: 'var(--font-mono)',
                  letterSpacing: '0.04em',
                }}
              >
                SAMPLE REPORT • DUMMY DATA
              </span>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Example only — not a real result
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: '#15803D',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: '0.85rem',
                }}
              >
                AR
              </span>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.92rem', color: 'var(--text-primary)', lineHeight: 1.2 }}>
                  Alex Rivera
                </div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Target role: Data Analyst</div>
              </div>
            </div>
          </div>

          {/* Scores row */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '28px',
              marginBottom: '28px',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                background: 'var(--mint-bg)',
                border: '1px solid var(--mint-border)',
                borderRadius: '18px',
                padding: '24px 16px',
              }}
            >
              <span style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em', color: 'var(--text-muted)', marginBottom: '12px' }}>
                OVERALL CAREER HEALTH SCORE
              </span>
              <ScoreRing value={OVERALL_SCORE} />
              <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '14px', lineHeight: 1.5, maxWidth: '260px' }}>
                A solid base. Fix the technical-round bottleneck and the score climbs fast.
              </p>
            </div>

            <div style={{ padding: '4px 0' }}>
              {SCORES.map((s) => (
                <ScoreBar key={s.label} label={s.label} value={s.value} note={s.note} />
              ))}
            </div>
          </div>

          {/* Current phase */}
          <div
            style={{
              background: 'var(--bg-surface-muted)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '16px',
              padding: '20px 22px',
              marginBottom: '28px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.06em', color: 'var(--text-muted)' }}>
                CURRENT JOB-HUNT PHASE
              </span>
              <span className="badge-emerald-sm">Recruiter Screen → Technical</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0' }}>
              {PHASE_STAGES.map((stage, i) => (
                <React.Fragment key={stage.id}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', minWidth: '64px' }}>
                    <span
                      style={{
                        width: '26px',
                        height: '26px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.78rem',
                        fontWeight: 800,
                        background: stage.state === 'done' ? '#15803D' : stage.state === 'current' ? '#DC2626' : '#FFFFFF',
                        color: stage.state === 'todo' ? '#64748B' : '#FFFFFF',
                        border: stage.state === 'todo' ? '1.5px solid var(--border-medium)' : '1.5px solid transparent',
                        boxShadow: stage.state === 'current' ? '0 0 0 4px rgba(220, 38, 38, 0.15)' : 'none',
                      }}
                    >
                      {stage.state === 'done' ? '✓' : i + 1}
                    </span>
                    <span
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: stage.state === 'current' ? 800 : 600,
                        color: stage.state === 'current' ? '#DC2626' : 'var(--text-secondary)',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {stage.label}
                      {stage.state === 'current' ? ' • You are here' : ''}
                    </span>
                  </div>
                  {i < PHASE_STAGES.length - 1 && (
                    <div
                      style={{
                        flex: 1,
                        height: '2px',
                        background: stage.state === 'done' ? '#15803D' : 'var(--border-medium)',
                        margin: '0 4px 18px',
                        minWidth: '12px',
                      }}
                    />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Bottlenecks */}
          <div style={{ marginBottom: '28px' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '12px' }}>
              Identified bottlenecks
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '14px' }}>
              {BOTTLENECKS.map((b) => (
                <div
                  key={b.title}
                  style={{
                    border: '1px solid var(--crimson-border)',
                    background: 'var(--crimson-bg)',
                    borderRadius: '14px',
                    padding: '16px 18px',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-block',
                      fontSize: '0.66rem',
                      fontWeight: 800,
                      letterSpacing: '0.06em',
                      color: 'var(--crimson-text)',
                      marginBottom: '6px',
                    }}
                  >
                    {b.tag}
                  </span>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.94rem', color: 'var(--text-primary)', marginBottom: '4px' }}>
                    {b.title}
                  </div>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{b.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Strengths / Weaknesses / Missing skills */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '14px',
              marginBottom: '28px',
            }}
          >
            <div style={{ border: '1px solid var(--border-subtle)', borderRadius: '14px', padding: '18px' }}>
              <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '10px' }}>
                ✓ Strengths
              </h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {STRENGTHS.map((s) => (
                  <li key={s} style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.45, paddingLeft: '16px', position: 'relative' }}>
                    <span style={{ position: 'absolute', left: 0, color: '#15803D', fontWeight: 800 }}>•</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ border: '1px solid var(--border-subtle)', borderRadius: '14px', padding: '18px' }}>
              <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '10px' }}>
                ! Weaknesses to fix
              </h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {WEAKNESSES.map((w) => (
                  <li key={w} style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.45, paddingLeft: '16px', position: 'relative' }}>
                    <span style={{ position: 'absolute', left: 0, color: '#DC2626', fontWeight: 800 }}>•</span>
                    {w}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ border: '1px solid var(--border-subtle)', borderRadius: '14px', padding: '18px' }}>
              <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '10px' }}>
                Missing skills
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {MISSING_SKILLS.map((skill) => (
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
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '10px', lineHeight: 1.45 }}>
                Pulled from live job posts for the target role — not a generic list.
              </p>
            </div>
          </div>

          {/* Recommended actions */}
          <div style={{ marginBottom: '28px' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '12px' }}>
              Recommended actions
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '10px' }}>
              {RECOMMENDED_ACTIONS.map((action, i) => (
                <div
                  key={action}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '10px',
                    background: 'var(--bg-surface-muted)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '12px',
                    padding: '12px 14px',
                  }}
                >
                  <span
                    style={{
                      width: '22px',
                      height: '22px',
                      borderRadius: '50%',
                      background: '#15803D',
                      color: '#FFFFFF',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {i + 1}
                  </span>
                  <span style={{ fontSize: '0.86rem', color: 'var(--text-primary)', lineHeight: 1.45, fontWeight: 500 }}>
                    {action}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 30/60/90 roadmap tabs */}
          <div
            style={{
              background: '#17251F',
              borderRadius: '18px',
              padding: '24px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 700, color: '#FFFFFF' }}>
                Your 30/60/90 day career roadmap
              </h3>
              <div style={{ display: 'flex', gap: '6px', background: 'rgba(255,255,255,0.08)', padding: '4px', borderRadius: '9999px' }}>
                {ROADMAP_TABS.map((tab) => {
                  const active = roadmapTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setRoadmapTab(tab.id)}
                      aria-pressed={active}
                      style={{
                        padding: '7px 16px',
                        borderRadius: '9999px',
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        background: active ? '#15803D' : 'transparent',
                        color: active ? '#FFFFFF' : '#C9D6CE',
                        transition: 'all 150ms ease',
                      }}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={roadmapTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#6EE7B7', marginBottom: '12px' }}>
                  {roadmap.title}
                </div>
                <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '10px' }}>
                  {roadmap.items.map((item) => (
                    <li
                      key={item}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '10px',
                        fontSize: '0.88rem',
                        color: '#E5EAE6',
                        lineHeight: 1.5,
                      }}
                    >
                      <span style={{ color: '#34D399', fontWeight: 800, flexShrink: 0 }}>✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Footer note + CTA */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '16px',
              marginTop: '24px',
            }}
          >
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.5, maxWidth: '520px' }}>
              All scores and details above are sample data for Alex Rivera, shown only to preview the report format.
              Your own report is built from your resume and LinkedIn.
            </p>
            <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
              Get My Own Report
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
