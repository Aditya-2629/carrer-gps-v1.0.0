'use client';

import React, { useState, useEffect } from 'react';
import { CraftureMascot, NumberTicker } from './MagicPrimitives';
import HeroLoopDemo from './HeroLoopDemo';
import ReactiveMascot from './ReactiveMascot';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://carrer-gps-asess.onrender.com';

const FLOW_STEPS = ['Assess', 'Diagnose', 'Optimise', 'Execute', 'Improve'];

export default function Hero() {
  const keywords = ['prep for interviews', 'work your day job', 'spend time with family', 'rest and recharge'];
  const [keywordIndex, setKeywordIndex] = useState(0);
  const [previewScore, setPreviewScore] = useState(64);
  const [ctaHovered, setCtaHovered] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setKeywordIndex(prev => (prev + 1) % keywords.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [keywords.length]);

  useEffect(() => {
    const timer = setTimeout(() => setPreviewScore(88), 650);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="hero-section" id="hero" aria-labelledby="hero-title">
      <div className="container hero-container">
        {/* Split hero: copy left, live product loop right */}
        <div className="grid w-full items-center gap-10 text-center lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 lg:text-left">
          <div className="flex flex-col items-center lg:items-start">
            <div className="hero-badge-wrap">
              <span className="badge badge-emerald">
                <span className="pulse-dot" aria-hidden="true"></span>
                Free 2-Minute Job Search Check
              </span>
            </div>

            <h1 className="hero-title text-balance" id="hero-title">
              Sent hundreds of applications and heard nothing back?<br />
              <span className="gradient-text">Find out why — in about two minutes.</span>
            </h1>

            <div className="hero-rotating-wrap">
              <span>Crafture keeps your search moving while you{' '}</span>
              <span className="rotating-pill" id="rotatingKeyword">{keywords[keywordIndex]}</span>
            </div>

            {/* What Crafture does — career intelligence, not a consultancy */}
            <p className="hero-desc text-pretty" style={{ marginBottom: '14px' }}>
              <strong style={{ color: 'var(--text-primary)' }}>Crafture is a career intelligence platform.</strong>{' '}
              Our AI career assessment reads your resume and LinkedIn, pinpoints exactly where
              your search is stalling, and turns it into a fix-first plan you can act on this week.
            </p>

            <p className="hero-desc text-pretty" style={{ marginBottom: '28px' }}>
              We compare your profile against 90+ real US job descriptions — surfacing the
              ATS resume optimization gaps and LinkedIn recruiter SEO misses that keep you
              invisible — then rebuild your strongest stories with the STAR method resume
              approach and map the next steps onto a 30/60/90 day career roadmap.
            </p>

            {/* How it works: Assess → Diagnose → Optimise → Execute → Improve */}
            <ol
              className="mb-7 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-2 lg:justify-start"
              aria-label="How Crafture works"
            >
              {FLOW_STEPS.map((step, i) => (
                <li key={step} className="flex items-center gap-1.5">
                  <span
                    className="rounded-full px-2.5 py-1 text-[11px] font-bold"
                    style={i === 0
                      ? { background: '#15803D', color: '#FFFFFF' }
                      : { background: '#F5F7F5', color: '#252B28', border: '1px solid #E5EAE6' }}
                  >
                    {i + 1}. {step}
                  </span>
                  {i < FLOW_STEPS.length - 1 && (
                    <span style={{ color: '#15803D', fontSize: '12px' }} aria-hidden="true">→</span>
                  )}
                </li>
              ))}
            </ol>

            <div
              className="hero-cta-group"
              onMouseEnter={() => setCtaHovered(true)}
              onMouseLeave={() => setCtaHovered(false)}
            >
              <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg btn-shimmer" id="heroStartBtn">
                <span>Check My Job Search</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>
              <a href="#pricing" className="btn btn-secondary btn-lg" id="heroPricingBtn">
                <span>See Pricing</span>
              </a>
            </div>

            <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
              Free 2-minute check &nbsp;·&nbsp; No big upfront fees &nbsp;·&nbsp; No cut of your salary
            </p>
          </div>

          {/* Right: looping product demo + reactive mascot accent */}
          <div className="relative pb-2">
            <HeroLoopDemo />
            <ReactiveMascot
              reactive={ctaHovered}
              size={112}
              className="pointer-events-none absolute -bottom-3 left-0 z-10 sm:-left-3"
            />
          </div>
        </div>

        {/* Compact Live Score Preview Card + Animated Crafture Mascot */}
        <div
          className="glass-panel"
          style={{
            width: '100%',
            maxWidth: '720px',
            margin: '32px auto 24px',
            padding: '20px 24px',
            borderRadius: '24px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '20px',
            textAlign: 'left',
          }}
          aria-label="Live Career GPS score preview"
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <CraftureMascot size={52} />
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                Live Career GPS Check
              </div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Compared against 90+ real US job descriptions
              </div>
              <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                Top fix: Add missing skills &amp; STAR Method results
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginLeft: 'auto' }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Match Score
              </div>
              <div style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--primary)', lineHeight: 1.1 }}>
                <NumberTicker value={previewScore} suffix="%" />
              </div>
            </div>
            <span className="badge-emerald-sm" style={{ padding: '6px 12px', borderRadius: '10px' }}>
              7-Day Plan Ready
            </span>
          </div>
        </div>

        {/* 3-Stat Recruiting Authority Bar */}
        <div
          className="glass-panel"
          style={{
            width: '100%',
            maxWidth: '720px',
            margin: '20px auto 0',
            padding: '16px 24px',
            borderRadius: '18px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
            gap: '16px',
            textAlign: 'center',
          }}
          aria-label="Crafture US recruiting track record"
        >
          <div>
            <div className="tabular-nums" style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--primary)' }}>
              8+ Years
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>
              US Tech &amp; Staffing Experience
            </div>
          </div>
          <div>
            <div className="tabular-nums" style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--primary)' }}>
              3,000+
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>
              Candidates Placed Across Domains
            </div>
          </div>
          <div>
            <div className="tabular-nums" style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--primary)' }}>
              90+
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>
              Real US Job Descriptions Scanned Live
            </div>
          </div>
        </div>

        {/* Real Job Seeker Social Proof Card */}
        <div className="job-seeker-proof-card" aria-label="Candidate testimonial">
          <div className="job-seeker-avatar-cluster">
            <img
              src="/Avatar Banner.png"
              alt="Job seekers hired at Amazon, Wise, and top US companies"
              className="job-seeker-avatars-img"
              width="192"
              height="48"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="job-seeker-quote-box">
            <p className="job-seeker-quote-text">
              &ldquo;I got recruiters from Amazon, Wise, and other companies reaching out to me already!&rdquo;
            </p>
          </div>
        </div>

        <div className="hero-trust-list">
          <div className="trust-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="trust-icon" aria-hidden="true">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              <path d="m9 12 2 2 4-4"/>
            </svg>
            <span>No Big Upfront Fees</span>
          </div>
          <div className="trust-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="trust-icon" aria-hidden="true">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            <span>No Cut of Your Salary</span>
          </div>
          <div className="trust-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="trust-icon" aria-hidden="true">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
            <span>Smart Tools + Real Coaches</span>
          </div>
          <div className="trust-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="trust-icon" aria-hidden="true">
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
            </svg>
            <span>Built for US Tech &amp; Business Roles</span>
          </div>
        </div>
      </div>
    </section>
  );
}
