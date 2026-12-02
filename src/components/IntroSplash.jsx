'use client';

import React, { useEffect, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SESSION_KEY = 'crafture_intro_seen';

export default function IntroSplash() {
  const [visible, setVisible] = useState(false);
  const [useWebpFallback, setUseWebpFallback] = useState(false);
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const exitedRef = useRef(false);

  const triggerExit = useCallback(() => {
    if (exitedRef.current) return;
    exitedRef.current = true;
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch (e) {}
    setVisible(false);
  }, []);

  useEffect(() => {
    try {
      const seen = sessionStorage.getItem(SESSION_KEY);
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (seen || reducedMotion) {
        return;
      }

      const theme = document.documentElement.getAttribute('data-theme');
      setIsDarkTheme(theme === 'dark');

      // Safari does not support VP9 alpha transparency in <video> reliably
      const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
      if (isSafari) {
        setUseWebpFallback(true);
      }

      setVisible(true);

      const fallbackTimer = setTimeout(() => {
        triggerExit();
      }, 3900);

      return () => clearTimeout(fallbackTimer);
    } catch (e) {
      // If sessionStorage is blocked, do not block the page
    }
  }, [triggerExit]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="crafture-intro-splash"
          initial={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.18 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-white dark:bg-[#07110C] overflow-hidden"
          style={{
            backgroundColor: isDarkTheme ? '#07110C' : '#FFFFFF',
          }}
          aria-label="Crafture Career GPS Intro"
          role="dialog"
          aria-modal="true"
        >
          {/* Subtle radial emerald glow behind center */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              width: '520px',
              height: '520px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(16, 185, 129, 0.14) 0%, transparent 70%)',
              pointerEvents: 'none',
            }}
          />

          {/* Background Wordmark Layer (z-10, behind mascot) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative z-10 flex flex-col items-center justify-center text-center select-none pointer-events-none"
          >
            <span
              className="mb-3 inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold tracking-widest uppercase"
              style={{
                background: 'rgba(16, 185, 129, 0.12)',
                border: '1px solid rgba(16, 185, 129, 0.28)',
                color: isDarkTheme ? '#34D399' : '#15803D',
              }}
            >
              CAREER GPS
            </span>
            <span
              className="text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-[0.22em] text-slate-900/10 dark:text-white/10 select-none"
              style={{
                color: isDarkTheme ? 'rgba(255, 255, 255, 0.10)' : 'rgba(15, 23, 42, 0.10)',
                fontFamily: 'var(--font-display)',
              }}
            >
              CRAFTURE
            </span>
          </motion.div>

          {/* Foreground Transparent Mascot Layer (z-20) */}
          <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
            {useWebpFallback ? (
              <img
                src="/assets/crafture-mascot-transparent.webp"
                alt="Crafture Mascot"
                className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 object-contain"
              />
            ) : (
              <video
                autoPlay
                muted
                playsInline
                preload="auto"
                onEnded={triggerExit}
                onError={() => setUseWebpFallback(true)}
                className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 object-contain"
              >
                <source src="/assets/crafture-mascot-transparent.webm" type="video/webm" />
              </video>
            )}
          </div>

          {/* Skip Intro Button */}
          <button
            type="button"
            onClick={triggerExit}
            className="fixed bottom-6 right-6 z-30 text-xs font-semibold text-slate-500 hover:text-emerald-700 transition-colors px-3 py-1.5 rounded-lg"
            style={{
              background: isDarkTheme ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.04)',
              color: isDarkTheme ? '#94A3B8' : '#64748B',
            }}
          >
            Skip Intro →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
