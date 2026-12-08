'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import './intro-splash.css';

const GROWTH_BARS = [
  { x: 0, h: 24, delay: 0.12 },
  { x: 16, h: 38, delay: 0.2 },
  { x: 32, h: 54, delay: 0.28 },
  { x: 48, h: 72, delay: 0.36 },
];

export default function IntroSplash({ replaySignal = 0, onSplashMount, onRevealStart, onComplete }) {
  const [visible, setVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const exitedRef = useRef(false);
  const skipRef = useRef(null);
  const exitTimerRef = useRef(null);
  const callbacksRef = useRef({ onSplashMount, onRevealStart, onComplete });

  useEffect(() => {
    callbacksRef.current = { onSplashMount, onRevealStart, onComplete };
  }, [onSplashMount, onRevealStart, onComplete]);

  const triggerExit = useCallback(() => {
    if (exitedRef.current) return;
    exitedRef.current = true;
    try {
      sessionStorage.setItem('crafture-intro-seen', '1');
    } catch {
      // Replay remains available if browser storage is restricted.
    }
    if (exitTimerRef.current) {
      clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
    setIsExiting(true);
    callbacksRef.current.onRevealStart?.();
    exitTimerRef.current = setTimeout(() => {
      exitTimerRef.current = null;
      setVisible(false);
      callbacksRef.current.onComplete?.();
    }, 620);
  }, []);

  const startPlayTimer = useCallback(() => {
    if (exitTimerRef.current || exitedRef.current) return;
    exitTimerRef.current = setTimeout(() => {
      triggerExit();
    }, 3100);
  }, [triggerExit]);

  useEffect(() => {
    try {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
      let seen = false;
      try {
        seen = sessionStorage.getItem('crafture-intro-seen') === '1';
      } catch {
        // A first visit can still play the animation.
      }
      if (reducedMotion || (!replaySignal && (seen || window.location.hash))) {
        callbacksRef.current.onRevealStart?.();
        callbacksRef.current.onComplete?.();
        return;
      }

      exitedRef.current = false;
      setIsExiting(false);
      setVisible(true);
      callbacksRef.current.onSplashMount?.();

      const fallbackTimer = setTimeout(() => {
        triggerExit();
      }, 4500);

      const onKey = (e) => {
        if (exitedRef.current) return;
        if (e.key === 'Tab') {
          e.preventDefault();
          skipRef.current?.focus();
        } else if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          triggerExit();
        }
      };
      const onWheel = () => triggerExit();
      window.addEventListener('keydown', onKey);
      window.addEventListener('wheel', onWheel, { once: true, passive: true });

      return () => {
        clearTimeout(fallbackTimer);
        if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
        exitTimerRef.current = null;
        window.removeEventListener('keydown', onKey);
        window.removeEventListener('wheel', onWheel);
      };
    } catch {
      callbacksRef.current.onRevealStart?.();
      callbacksRef.current.onComplete?.();
    }
  }, [replaySignal, triggerExit]);

  useEffect(() => {
    if (visible) skipRef.current?.focus({ preventScroll: true });
  }, [visible, replaySignal]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={`crafture-intro-${replaySignal}`}
          className="intro-splash"
          initial={{ opacity: 1 }}
          animate={{ opacity: isExiting ? 0 : 1 }}
          exit={{ opacity: 0, transition: { duration: 0 } }}
          transition={{ duration: 0.54, ease: [0.16, 1, 0.3, 1] }}
          onClick={triggerExit}
          aria-label="Crafture Career GPS opening animation"
          role="dialog"
          aria-modal="true"
        >
          {/* Ambient spotlight & 3D perspective topographic floor */}
          <motion.div
            className="intro-aura"
            aria-hidden="true"
            animate={{ scale: [0.95, 1.06, 1], opacity: [0.6, 1, 0.85] }}
            transition={{ duration: 2.2, ease: 'easeOut' }}
          />
          <div className="intro-horizon-grid" aria-hidden="true" />

          {/* Architectural survey frame corner crosshairs */}
          <div className="intro-stage-frame" aria-hidden="true">
            <span className="intro-cross tl">+</span>
            <span className="intro-cross tr">+</span>
            <span className="intro-cross bl">+</span>
            <span className="intro-cross br">+</span>
          </div>

          {/* Centerpiece Choreography Stage */}
          <div className="intro-center-stage">
            {/* Animated rising green growth bars & arrow echoing the Crafture emblem */}
            <motion.svg
              className="intro-bars-svg"
              viewBox="0 0 84 96"
              fill="none"
              aria-hidden="true"
              initial={{ opacity: 0, x: -12 }}
              animate={isExiting ? { opacity: 0, scale: 1.5, x: -24 } : { opacity: 0.9, x: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <defs>
                <linearGradient id="introBarGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#58b947" />
                  <stop offset="100%" stopColor="#174c38" />
                </linearGradient>
              </defs>
              {GROWTH_BARS.map((bar) => (
                <motion.rect
                  key={bar.x}
                  x={bar.x}
                  width="11"
                  rx="2.5"
                  fill="url(#introBarGrad)"
                  initial={{ y: 92, height: 0 }}
                  animate={{ y: 92 - bar.h, height: bar.h }}
                  transition={{ duration: 0.5, delay: bar.delay, ease: [0.16, 1, 0.3, 1] }}
                />
              ))}
              <motion.path
                d="M 2 62 Q 30 46 66 10"
                stroke="#58b947"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              />
            </motion.svg>

            {/* Crafture Wordmark with crisp reveal */}
            <motion.div
              className="intro-wordmark-layer"
              initial={{ opacity: 0, scale: 0.9, y: 10, filter: 'blur(4px)' }}
              animate={
                isExiting
                  ? { opacity: 0, scale: 1.85, y: -14, filter: 'blur(2px)' }
                  : { opacity: 0.96, scale: 1, y: 0, filter: 'blur(0px)' }
              }
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            >
              <img
                src="/assets/images/crafture-text-logo-display.webp"
                alt="Crafture — Your journey to excellence starts here"
                className="intro-wordmark-img"
              />
            </motion.div>

            {/* Curved Crafture Baseline Arc + Glowing Waypoint Nodes */}
            <svg
              className="intro-baseline-svg"
              viewBox="0 0 1200 120"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="introArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#174c38" stopOpacity="0.15" />
                  <stop offset="38%" stopColor="#306b4e" stopOpacity="0.95" />
                  <stop offset="72%" stopColor="#58b947" stopOpacity="1" />
                  <stop offset="100%" stopColor="#ff671b" stopOpacity="0.95" />
                </linearGradient>
              </defs>
              <motion.path
                d="M 40 86 Q 420 42 780 74 T 1160 64"
                stroke="url(#introArcGrad)"
                strokeWidth="4.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
              />
              {[
                { cx: 180, cy: 70, color: '#306b4e', d: 0.2 },
                { cx: 580, cy: 58, color: '#58b947', d: 0.5 },
                { cx: 980, cy: 70, color: '#ff671b', d: 0.8 },
              ].map((pt) => (
                <motion.circle
                  key={pt.cx}
                  cx={pt.cx}
                  cy={pt.cy}
                  r="5.5"
                  fill={pt.color}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.35, delay: pt.d }}
                />
              ))}
            </svg>

            {/* Walking Crafture Mascot flowing along the baseline */}
            <motion.div
              className="intro-mascot-layer"
              initial={{ x: -75, scale: 0.96, opacity: 1 }}
              animate={
                isExiting
                  ? { x: 40, scale: 2.6, y: -24, opacity: 0 }
                  : { x: 0, scale: 1, y: 0, opacity: 1 }
              }
              transition={{ duration: isExiting ? 0.55 : 0.95, ease: [0.16, 1, 0.3, 1] }}
            >
              <img
                src={`/assets/crafture-walk.webp?run=${replaySignal}`}
                alt="Crafture mascot walking along the logo baseline"
                onLoad={startPlayTimer}
                fetchPriority="high"
                className="intro-mascot-media"
              />
            </motion.div>

            {/* Editorial Caption & Progress Trace */}
            <motion.div
              className="intro-caption-bar"
              initial={{ opacity: 0, y: 10 }}
              animate={isExiting ? { opacity: 0, y: 18 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              <span>CAREER GPS · US JOB SEARCH NAVIGATION</span>
              <div className="intro-progress-line" aria-hidden="true">
                <motion.div
                  className="intro-progress-fill"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 2.9, ease: 'linear' }}
                />
              </div>
            </motion.div>
          </div>

          <button
              ref={skipRef}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                triggerExit();
              }}
              className="intro-skip-btn"
            >
              Skip intro
            </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
