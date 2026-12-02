'use client';

import React, { useState } from 'react';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://carrer-gps-asess.onrender.com';

export default function PricingSection() {
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [expandedPlans, setExpandedPlans] = useState({
    starter: false,
    elite: false,
    ai: false,
  });

  const toggleExpand = (planKey) => {
    setExpandedPlans(prev => ({
      ...prev,
      [planKey]: !prev[planKey]
    }));
  };

  const pricingData = {
    monthly: {
      elitePrice: '300',
      eliteSub: null,
      aiPrice: '150',
      aiSub: null,
    },
    quarterly: {
      elitePrice: '270',
      eliteSub: 'Billed every 3 months ($810) — save $90',
      aiPrice: '135',
      aiSub: 'Billed every 3 months ($405) — save $45',
    },
  };

  const currentPricing = pricingData[billingCycle];

  const starterCore = [
    'Full Career Health Report',
    'Your Career GPS Score',
    'See where you are stuck right now',
    'Top blockers stopping your callbacks'
  ];

  const starterExtended = [
    'Exact fixes for your resume and LinkedIn',
    'Step-by-step instructions to fix each issue',
    'Simple tips matched to your job field',
    'Your 7-Day & 30/60/90 Action Plan',
    'Free 1-on-1 Career Coach call'
  ];

  const eliteCore = [
    'Everything in Career GPS AI',
    'Up to 100 targeted applications per day',
    'Dedicated US Career Coach',
    'Full resume rewrite by a senior writer'
  ];

  const eliteExtended = [
    'LinkedIn profile makeover for recruiter searches',
    'Weekly 1-on-1 live interview practice (STAR Method)',
    'Offer & salary negotiation help with scripts',
    'Direct WhatsApp & Slack access to your coach',
    'Weekly live Q&A and hot job leads'
  ];

  const aiCore = [
    'Everything in the Free Plan',
    'Full suite of 8 smart job search helpers',
    'Up to 50 applications / day on US job boards',
    'Short outreach messages to hiring managers'
  ];

  const aiExtended = [
    'Live tracker for applications & recruiter replies',
    'Resume & LinkedIn updates for each target role',
    'Polite automatic follow-up messages',
    'Real-time US pay range & job market data',
    'Weekly live Q&A with career coaches'
  ];

  return (
    <section className="section pricing-section" id="pricing" aria-labelledby="pricing-heading">
      <div className="container">

        <div className="section-intro text-center">
          <div className="badge badge-emerald">Pricing</div>
          <h2 className="section-heading" id="pricing-heading">
            Simple, honest <span className="gradient-text">pricing.</span>
          </h2>
          <p className="section-subtext">No hidden fees. No cut of your salary. Cancel anytime.</p>
        </div>

        <div className="billing-toggle-wrap">
          <div className="toggle-pill-container" role="radiogroup" aria-label="Billing frequency">
            <button
              className={`toggle-option ${billingCycle === 'monthly' ? 'active' : ''}`}
              id="billingMonthlyBtn"
              role="radio"
              aria-checked={billingCycle === 'monthly'}
              onClick={() => setBillingCycle('monthly')}
            >
              Monthly
            </button>
            <button
              className={`toggle-option ${billingCycle === 'quarterly' ? 'active' : ''}`}
              id="billingQuarterlyBtn"
              role="radio"
              aria-checked={billingCycle === 'quarterly'}
              onClick={() => setBillingCycle('quarterly')}
            >
              3 Months <span className="badge-save">Save 10%</span>
            </button>
          </div>
        </div>

        <div className="pricing-cards-grid">

          {/* Plan 1: Starter (Free) */}
          <div className="pricing-card glass-panel">
            <div className="card-plan-header">
              <span className="plan-label">Starter</span>
              <div className="price-row">
                <span className="price-val">Free</span>
              </div>
              <p className="plan-desc">Check your resume and LinkedIn against 90+ real US job descriptions — no credit card needed.</p>
            </div>

            <div className="plan-divider"></div>

            <ul className="plan-features-list">
              {starterCore.map((feature, i) => (
                <li key={i}>
                  <span className="check-emerald">✓</span> {feature}
                </li>
              ))}
            </ul>

            <div className={`pricing-features-accordion ${expandedPlans.starter ? 'is-open' : ''}`}>
              <ul className="plan-features-list accordion-list">
                {starterExtended.map((feature, i) => (
                  <li key={i}>
                    <span className="check-emerald">✓</span> {feature}
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              className={`pricing-dropdown-toggle ${expandedPlans.starter ? 'active' : ''}`}
              onClick={() => toggleExpand('starter')}
              aria-expanded={expandedPlans.starter}
            >
              <span>{expandedPlans.starter ? 'See less features' : 'See all features'}</span>
              <svg
                className={`chevron-icon ${expandedPlans.starter ? 'rotated' : ''}`}
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>

            <div className="plan-action">
              <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-block">
                Start Free Check
              </a>
            </div>
          </div>

          {/* Plan 2: Elite · AI + Human (Most Popular) */}
          <div className="pricing-card pricing-card-featured glass-panel">
            <div className="featured-badge">Most Popular</div>

            <div className="card-plan-header">
              <span className="plan-label text-emerald">Elite · AI + Human Coach</span>
              <div className="price-row">
                <span className="price-currency">$</span>
                <span className="price-val" id="priceValElite">{currentPricing.elitePrice}</span>
                <span className="price-period">/month</span>
              </div>
              {currentPricing.eliteSub && (
                <div className="billing-sub-note text-emerald" id="billingSubElite">
                  {currentPricing.eliteSub}
                </div>
              )}
              <p className="plan-desc">Best results. Every smart tool plus a dedicated US career coach guiding you all the way to a job offer.</p>
            </div>

            <div className="plan-divider"></div>

            <ul className="plan-features-list">
              {eliteCore.map((feature, i) => (
                <li key={i}>
                  <span className="check-emerald">✓</span> {feature}
                </li>
              ))}
            </ul>

            <div className={`pricing-features-accordion ${expandedPlans.elite ? 'is-open' : ''}`}>
              <ul className="plan-features-list accordion-list">
                {eliteExtended.map((feature, i) => (
                  <li key={i}>
                    <span className="check-emerald">✓</span> {feature}
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              className={`pricing-dropdown-toggle ${expandedPlans.elite ? 'active' : ''}`}
              onClick={() => toggleExpand('elite')}
              aria-expanded={expandedPlans.elite}
            >
              <span>{expandedPlans.elite ? 'See less features' : 'See all features'}</span>
              <svg
                className={`chevron-icon ${expandedPlans.elite ? 'rotated' : ''}`}
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>

            <div className="plan-action">
              <a href="https://superprofile.bio/vp/6a46baf515e3cc0013660b1e" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-block btn-shimmer">
                Get Human + AI
              </a>
            </div>
          </div>

          {/* Plan 3: Career GPS AI */}
          <div className="pricing-card glass-panel">
            <div className="coming-soon-badge">Coming Soon</div>

            <div className="card-plan-header">
              <span className="plan-label text-emerald">Career GPS AI</span>
              <div className="price-row">
                <span className="price-currency">$</span>
                <span className="price-val" id="priceValAi">{currentPricing.aiPrice}</span>
                <span className="price-period">/month</span>
              </div>
              {currentPricing.aiSub && (
                <div className="billing-sub-note" id="billingSubAi">
                  {currentPricing.aiSub}
                </div>
              )}
              <p className="plan-desc">24/7 job search help. Our tools find matching jobs, tailor your resume, and send follow-ups while you prepare for interviews.</p>
            </div>

            <div className="plan-divider"></div>

            <ul className="plan-features-list">
              {aiCore.map((feature, i) => (
                <li key={i}>
                  <span className="check-emerald">✓</span> {feature}
                </li>
              ))}
            </ul>

            <div className={`pricing-features-accordion ${expandedPlans.ai ? 'is-open' : ''}`}>
              <ul className="plan-features-list accordion-list">
                {aiExtended.map((feature, i) => (
                  <li key={i}>
                    <span className="check-emerald">✓</span> {feature}
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              className={`pricing-dropdown-toggle ${expandedPlans.ai ? 'active' : ''}`}
              onClick={() => toggleExpand('ai')}
              aria-expanded={expandedPlans.ai}
            >
              <span>{expandedPlans.ai ? 'See less features' : 'See all features'}</span>
              <svg
                className={`chevron-icon ${expandedPlans.ai ? 'rotated' : ''}`}
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>

            <div className="plan-action">
              <a href="https://superprofile.bio/vp/6a46b68049a6e500138a886a" target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-block">
                Start AI Plan
              </a>
            </div>
          </div>

        </div>

        <p className="pricing-micro-note text-center">
          No long contracts · Month-to-month · Cancel from your dashboard anytime
        </p>

      </div>
    </section>
  );
}
