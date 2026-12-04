'use client';

import { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import IntroSplash from './IntroSplash';
import { useMascot } from '../context/MascotContext';

export default function HomeClientShell({ children }) {
  // Always keep the exact same motion.div element mounted so children (and Three.js canvases)
  // never unmount/remount after the intro finishes.
  const [phase, setPhase] = useState('idle');
  const mascot = useMascot();

  const handleSplashMount = useCallback(() => {
    setPhase('splash');
  }, []);

  const handleRevealStart = useCallback(() => {
    setPhase('revealing');
    mascot?.markIntroRevealed();
  }, [mascot]);

  const handleComplete = useCallback(() => {
    setPhase('done');
    mascot?.markIntroRevealed();
  }, [mascot]);

  const isScaledOut = phase === 'splash';

  return (
    <>
      <IntroSplash
        replaySignal={mascot?.introReplaySignal || 0}
        onSplashMount={handleSplashMount}
        onRevealStart={handleRevealStart}
        onComplete={handleComplete}
      />

      <motion.div
        className="app-container"
        initial={false}
        animate={{
          scale: isScaledOut ? 1.03 : 1,
        }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: 'center top' }}
      >
        {children}
      </motion.div>
    </>
  );
}
