'use client';

import React, { useState } from 'react';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: "Why am I not getting interview calls even when I match the job?",
      a: "In most cases, your resume never reaches a human. Hiring software filters it out first \u2014 usually because it is missing the exact skills and phrases from the job post, or because your results are buried. Career GPS compares your resume against 90+ real US job descriptions and shows you the exact blockers in about 2 minutes."
    },
    {
      q: "How does the AI career assessment actually work?",
      a: "You upload your resume and LinkedIn, and tell us how your recent applications went. The assessment measures your profile against 90+ live US job posts in your field, then maps where your search is stalling \u2014 applications, phone screens, technical rounds, or finals \u2014 and what to fix first."
    },
    {
      q: "What does ATS resume optimization actually change on my resume?",
      a: "Three things: the right keywords from real job posts, added in context instead of stuffed into a list; STAR method resume bullets that show outcomes, not just duties; and clean formatting that hiring software can read without mangling it. You get before-and-after versions so you can see every change."
    },
    {
      q: "Will this help my LinkedIn show up when recruiters search?",
      a: "Yes \u2014 that is the LinkedIn recruiter SEO part of the report. You get a title matched to your experience level and the actual search phrases hiring managers type when looking for someone in your domain, so your profile appears in the searches that matter."
    },
    {
      q: "What if I get interviews but keep failing at one stage?",
      a: "That is exactly what the job search bottleneck diagnosis is for. If you clear phone screens but stall at technical rounds, the fix is interview prep, not more applications. Career GPS finds your weakest stage and builds your plan around it, instead of handing you generic advice."
    },
    {
      q: "Do you support OPT and H-1B job seekers?",
      a: "Yes. The platform is built for OPT, H-1B, and US citizen job seekers. The audit covers work-authorization-friendly targeting, and the 1:1 calls can walk through visa-specific questions with a coach who has placed candidates across all three paths."
    },
    {
      q: "What do I get in the free report, and what costs extra?",
      a: "The free Career Check includes your match score, missing skills, STAR bullet fixes, and your 7-day plus 30/60/90 day career roadmap \u2014 no credit card needed. Paid plans add ongoing job matching, automated resume tailoring, recruiter outreach, and weekly 1:1 coaching."
    },
    {
      q: "Is Crafture a consultancy or a placement agency?",
      a: "Neither. Crafture is a career intelligence platform: software plus real coaches that diagnose your search and give you a plan you execute yourself. We take no cut of your salary and charge no big upfront fees \u2014 the tools and guidance are the product."
    },
    {
      q: "How is this different from ChatGPT or a generic resume tool?",
      a: "Generic tools grade your resume against fixed rules. Crafture measures it against live market data \u2014 90+ real US job descriptions \u2014 and the whole thing is shaped by US recruiters with 8+ years of staffing experience and 3,000+ placements across Software Engineering, Data & AI, Product, Cloud/DevOps, and Business Analysts."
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
            Straight answers on ATS checks, LinkedIn visibility, visa support, pricing, and what makes Crafture different.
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
