'use client';

import React, { useState, useEffect, useRef } from 'react';
import { CraftureMascot, NumberTicker } from './MagicPrimitives';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://carrer-gps-asess.onrender.com';

export default function Hero() {
  const keywords = ['prep for interviews', 'work your day job', 'spend time with family', 'rest and recharge'];
  const [keywordIndex, setKeywordIndex] = useState(0);
  const [previewScore, setPreviewScore] = useState(64);
  const canvasRef = useRef(null);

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

  // Ambient fluid gradient canvas effect (Crafture Forest, Emerald & Teal)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    let t = 0;
    let mouse = { x: width * 0.5, y: height * 0.35 };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const render = () => {
      t += 0.008;
      ctx.clearRect(0, 0, width, height);

      const x1 = width * 0.45 + Math.sin(t * 0.9) * (width * 0.22) + (mouse.x - width * 0.5) * 0.08;
      const y1 = height * 0.35 + Math.cos(t * 0.7) * (height * 0.18) + (mouse.y - height * 0.3) * 0.08;
      const r1 = Math.min(width, height) * 0.65;
      const g1 = ctx.createRadialGradient(x1, y1, 0, x1, y1, r1);
      g1.addColorStop(0, 'rgba(16, 185, 129, 0.22)');
      g1.addColorStop(0.5, 'rgba(21, 128, 61, 0.10)');
      g1.addColorStop(1, 'rgba(16, 185, 129, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const x2 = width * 0.55 + Math.cos(t * 0.8) * (width * 0.2) - (mouse.x - width * 0.5) * 0.06;
      const y2 = height * 0.5 + Math.sin(t * 1.1) * (height * 0.16);
      const r2 = Math.min(width, height) * 0.55;
      const g2 = ctx.createRadialGradient(x2, y2, 0, x2, y2, r2);
      g2.addColorStop(0, 'rgba(21, 128, 61, 0.18)');
      g2.addColorStop(0.6, 'rgba(21, 128, 61, 0.05)');
      g2.addColorStop(1, 'rgba(21, 128, 61, 0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="hero-section" id="hero" aria-labelledby="hero-title">
      <canvas ref={canvasRef} className="hero-gradient-canvas" aria-hidden="true" />
      <div className="hero-radial-vignette" aria-hidden="true" />

      <div className="container hero-container">
        <div className="hero-badge-wrap">
          <span className="badge badge-emerald">
            <span className="pulse-dot" aria-hidden="true"></span>
            Free 2-Minute Job Search Check
          </span>
        </div>

        <h1 className="hero-title text-balance" id="hero-title">
          Applying to 100s of Jobs With No Callbacks?<br />
          <span className="gradient-text">Find Out Why in 2 Minutes.</span>
        </h1>

        <div className="hero-rotating-wrap">
          <span>Crafture keeps your search moving while you{' '}</span>
          <span className="rotating-pill" id="rotatingKeyword">{keywords[keywordIndex]}</span>
        </div>

        <p className="hero-desc text-pretty">
          Upload your resume and LinkedIn. We compare your profile against 90+ real US job descriptions and show you what to fix first.
        </p>

        <div className="hero-cta-group">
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
