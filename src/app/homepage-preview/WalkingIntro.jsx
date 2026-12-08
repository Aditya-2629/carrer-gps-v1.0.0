'use client';

import { useEffect, useState } from 'react';
import styles from './preview.module.css';

const introVideo = '/assets/crafture-mascot-transparent.webm';

export default function WalkingIntro() {
  const [playing, setPlaying] = useState(false);
  const stop = () => setPlaying(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches || navigator.connection?.saveData) return;
    setPlaying(true);
    const onPreferenceChange = (event) => { if (event.matches) setPlaying(false); };
    media.addEventListener('change', onPreferenceChange);
    const timer = window.setTimeout(() => setPlaying(false), 3900);
    return () => {
      window.clearTimeout(timer);
      media.removeEventListener('change', onPreferenceChange);
    };
  }, []);

  if (!playing) return null;
  return <div className={styles.intro}>
    <img className={styles.introWordmark} src="/assets/images/crafture-text-logo-display.webp" alt="" width="960" height="246" />
      <video src={introVideo} muted autoPlay playsInline preload="metadata" aria-hidden="true"
        onEnded={stop} onError={stop} />

  </div>;
}
