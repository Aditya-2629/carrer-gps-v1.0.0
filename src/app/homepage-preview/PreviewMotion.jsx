'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './preview.module.css';

const logos = ['Google','Amazon','Meta','Netflix','Microsoft','Airbnb','Spotify','Tesla','Bloomberg','Adobe'];

export function DraftCompanyStrip() {
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return <section className={styles.logoSection} aria-label="Company logo artwork in this draft" ref={sectionRef}>
    <div className={styles.logoHeader}>
      <p className={styles.eyebrow}>COMPANY LOGO STRIP</p>
      <button type="button" className={styles.logoPause} aria-pressed={paused} onClick={() => setPaused(p => !p)}>
        {paused ? 'Play logos' : 'Pause logos'}
      </button>
    </div>
    <div className={styles.marqueeWindow}>
      <div className={styles.marqueeTrack} data-paused={paused || !visible}>
        {[0,1].map(group => <ul className={styles.marqueeGroup} key={group} data-copy={group === 1} aria-hidden={group === 1 || undefined}>
          {logos.map(logo => <li key={logo}><img src={'/assets/images/logos/'+logo.toLowerCase()+'.svg'} alt={group ? '' : logo} width="100" height="31" /></li>)}
        </ul>)}
      </div>
    </div>
  </section>;
}

export function ProductMotion({ children, variant = 'report', controls = false }) {
  const ref = useRef(null);
  const [play, setPlay] = useState(0);
  const [canPlay, setCanPlay] = useState(false);
  useEffect(() => {
    const pref = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => { setCanPlay(!pref.matches); if (pref.matches) setPlay(0); };
    update();
    pref.addEventListener('change', update);
    return () => pref.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    if (!canPlay || !ref.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setPlay(n => Math.max(1, n));
        observer.disconnect();
      }
    }, {threshold:0.32});
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [canPlay]);

  return <div className={styles.motionShell} ref={ref}>
    <div key={play} data-motion={variant} data-play={play > 0}>
      {children}
    </div>
    {controls && canPlay && <button type="button" className={styles.motionReplay} onClick={() => setPlay(n => n + 1)}>Replay preview</button>}
  </div>;
}
