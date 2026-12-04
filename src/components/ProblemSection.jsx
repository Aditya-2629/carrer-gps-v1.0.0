'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Diagnosis3D from './Diagnosis3D';
import { useMascot } from '../context/MascotContext';

const issues = [
  {
    title: 'Few callbacks',
    body: 'Compare your resume with the skills listed in real job posts. Move relevant experience out of the skills list and into your work history.',
    tip: 'ATS parsers weight skills inside bullet achievements much higher than a standalone skills tag block.',
  },
  {
    title: 'Recruiters overlook your profile',
    body: 'Replace vague resume bullets with specific outcomes and choose LinkedIn job titles that reflect your experience.',
    tip: 'US recruiters spend seconds scanning headlines and top bullets—clarity beats buzzwords every time.',
  },
  {
    title: 'Interviews stall',
    body: 'Look at applications, screens, technical rounds, and final interviews over the last 90 days to find the stage that needs attention.',
    tip: 'Tracking conversion rates per round stops you from rewriting your resume when the real gap is interview prep.',
  },
];

export default function ProblemSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const mascot = useMascot();

  function selectIssue(idx) {
    setActiveIndex(idx);
    const issue = issues[idx];
    mascot?.explain({
      label: issue.title,
      text: issue.tip,
      pose: 'compass',
    });
  }

  return (
    <section id="problem" className="section wrap split">
      <div className="problem-left">
        <h2>
          Where is your search <em>getting stuck?</em>
        </h2>
        <p>Select a stage below or click the 3D funnel stack to inspect the blocker.</p>
        <div className="diagnosis-3d-frame">
          <Diagnosis3D activeIndex={activeIndex} onSelect={selectIssue} />
          <div className="diagnosis-3d-caption" aria-live="polite">
            <strong>{issues[activeIndex].title}</strong>
          </div>
        </div>
      </div>

      <dl className="diagnosis">
        {issues.map((issue, idx) => {
          const active = activeIndex === idx;
          return (
            <motion.div
              key={issue.title}
              className={`diagnosis-item ${active ? 'is-active' : ''}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.38, delay: idx * 0.08 }}
            >
              <dt>
                <button
                  type="button"
                  className="diagnosis-trigger"
                  aria-pressed={active}
                  onClick={() => selectIssue(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                >
                  <span>{issue.title}</span>
                </button>
              </dt>
              <dd>{issue.body}</dd>
            </motion.div>
          );
        })}
      </dl>
    </section>
  );
}
