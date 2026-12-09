'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './crafture-story.module.css';

export default function StorySequence({ label, interval = 3500, children }) {
  const sequence = useRef(null);
  const [active, setActive] = useState(0);
  const [motion, setMotion] = useState(false);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = sequence.current;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const readPreference = () => setMotion(!preference.matches && !navigator.connection?.saveData);
    readPreference();
    preference.addEventListener('change', readPreference);

    let intersecting = false;
    const refresh = () => setInView(intersecting && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      intersecting = entry.intersectionRatio >= .25;
      refresh();
    }, { threshold: .25 });
    observer.observe(element);
    document.addEventListener('visibilitychange', refresh);

    return () => {
      observer.disconnect();
      preference.removeEventListener('change', readPreference);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);

  const count = children.length;
  useEffect(() => {
    if (!motion || !inView || paused) return;
    const timer = window.setInterval(() => setActive(index => (index + 1) % count), interval);
    return () => window.clearInterval(timer);
  }, [count, inView, interval, motion, paused]);

  return (
    <figure ref={sequence} className={styles.sequence} aria-label={label}>
      <ol className={styles.track} data-story-stage={motion ? active : undefined}>
        {children.map((child, index) => (
          <li key={child.key} data-current={motion && active === index ? 'true' : undefined}>
            {child}
          </li>
        ))}
      </ol>
      {motion && (
        <button type="button" className={styles.playback} onClick={() => setPaused(value => !value)}>
          {paused ? 'Play' : 'Pause'} {label.toLowerCase()}
        </button>
      )}
    </figure>
  );
}
