'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Icon from './Icons';
import { useMascot } from '../context/MascotContext';

const steps = [
  {
    icon: 'file',
    title: 'Share your profile',
    copy: 'Upload your resume and add your LinkedIn profile so the check can look at both together.',
    tip: 'Uploading resume and LinkedIn together reveals mismatched job titles and buried skills immediately.',
  },
  {
    icon: 'target',
    title: 'See where you stand',
    copy: 'Compare your experience with 90+ US job descriptions in your field. See missing skills and weak resume bullets.',
    tip: 'Instead of generic tips, we benchmark every bullet against 90+ live US job posts in your target role.',
  },
  {
    icon: 'route',
    title: 'Get your action plan',
    copy: 'Start with the fixes for this week, then follow your personal 30-, 60-, and 90-day roadmap.',
    tip: 'Leave with exact fixes for this week plus a full 30/60/90 roadmap to convert applications into interviews.',
  },
];

export default function ProcessTimeline() {
  const mascot = useMascot();
  const reduceMotion = useReducedMotion();

  function explainStep(step, index) {
    mascot?.explain({ section: 'howitworks', label: step.title, text: step.tip, pose: index === 2 ? 'growth' : 'compass' });
    mascot?.setExpanded(true);
  }

  return (
    <section className="section wrap" id="howitworks">
      <div className="section-head">
        <h2>
          From profile to <em>plan.</em>
        </h2>
        <p>Three steps to understand where your search stands and what to do next.</p>
      </div>

      <div className="steps-stage">
        <svg className="steps-route-svg" viewBox="0 0 900 22" fill="none" aria-hidden="true">
          <line x1="20" y1="11" x2="880" y2="11" stroke="var(--line)" strokeWidth="2" strokeDasharray="5 5" />
          <motion.line
            x1="20"
            y1="11"
            x2="880"
            y2="11"
            stroke="var(--green)"
            strokeWidth="2.5"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.circle
            cy="11"
            r="4.5"
            fill="#ff671b"
            cx="20"
            whileInView={{ cx: reduceMotion ? 880 : [20, 880] }}
            viewport={{ once: true }}
            transition={{ duration: reduceMotion ? 0 : 1.1, ease: 'easeInOut' }}
          />
        </svg>

        <ol className="steps">
          {steps.map((step, i) => (
            <motion.li
              key={step.title}
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={reduceMotion ? undefined : { y: -2 }}
            >
              <div className="step-top">
                <span className="step-icon">
                  <Icon name={step.icon} size={26} />
                </span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
              <button type="button" className="step-guide-action"
                aria-label={`Ask the guide about ${step.title.toLowerCase()}`}
                onClick={() => explainStep(step, i)}>
                Ask the guide <Icon name="chevron" size={14} />
              </button>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
