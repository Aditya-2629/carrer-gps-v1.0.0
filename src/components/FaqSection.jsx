'use client';

import React, { useState } from 'react';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: "Why am I not getting interview calls even when I match the job?",
      a: "Most US companies use hiring software (ATS) that filters out resumes missing exact job words or clear results. Crafture compares your resume against 90+ real US job descriptions so you see what is blocking callbacks in 2 minutes."
    },
    {
      q: "How does your ATS resume checker against real job descriptions work?",
      a: "Instead of grading your resume with generic rules, we scan 90+ live US job posts in your field. We show you missing skills, skills hidden only in a skills list, and formatting errors so you know how to pass ATS and recruiter screening."
    },
    {
      q: "How does Crafture help with LinkedIn profile optimization for US recruiters?",
      a: "We give you YOE-matched Open-to-Work titles and 3 real Hiring Manager search queries so your LinkedIn profile shows up when US recruiters search for candidates in your domain."
    },
    {
      q: "How do I fix my job search rejection funnel if I'm stuck at a specific stage?",
      a: "Career GPS checks your 90-day funnel across applications, phone screens, technical rounds, and finals. It pinpoints your bottleneck stage and builds a step-by-step 7-day + 30/60/90 action plan."
    },
    {
      q: "Why is Crafture better than ChatGPT or generic resume tools?",
      a: "Crafture is built by real US recruiters with 8+ years of staffing experience and 3,000+ placements across Software Engineering, Data & AI, Product, Cloud/DevOps, and Business Analysts (including OPT, H-1B, and US Citizen job seekers). Every fix uses real market data — zero AI buzzwords."
    },
    {
      q: "Is Career GPS free to try?",
      a: "Yes! Your first Career Check is 100% free with no credit card needed. You get your match score, missing skills, STAR Method bullet fixes, and your 7-Day & 30/60/90 Action Plan."
    }
  ];

  return (
    <section className="section faq-section" id="faq" aria-labelledby="faq-heading">
      <div className="container faq-container">

        <div className="text-center" style={{ marginBottom: '50px' }}>
          <div className="badge badge-emerald">
            <span className="pulse-dot" aria-hidden="true"></span>
            Common Questions
          </div>
          <h2 className="section-heading text-balance" id="faq-heading">
            Got Questions?<br />
            <span className="gradient-text">We Have Simple Answers.</span>
          </h2>
          <p className="section-subtext text-pretty">
            Everything US job seekers ask about passing ATS, LinkedIn optimization, and fixing their rejection funnel.
          </p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className={`faq-card glass-panel ${isOpen ? 'open' : ''}`}>
                <button
                  type="button"
                  className="faq-question-btn"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(prev => prev === idx ? -1 : idx)}
                >
                  <span>{faq.q}</span>
                  <svg
                    className="faq-chevron"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.25s ease' }}
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                <div
                  className="faq-answer-panel"
                  style={{ display: isOpen ? 'block' : 'none' }}
                >
                  <p className="text-pretty">{faq.a}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
