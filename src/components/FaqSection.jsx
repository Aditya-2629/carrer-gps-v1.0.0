'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useMascot } from '../context/MascotContext';

const faqs = [
  {
    q: 'Why am I not getting interview calls even when I match the job?',
    a: 'Most US companies use hiring software (ATS) that filters out resumes missing exact job words or clear results. Crafture compares your resume against 90+ real US job descriptions so you see what is blocking callbacks in 2 minutes.',
  },
  {
    q: 'How does your ATS resume checker against real job descriptions work?',
    a: 'Instead of grading your resume with generic rules, we scan 90+ live US job posts in your field. We show you missing skills, skills hidden only in a skills list, and formatting errors so you know how to pass ATS and recruiter screening.',
  },
  {
    q: 'How does Crafture help with LinkedIn profile optimization for US recruiters?',
    a: 'We give you YOE-matched Open-to-Work titles and 3 real Hiring Manager search queries so your LinkedIn profile shows up when US recruiters search for candidates in your domain.',
  },
  {
    q: "How do I fix my job search rejection funnel if I'm stuck at a specific stage?",
    a: 'Career GPS checks your 90-day funnel across applications, phone screens, technical rounds, and finals. It pinpoints your bottleneck stage and builds a step-by-step 7-day + 30/60/90 action plan.',
  },
  {
    q: 'Why is Crafture better than ChatGPT or generic resume tools?',
    a: 'Crafture is built by real US recruiters with 8+ years of staffing experience and 3,000+ placements across Software Engineering, Data & AI, Product, Cloud/DevOps, and Business Analysts (including OPT, H-1B, and US Citizen job seekers). Every fix uses real market data — zero AI buzzwords.',
  },
  {
    q: 'Is Career GPS free to try?',
    a: 'Yes! Your first Career Check is 100% free with no credit card needed. You get your match score, missing skills, STAR Method bullet fixes, and your 7-Day & 30/60/90 Action Plan.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);
  const mascot = useMascot();

  function toggleFaq(i) {
    const next = openIndex === i ? -1 : i;
    setOpenIndex(next);
    if (next >= 0) {
      mascot?.explain({
        label: 'Question',
        text: faqs[i].a,
        pose: 'compass',
      });
    }
  }

  return (
    <section className="section wrap split faq" id="faq">
      <div>
        <h2>
          Good <em>questions.</em>
        </h2>
        <p>Everything you need to know about our recruiter benchmark and 2-minute check.</p>
      </div>
      <div className="faq-list">
        {faqs.map((item, i) => {
          const isOpen = openIndex === i;
          return (
            <div className={`faq-item ${isOpen ? 'is-open' : ''}`} key={item.q}>
              <button
                type="button"
                className="faq-trigger"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                onClick={() => toggleFaq(i)}
              >
                <span>{item.q}</span>
                <span className="faq-sign" aria-hidden="true">
                  {isOpen ? '−' : '+'}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`faq-panel-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    style={{ overflow: 'hidden' }}
                  >
                    <p>{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
