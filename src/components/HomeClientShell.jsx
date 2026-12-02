'use client';

import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import IntroSplash from './IntroSplash';

export default function HomeClientShell({ children }) {
  // 'idle' -> 'splash' (scale 1.10) -> 'revealing' (animating 1.10 -> 1.0) -> 'done' (transform: none)
  const [phase, setPhase] = useState('idle');

  const handleSplashMount = useCallback(() => {
    setPhase('splash');
  }, []);

  const handleRevealStart = useCallback(() => {
    setPhase((prev) => (prev === 'splash' ? 'revealing' : 'done'));
  }, []);

  const isDone = phase === 'idle' || phase === 'done';

  return (
    <>
      <IntroSplash
        onSplashMount={handleSplashMount}
        onRevealStart={handleRevealStart}
      />

      {isDone ? (
        <div className="app-container">{children}</div>
      ) : (
        <motion.div
          className="app-container"
          initial={{ scale: 1.10 }}
          animate={{ scale: phase === 'revealing' ? 1.0 : 1.10 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          onAnimationComplete={() => {
            if (phase === 'revealing') {
              setPhase('done');
            }
          }}
          style={{ willChange: 'transform', transformOrigin: 'center top' }}
        >
          {children}
        </motion.div>
      )}
    </>
  );
}
