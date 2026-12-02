'use client';

import React, { useEffect, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function IntroSplash({ onSplashMount, onRevealStart }) {
  const [visible, setVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [useWebpFallback, setUseWebpFallback] = useState(false);
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const exitedRef = useRef(false);
  const playTimerRef = useRef(null);

  const triggerExit = useCallback(() => {
    if (exitedRef.current) return;
    exitedRef.current = true;
    if (playTimerRef.current) {
      clearTimeout(playTimerRef.current);
      playTimerRef.current = null;
    }
    setIsExiting(true);
    onRevealStart?.();
    // Unmount after the 0.65s 3D fly-through completes
    setTimeout(() => {
      setVisible(false);
    }, 660);
  }, [onRevealStart]);

  const startPlayTimer = useCallback(() => {
    if (playTimerRef.current || exitedRef.current) return;
    playTimerRef.current = setTimeout(() => {
      triggerExit();
    }, 3600);
  }, [triggerExit]);

  useEffect(() => {
    try {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion) {
        onRevealStart?.();
        return;
      }

      const theme = document.documentElement.getAttribute('data-theme');
      setIsDarkTheme(theme === 'dark');

      const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
      if (isSafari) {
        setUseWebpFallback(true);
      }

      setVisible(true);
      onSplashMount?.();

      const outerTimer = setTimeout(() => {
        triggerExit();
      }, 7000);

      return () => {
        clearTimeout(outerTimer);
        if (playTimerRef.current) {
          clearTimeout(playTimerRef.current);
        }
      };
    } catch (e) {
      onRevealStart?.();
    }
  }, [triggerExit, onSplashMount, onRevealStart]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="crafture-intro-splash"
          initial={{ opacity: 1 }}
          animate={{ opacity: isExiting ? 0 : 1 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-white dark:bg-[#07110C] overflow-hidden"
          style={{
            backgroundColor: isDarkTheme ? '#07110C' : '#FFFFFF',
            perspective: '1200px',
            transformStyle: 'preserve-3d',
            pointerEvents: isExiting ? 'none' : 'auto',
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
              width: '580px',
              height: '580px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(16, 185, 129, 0.16) 0%, transparent 70%)',
              pointerEvents: 'none',
            }}
          />

          {/* 3D Tilted Emerald Horizon Grid */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              bottom: '-10%',
              left: '-20%',
              right: '-20%',
              height: '58%',
              transform: 'rotateX(68deg)',
              transformOrigin: 'bottom center',
              backgroundImage:
                'linear-gradient(to right, rgba(16, 185, 129, 0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(16, 185, 129, 0.18) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
              maskImage: 'linear-gradient(to top, black 10%, transparent 90%)',
              WebkitMaskImage: 'linear-gradient(to top, black 10%, transparent 90%)',
              pointerEvents: 'none',
            }}
          />

          {/* Background Wordmark Image Layer (z-10, expands & passes camera on exit) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={
              isExiting
                ? { opacity: 0, scale: 2.4 }
                : { opacity: 0.85, scale: 1 }
            }
            transition={
              isExiting
                ? { duration: 0.65, ease: [0.16, 1, 0.3, 1] }
                : { duration: 0.7, ease: 'easeOut' }
            }
            className="relative z-10 flex items-center justify-center select-none pointer-events-none"
          >
            <img
              src="/assets/images/crafture-text-logo.png"
              alt="Crafture"
              className="w-[82vw] max-w-[680px] h-auto object-contain select-none pointer-events-none opacity-85 dark:brightness-110"
            />
          </motion.div>

          {/* Foreground Transparent Mascot Stage (z-20, 3D fly-through toward camera) */}
          <motion.div
            initial={{ scale: 1, y: 0, opacity: 1, filter: 'blur(0px)' }}
            animate={
              isExiting
                ? { scale: 4.2, y: -40, opacity: 0, filter: 'blur(6px)' }
                : { scale: 1, y: 0, opacity: 1, filter: 'blur(0px)' }
            }
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none px-4"
            style={{ willChange: 'transform, opacity' }}
          >
            {useWebpFallback ? (
              <img
                src="/assets/crafture-mascot-transparent.webp"
                alt="Crafture Mascot"
                onLoad={startPlayTimer}
                className="w-[90vw] max-w-[680px] aspect-[3/1] object-contain"
              />
            ) : (
              <video
                autoPlay
                muted
                playsInline
                preload="auto"
                onPlaying={startPlayTimer}
                onEnded={triggerExit}
                onError={() => setUseWebpFallback(true)}
                className="w-[90vw] max-w-[680px] aspect-[3/1] object-contain"
              >
                <source src="/assets/crafture-mascot-transparent.webm" type="video/webm" />
              </video>
            )}
          </motion.div>

          {/* Skip Intro Button */}
          {!isExiting && (
            <button
              type="button"
              onClick={triggerExit}
              className="fixed bottom-6 right-6 z-30 text-xs font-semibold text-slate-500 hover:text-emerald-700 transition-colors px-3 py-1.5 rounded-lg"
              style={{
                background: isDarkTheme ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.05)',
                color: isDarkTheme ? '#94A3B8' : '#64748B',
              }}
            >
              Skip Intro →
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
