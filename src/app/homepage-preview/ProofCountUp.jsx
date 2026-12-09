'use client';

import { useEffect, useRef } from 'react';
import s from './punch.module.css';

const stats = [
  [8, 'years in U.S. recruiting and staffing'],
  [3000, 'candidates placed across domains'],
  [90, 'live U.S. job descriptions analyzed by Career GPS'],
];
const number = new Intl.NumberFormat('en-US');
const display = (value) => number.format(value) + '+';
const duration = 1250;

export default function ProofCountUp() {
  const strip = useRef(null);
  const values = useRef([]);

  useEffect(() => {
    if (!strip.current || !window.IntersectionObserver || !window.matchMedia) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const page = strip.current.closest('[data-crafture-home-content]');
    let visible = false;
    let finished = false;
    let raf = null;
    let previous = null;
    let elapsed = 0;
    const canAnimate = () => visible && !document.hidden && !page?.hasAttribute('inert');
    function render(progress) {
      stats.forEach(([target], index) => {
        const node = values.current[index];
        const value = display(Math.floor(target * progress));
        if (node && node.textContent !== value) node.textContent = value;
      });
    }
    function pause() {
      if (raf !== null) cancelAnimationFrame(raf);
      raf = null;
      previous = null;
    }
    function frame(now) {
      raf = null;
      if (!canAnimate() || motion.matches) {
        previous = null;
        return;
      }
      if (previous !== null) elapsed += Math.min(now - previous, 64);
      previous = now;
      const progress = Math.min(elapsed / duration, 1);
      render(1 - (1 - progress) ** 2);
      if (progress < 1) raf = requestAnimationFrame(frame);
      else {
        finished = true;
        observer.disconnect();
      }
    }
    function sync() {
      if (motion.matches) {
        pause();
        render(1);
        finished = true;
        observer.disconnect();
      } else if (!finished && canAnimate()) {
        if (raf === null) raf = requestAnimationFrame(frame);
      } else {
        pause();
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.5;
      sync();
    }, { threshold: [0, 0.5] });
    observer.observe(strip.current);
    sync();
    window.addEventListener('crafture:intro-end', sync);
    document.addEventListener('visibilitychange', sync);
    motion.addEventListener('change', sync);
    return () => {
      pause();
      observer.disconnect();
      window.removeEventListener('crafture:intro-end', sync);
      document.removeEventListener('visibilitychange', sync);
      motion.removeEventListener('change', sync);
    };
  }, []);

  return <div className={s.proof} aria-label="Crafture experience" role="group" ref={strip} data-proof-count-up>
    {stats.map(([value, label], index) => (
      <div key={value}>
        <strong className={s.proofNumber}>
          <span className={s.proofReadable}>{display(value)}</span>
          <span className={s.proofReserve} aria-hidden="true">{display(value)}</span>
          <span aria-hidden="true" data-proof-visual ref={(node) => { values.current[index] = node; }}>{display(value)}</span>
        </strong>
        <span>{label}</span>
      </div>
    ))}
  </div>;
}
