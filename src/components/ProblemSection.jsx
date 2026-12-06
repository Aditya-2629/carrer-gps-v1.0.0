'use client';

import { useState } from 'react';
import DiagnosticFunnelVisual, { diagnosticStages } from './DiagnosticFunnelVisual';
import { useMascot } from '../context/MascotContext';

export default function ProblemSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const mascot = useMascot();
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
        <DiagnosticFunnelVisual activeIndex={activeIndex} onSelect={selectIssue} />
      </div>
    </section>
  );
}
