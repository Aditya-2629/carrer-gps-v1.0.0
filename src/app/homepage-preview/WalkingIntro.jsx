'use client';

import { useEffect, useState } from 'react';
import styles from './preview.module.css';

const sessionKey = 'crafture-homepage-intro-seen-v1';
const introVideo = '/assets/crafture-mascot-transparent.webm';

export default function WalkingIntro() {
  const [playing, setPlaying] = useState(false);
  const stop = () => setPlaying(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches || navigator.connection?.saveData) return;
    try {
      if (sessionStorage.getItem(sessionKey)) return;
      sessionStorage.setItem(sessionKey, '1');
    } catch {
      return;
    }
    setPlaying(true);
    const onPreferenceChange = (event) => { if (event.matches) setPlaying(false); };
    media.addEventListener('change', onPreferenceChange);
    const timer = window.setTimeout(() => setPlaying(false), 4500);
    return () => {
      window.clearTimeout(timer);
      media.removeEventListener('change', onPreferenceChange);
    };
  }, []);

  if (!playing) return null;
  return <div className={styles.intro}>
    <span className={styles.introWordmark} aria-hidden="true">Crafture.me</span>
      <video src={introVideo} muted autoPlay playsInline preload="metadata" aria-hidden="true"
        onEnded={stop} onError={stop} />
      <button type="button" onClick={stop}>Skip intro</button>
  </div>;
}
