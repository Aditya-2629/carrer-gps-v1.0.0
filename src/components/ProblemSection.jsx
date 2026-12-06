'use client';

import { useState } from 'react';
import Icon from './Icons';
import { useMascot } from '../context/MascotContext';

const diagnosticStages = [
  {
    label: 'Resume match',
    question: 'Few callbacks',
    text: 'The check compares your resume with the skills employers ask for in your target roles.',
    finding: 'A target posting asks for SQL reporting. The resume lists SQL under Skills but gives no example of using it.',
    action: 'Add a bullet about a report you built, who used it, and what it helped them do.',
  },
  {
    label: 'LinkedIn visibility',
    question: 'Recruiters overlook your profile',
    text: 'The check reviews whether your LinkedIn headline and titles match the roles you want.',
    finding: 'The headline says “Open to work” without naming the role or the kind of work you do.',
    action: 'Lead with the role you’re targeting and include a specialization you can back up with experience.',
  },
  {
    label: 'Interview progress',
    question: 'Interviews stall',
    text: 'The check uses your last 90 days of applications and interviews to find where progress slows.',
    finding: 'Recruiter screens lead to technical interviews, but technical interviews tend to be the last round.',
    action: 'Review the questions that tripped you up and practice a timed interview focused on those topics.',
  },
];

export default function ProblemSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const mascot = useMascot();
  const active = diagnosticStages[activeIndex];
  function selectIssue(index) {
    setActiveIndex(index);
    const stage = diagnosticStages[index];
    mascot?.explain({ section: 'problem', label: stage.label, text: stage.text, pose: 'compass' });
  }

  return (
    <section id="problem" className="diagnostic-section" aria-labelledby="diagnosis-title">
      <div className="wrap section diagnostic-layout">
        <div>
          <div className="eyebrow">
            <span className="rule" />
            90-DAY SEARCH DIAGNOSIS
          </div>
          <h2 id="diagnosis-title">
            Where does your search <em>slow down?</em>
          </h2>
          <p className="diagnostic-intro">
            Choose the point where you get stuck to see what your career check looks for.
          </p>
          <div className="diagnostic-choices">
            {diagnosticStages.map((stage, index) => (
              <div key={stage.label}>
                <button
                  type="button"
                  aria-expanded={activeIndex === index}
                  aria-controls={'diagnosis-' + index}
                  onClick={() => selectIssue(index)}
                >
                  <span>{stage.question}</span>
                  <span aria-hidden="true">{activeIndex === index ? '−' : '+'}</span>
                </button>
                <p id={'diagnosis-' + index} hidden={activeIndex !== index}>
                  {stage.text}
                </p>
              </div>
            ))}
          </div>
        </div>
        <figure className="diagnostic-report">
          <figcaption className="report-header">
            <Icon name="file" size={17} /> Sample career check
          </figcaption>
          <div className="report-body" aria-live="polite" aria-atomic="true">
            <h3>{active.label}</h3>
            <dl>
              <div>
                <dt>Example finding</dt>
                <dd>{active.finding}</dd>
              </div>
              <div>
                <dt>What to do next</dt>
                <dd>{active.action}</dd>
              </div>
            </dl>
          </div>
        </figure>
      </div>
    </section>
  );
}
