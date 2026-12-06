'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from './Icons';
import { useMascot } from '../context/MascotContext';

const rows = [
  [
    'Resume tailoring',
    'Rewrite your resume by hand for each job.',
    'Match the wording of your resume to each target role.',
  ],
  [
    'Applications',
    'Scroll job boards and fill in the same details.',
    'Apply consistently to US roles that fit your profile.',
  ],
  [
    'Recruiter outreach',
    'Pause introductions during interview prep.',
    'Keep targeted outreach moving while you prepare.',
  ],
  [
    'Follow-ups',
    'Search your inbox for unanswered messages.',
    'Track replies and schedule your next follow-up.',
  ],
];

export default function ComparisonSlider() {
  const [position, setPosition] = useState(1);
  const mascot = useMascot();

  function updateMode(next) {
    setPosition(next);
    mascot?.explain({
      label: next ? 'With Career GPS' : 'Searching Alone',
      text: next
        ? 'Tailoring, applications, outreach, and follow-ups run together instead of stalling during interview prep.'
        : 'Manual rewriting and inbox hunting eat hours each week—slide right to see how Career GPS streamlines every step.',
      pose: next ? 'growth' : 'compass',
    });
  }

  return (
    <section id="beforeafter" className="section wrap split">
      <div>
        <h2>
          A closer look at <em>your workflow.</em>
        </h2>
        <p>Slide between the two approaches to compare a typical week of job searching.</p>
      </div>
      <div className="comparison">
        <div className="compare-controls">
          <button type="button" aria-pressed={!position} onClick={() => updateMode(0)}>
            Searching alone
          </button>
          <input
            aria-label="Compare searching alone and using Career GPS"
            type="range"
            min="0"
            max="1"
            step="1"
            value={position}
            aria-valuetext={position ? 'With Career GPS' : 'Searching alone'}
            onChange={(e) => updateMode(Number(e.target.value))}
          />
          <button type="button" aria-pressed={Boolean(position)} onClick={() => updateMode(1)}>
            With Career GPS
          </button>
        </div>

        <dl className="compare-rows" aria-live="polite">
          {rows.map(([title, before, after], idx) => (
            <div key={title} className={position ? 'is-after' : 'is-before'}>
              <dt>
                <motion.span
                  key={`${title}-${position}`}
                  initial={{ scale: 0.75, opacity: 0.6 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.2 }}
                  className="compare-icon-wrap"
                >
                  <Icon name={position ? 'check' : 'time'} size={18} />
                </motion.span>
                {title}
              </dt>
              <AnimatePresence initial={false} mode="wait">
                <motion.dd
                  key={`${title}-${position}`}
                  initial={{ opacity: 0, x: position ? 8 : -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, delay: idx * 0.03 }}
                >
                  {position ? after : before}
                </motion.dd>
              </AnimatePresence>
            </div>
          ))}
        </dl>

        <div className="compare-momentum" aria-hidden="true">
          <span>{position ? 'Consistent weekly momentum' : 'Manual start-stop cycle'}</span>
          <div className="meter-bar">
            <motion.div
              className="meter-fill"
              animate={{ width: position ? '92%' : '32%' }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
