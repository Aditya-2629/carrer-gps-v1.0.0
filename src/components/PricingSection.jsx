'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { appUrl } from './navigation';
import Icon from './Icons';
import { useMascot } from '../context/MascotContext';

const starterCore = [
  'Full Career Health Report',
  'Your Career GPS Score',
  'See where you are stuck right now',
  'Top blockers stopping your callbacks',
];

const starterExtended = [
  'Exact fixes for your resume and LinkedIn',
  'Step-by-step instructions to fix each issue',
  'Simple tips matched to your job field',
  'Your 7-Day & 30/60/90 Action Plan',
  'Free 1-on-1 Career Coach call',
];

const eliteCore = [
  'Everything in Career GPS AI',
  'Up to 100 targeted applications per day',
  'Dedicated US Career Coach',
  'Full resume rewrite by a senior writer',
];

const eliteExtended = [
  'LinkedIn profile makeover for recruiter searches',
  'Weekly 1-on-1 live interview practice (STAR Method)',
  'Offer & salary negotiation help with scripts',
  'Direct WhatsApp & Slack access to your coach',
  'Weekly live Q&A and hot job leads',
];

const aiCore = [
  'Everything in the Free Plan',
  'Full suite of 8 smart job search helpers',
  'Up to 50 applications / day on US job boards',
  'Short outreach messages to hiring managers',
];

const aiExtended = [
  'Live tracker for applications & recruiter replies',
  'Resume & LinkedIn updates for each target role',
  'Polite automatic follow-up messages',
  'Real-time US pay range & job market data',
  'Weekly live Q&A with career coaches',
];

const plans = [
  {
    name: 'Starter',
    core: starterCore,
    extra: starterExtended,
    info: 'A recruiter-built check of your resume and LinkedIn.',
    href: appUrl,
    action: 'Start free check',
  },
  {
    name: 'Career GPS AI',
    featured: true,
    monthly: 150,
    quarterly: 135,
    core: aiCore,
    extra: aiExtended,
    info: 'Job matching, application tools, and tailored outreach.',
    href: 'https://superprofile.bio/vp/6a46b68049a6e500138a886a',
    action: 'Start AI plan',
  },
  {
    name: 'Elite · AI + Coach',
    monthly: 300,
    quarterly: 270,
    core: eliteCore,
    extra: eliteExtended,
    info: 'The complete AI toolkit with a dedicated US career coach.',
    href: 'https://superprofile.bio/vp/6a46baf515e3cc0013660b1e',
    action: 'Get AI and coaching',
  },
];

function Features({ items }) {
  return (
    <ul className="included">
      {items.map((item) => (
        <li key={item}>
          <Icon name="check" size={15} />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function PricingSection() {
  const [cycle, setCycle] = useState('monthly');
  const [openExtra, setOpenExtra] = useState({});
  const mascot = useMascot();

  function changeCycle(next) {
    setCycle(next);
    mascot?.explain({
      label: next === 'quarterly' ? 'Quarterly · 10% Off' : 'Monthly',
      text:
        next === 'quarterly'
          ? 'Quarterly saves 10%: Career GPS AI is $405 every 3 months ($135/mo) and Elite is $810 every 3 months ($270/mo).'
          : 'Monthly lets you cancel anytime with zero hidden fees or salary cut. Starter is always free.',
      pose: 'growth',
    });
  }

  return (
    <section id="pricing" className="tinted">
      <div className="wrap section">
        <div className="section-head">
          <div>
            <h2>
              Choose your <em>level of support.</em>
            </h2>
            <p>No hidden fees or cut of your salary. Cancel anytime.</p>
          </div>
          <div className="segmented" aria-label="Billing frequency" role="group">
            {['monthly', 'quarterly'].map((c) => {
              const active = cycle === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => changeCycle(c)}
                  aria-pressed={active}
                >
                  {active && (
                    <motion.span
                      layoutId="billing-pill-bg"
                      className="segmented-pill-bg"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="segmented-label">
                    {c === 'monthly' ? 'Monthly' : 'Quarterly · save 10%'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="plans">
          {plans.map((plan, idx) => {
            const expanded = Boolean(openExtra[plan.name]);
            return (
              <motion.article
                className={`plan ${plan.featured ? 'is-featured' : ''}`}
                key={plan.name}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -3 }}
              >
                <div className="plan-title-row">
                  <h3>{plan.name}</h3>
                  {plan.featured && <span className="plan-tag">Popular</span>}
                </div>
                <p>{plan.info}</p>
                <div className="price" aria-live="polite">
                  <AnimatePresence initial={false} mode="wait">
                    <motion.strong
                      key={plan.monthly ? `${plan.name}-${cycle}` : 'free'}
                      className="tabular-nums"
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                    >
                      {plan.monthly ? '$' + plan[cycle] : 'Free'}
                    </motion.strong>
                  </AnimatePresence>
                  {plan.monthly && <small>/ month</small>}
                </div>
                <div className="billing-note tabular-nums">
                  {plan.monthly
                    ? cycle === 'monthly'
                      ? 'Billed monthly'
                      : `$${plan.quarterly * 3} billed every 3 months`
                    : 'No credit card needed'}
                </div>
                <a
                  className={'button ' + (plan.monthly ? 'outline' : 'primary')}
                  href={plan.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {plan.action}
                </a>
                <Features items={plan.core} />
                <div className="plan-extra-wrap">
                  <button
                    type="button"
                    className="plan-extra-trigger"
                    aria-expanded={expanded}
                    onClick={() => setOpenExtra((prev) => ({ ...prev, [plan.name]: !prev[plan.name] }))}
                  >
                    <span>All plan features</span>
                    <span className="faq-sign" aria-hidden="true">
                      {expanded ? '−' : '+'}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {expanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        style={{ overflow: 'hidden' }}
                      >
                        <Features items={plan.extra} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
