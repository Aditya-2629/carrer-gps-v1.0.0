'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotionPreference } from './useReducedMotionPreference';

const route = 'M46 151 C78 151 63 102 100 102 S138 137 158 114 S180 69 206 91 S243 128 269 103 S305 76 338 119';

const panels = [
  { name: 'start', label: 'Career GPS score', x: 46, y: 151 },
  { name: 'middle', label: 'Skills gaps', x: 206, y: 91 },
  { name: 'finish', label: '7-day plan', x: 338, y: 119 },
];

function MapPanel({ index }) {
  const panel = panels[index];
  return (
    <div className={'fold-panel fold-' + panel.name}>
      <svg viewBox={`${index * 140} 0 140 215`} className="fold-print" aria-hidden="true">
        <image href="/assets/terrain/fold-contours.svg" width="420" height="215" />
        <path className="fold-trail-case" d={route} />
        <path className="fold-trail" pathLength="1" d={route} />
        <circle cx={panel.x} cy={panel.y} r="6" fill="#fffcea" stroke="#a74c22" strokeWidth="2.5" />
        <text x={index * 140 + 70} y="193" textAnchor="middle">{panel.label}</text>
      </svg>
      {index === 2 && <img className="fold-guide" src="/assets/images/mascot-compass.webp" alt="" width="60" height="64" loading="lazy" />}
    </div>
  );
}

export default function FoldedCareerMap() {
  const figure = useRef(null);
  const [run, setRun] = useState(0);
  const reduced = useReducedMotionPreference();
  useEffect(() => {
    if (reduced || !figure.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setRun(n => n + 1);
        observer.disconnect();
      }
    }, { threshold: 0.55 });
    observer.observe(figure.current);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <figure className="career-fold" ref={figure} aria-label="Your career check mapped from your score through skills gaps to a 7-day action plan">
      <div className="fold-stage" aria-hidden="true">
        <div key={run} className="fold-sheet" data-play={run > 0 && !reduced}>
          <MapPanel index={0} />
          <MapPanel index={1} />
          <MapPanel index={2} />
        </div>
      </div>
      <figcaption>
        <span>Your career check</span>
        <button className="fold-replay" type="button" onClick={() => setRun(n => n + 1)}>
          <svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M4 8a6.5 6.5 0 1 1 .4 5M4 3.5V8h4.5"/></svg>
          Replay unfold
        </button>
      </figcaption>
    </figure>
  );
}
