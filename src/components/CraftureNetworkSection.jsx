'use client';

import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from './Icons';
import { useMascot } from '../context/MascotContext';

const CAMPAIGNS = {
  'Hiring Manager Intro': {
    sent: 18,
    limit: 25,
    target: 'Engineering Manager · Stripe',
    message:
      'Hi Alex — saw your team is hiring a Frontend Engineer. I recently shipped a React dashboard that cut page load time in half and would love to connect.',
    tip: 'Direct hiring-manager notes under 35 words with one concrete metric get significantly higher reply rates.',
  },
  'Referral Ask': {
    sent: 12,
    limit: 20,
    target: 'Senior Data Analyst · Wise',
    message:
      'Hi Priya — I’m applying for the Product Analyst role on your team. Would you be open to a quick 2-minute look at my resume for a referral?',
    tip: 'Asking for a quick 2-minute resume look respects their time and makes referrals easy to say yes to.',
  },
  'Email Follow-Up': {
    sent: 15,
    limit: 25,
    target: 'Technical Recruiter · Vercel',
    message:
      'Hi Jordan — following up on my application for the UI Engineer role from Tuesday. Happy to share a quick walkthrough of my recent work anytime.',
    tip: 'Polite follow-ups keep you top of mind while Crafture logs every reply status automatically to your sheet.',
  },
};

export default function CraftureNetworkSection() {
  const [campaign, setCampaign] = useState('Hiring Manager Intro');
  const cardRef = useRef(null);
  const mascot = useMascot();
  const current = CAMPAIGNS[campaign];
  const pct = Math.round((current.sent / current.limit) * 100);

  function tilt(event) {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches)
      return;
    const rect = event.currentTarget.getBoundingClientRect();
    const rx = ((rect.top + rect.height / 2 - event.clientY) / rect.height) * 5;
    const ry = ((event.clientX - rect.left - rect.width / 2) / rect.width) * 6;
    cardRef.current.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  }

  return (
    <section id="crafture-network" className="network">
      <div className="wrap section split">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2>
            Take the next step <em>in outreach.</em>
          </h2>
          <p>
            Use the Crafture Network Chrome extension to tailor LinkedIn introductions, ask for
            referrals, and follow up by email. Campaigns run in your browser and sync reply status
            to a sheet.
          </p>
          <a className="button outline" href="#pricing">
            Explore access plans
          </a>
        </motion.div>

        <div
          className="campaign"
          ref={cardRef}
          onPointerMove={tilt}
          onPointerLeave={() => {
            if (cardRef.current) cardRef.current.style.transform = '';
          }}
        >
          <div className="paper-bar">
            <span>
              <Icon name="people" size={16} /> Outreach preview
            </span>
            <span className="campaign-mascot-badge">
              <img
                src="/assets/images/mascot-network.webp"
                alt="Crafture LinkedIn outreach guide"
                width="34"
                height="30"
              />
              SAMPLE
            </span>
          </div>
          <div className="field">
            <label htmlFor="campaign-type">Campaign</label>
            <select
              id="campaign-type"
              value={campaign}
              onChange={(e) => {
                const next = e.target.value;
                setCampaign(next);
                mascot?.explain({
                  label: `Outreach · ${next}`,
                  text: CAMPAIGNS[next].tip,
                  pose: 'network',
                });
              }}
            >
              {Object.keys(CAMPAIGNS).map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={campaign}
              aria-live="polite"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
            >
              <small>TO</small>
              <h3>{current.target}</h3>
              <p>{current.message}</p>
              <div className="progress-label tabular-nums">
                {current.sent} of {current.limit} messages sent
              </div>
              <div className="animated-progress-track" aria-hidden="true">
                <motion.div
                  className="animated-progress-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
              <progress
                className="sr-only"
                aria-label="Campaign messages sent"
                max={current.limit}
                value={current.sent}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
