'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import IntroSplash from './IntroSplash';

export default function IntroShell({ children, showSkip = true }) {
  const [phase, setPhase] = useState('idle');
  const returnFocus = useRef(null);

  const handleMount = useCallback(() => {
    returnFocus.current = document.activeElement;
    setPhase('splash');
  }, []);

  const handleReveal = useCallback(() => setPhase('revealing'), []);
  const handleComplete = useCallback(() => setPhase('done'), []);

  useEffect(() => {
    if (phase !== 'done') return;
    const previous = returnFocus.current;
    if (previous) {
      const target = previous !== document.body && previous.isConnected
        ? previous
        : document.getElementById('homepage-main');
      target?.focus({ preventScroll: true });
      returnFocus.current = null;
    }
    window.dispatchEvent(new Event('crafture:intro-end'));
  }, [phase]);

  const introActive = phase === 'splash' || phase === 'revealing';

  return (
    <>
      {introActive && <span data-crafture-intro hidden />}
      <IntroSplash showSkip={showSkip} onSplashMount={handleMount} onRevealStart={handleReveal} onComplete={handleComplete} />
      <motion.div
        data-crafture-home-content
        inert={introActive}
        initial={false}
        animate={{ scale: phase === 'splash' ? 1.03 : 1 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: 'center top' }}
      >
        {children}
      </motion.div>
    </>
  );
}
