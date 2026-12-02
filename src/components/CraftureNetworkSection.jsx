'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MagicCard, TextMorph } from './MagicPrimitives';

const CAMPAIGNS = {
  'Hiring Manager Intro': {
    sent: 18,
    limit: 25,
    pct: 72,
    target: 'Engineering Manager · Stripe',
    message:
      'Hi Alex — saw your team is hiring a Frontend Engineer. I recently shipped a React dashboard that cut page load time in half and would love to connect.',
  },
  'Referral Ask': {
    sent: 12,
    limit: 20,
    pct: 60,
    target: 'Senior Data Analyst · Wise',
    message:
      'Hi Priya — I’m applying for the Product Analyst role on your team. Would you be open to a quick 2-minute look at my resume for a referral?',
  },
  'Email Follow-Up': {
    sent: 15,
    limit: 25,
    pct: 60,
    target: 'Technical Recruiter · Vercel',
    message:
      'Hi Jordan — following up on my application for the UI Engineer role from Tuesday. Happy to share a quick walkthrough of my recent work anytime.',
  },
};

const BENEFITS = [
  {
    title: 'Runs Safely in Your Browser',
    desc: 'Never share your LinkedIn password with unknown cloud servers — natural human pacing protects your account.',
  },
  {
    title: 'Personal Messages, Not Copy-Paste Spam',
    desc: "Tailors connection notes, referral asks, and email follow-ups to each hiring manager's role.",
  },
  {
    title: 'Live Reply & Follow-Up Tracking',
    desc: 'Automatically syncs outreach status to a simple sheet so no warm lead slips through the cracks.',
  },
];

export default function CraftureNetworkSection() {
  const [activeCampaign, setActiveCampaign] = useState('Hiring Manager Intro');
  const current = CAMPAIGNS[activeCampaign];

  return (
    <section
      className="section"
      id="crafture-network"
      aria-labelledby="crafture-network-heading"
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: '32px',
            alignItems: 'center',
          }}
        >
          {/* Left Side — Clear Overview & Why It's Better */}
          <div>
            <div className="badge badge-emerald">
              <span className="pulse-dot" aria-hidden="true"></span>
              CHROME EXTENSION · LINKEDIN &amp; EMAIL CAMPAIGNS
            </div>

            <h2 className="section-heading text-balance" id="crafture-network-heading" style={{ textAlign: 'left' }}>
              Reach Hiring Managers &amp; Referrals Automatically —{' '}
              <span className="gradient-text">Safely</span>
            </h2>

            <p className="section-subtext text-pretty" style={{ textAlign: 'left', margin: '12px 0 24px' }}>
              Fixing your resume is step one. Crafture Network is our Chrome extension that helps you run daily LinkedIn and email outreach campaigns while you prep for interviews.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '28px' }}>
              {BENEFITS.map((item, idx) => (
                <div
                  key={item.title}
                  className="glass-panel"
                  style={{
                    borderRadius: '16px',
                    padding: '16px 18px',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '12px',
                  }}
                >
                  <span
                    className="badge-emerald-sm tabular-nums"
                    style={{ marginTop: '2px', flexShrink: 0 }}
                  >
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
                      {item.title}
                    </h3>
                    <p className="text-pretty" style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <a href="#pricing" className="btn btn-primary btn-lg btn-shimmer">
              Request Crafture Network Access →
            </a>
          </div>

          {/* Right Side — Compact Interactive Fake-UI Extension Card */}
          <MagicCard style={{ padding: '24px' }}>
            <div>
              {/* Extension Top Bar */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                  paddingBottom: '14px',
                  borderBottom: '1px solid var(--border-subtle)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <img
                    src="/assets/images/crafture-network-logo.jpg"
                    alt="Crafture Network"
                    width={32}
                    height={32}
                    style={{ borderRadius: '8px', objectFit: 'cover' }}
                  />
                  <span style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
                    Crafture Network
                  </span>
                </div>
                <span className="badge-emerald-sm" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <span className="pulse-dot" aria-hidden="true"></span>
                  Active
                </span>
              </div>

              {/* Campaign Selector Pills */}
              <div style={{ marginTop: '16px' }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '8px' }}>
                  Select Campaign
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {Object.keys(CAMPAIGNS).map((name) => {
                    const active = activeCampaign === name;
                    return (
                      <button
                        key={name}
                        type="button"
                        onClick={() => setActiveCampaign(name)}
                        style={{
                          padding: '7px 12px',
                          borderRadius: '10px',
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          border: active ? '1px solid #15803D' : '1px solid var(--border-subtle)',
                          background: active ? '#15803D' : 'var(--bg-surface-muted)',
                          color: active ? '#FFFFFF' : 'var(--text-secondary)',
                          transition: 'all 150ms ease',
                        }}
                      >
                        {name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Daily Safe Limit Bar + Safety Status */}
              <div
                className="bento-mockup"
                style={{
                  marginTop: '16px',
                  borderRadius: '16px',
                  padding: '14px 16px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px', gap: '8px', flexWrap: 'wrap' }}>
                  <span className="tabular-nums" style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    {current.sent} / {current.limit} sent today
                  </span>
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#15803D' }}>
                    ✓ Safe Browser Pacing
                  </span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-bar-fill"
                    style={{ width: `${current.pct}%`, transition: 'width 250ms ease' }}
                  ></div>
                </div>
              </div>

              {/* Sample Outreach Message Preview */}
              <div
                className="bento-mockup"
                style={{
                  marginTop: '14px',
                  borderRadius: '16px',
                  padding: '16px',
                  minHeight: '116px',
                }}
              >
                <TextMorph textKey={activeCampaign}>
                  <div>
                    <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '6px' }}>
                      TO: {current.target}
                    </div>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      &ldquo;{current.message}&rdquo;
                    </p>
                  </div>
                </TextMorph>
              </div>
            </div>
          </MagicCard>
        </motion.div>
      </div>
    </section>
  );
}
