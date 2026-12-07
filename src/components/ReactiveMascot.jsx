'use client';

import React, { useEffect } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/**
 * ReactiveMascot — the Crafture mascot as a small, subtle accent.
 *
 * Uses the existing transparent WebP asset (no new files, no video).
 * - Smooth 3D cursor-follow tilt: pointer position drives rotateX/rotateY
 *   through spring-smoothed motion values.
 * - CTA-hover reaction: when the parent passes `reactive` (e.g. while a
 *   hero CTA is hovered), the mascot leans in slightly — a small scale-up
 *   and tilt, never a jump.
 * - Gentle idle float so it feels alive without demanding attention.
 *
 * SSR-safe: all window access happens inside useEffect, and motion values
 * start at 0 so server and client render the same frame. Tilt is disabled
 * entirely when the user prefers reduced motion.
 */

export default function ReactiveMascot({ reactive = false, size = 112, className = '' }) {
  const reduceMotion = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 120, damping: 16, mass: 0.4 });
  const springY = useSpring(rotateY, { stiffness: 120, damping: 16, mass: 0.4 });

  useEffect(() => {
    if (typeof window === 'undefined' || reduceMotion) return;

    const onPointerMove = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      rotateY.set(nx * 14);
      rotateX.set(-ny * 11);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [rotateX, rotateY, reduceMotion]);

  return (
    <motion.div
      aria-hidden="true"
      className={className}
      style={{
        rotateX: springX,
        rotateY: springY,
        transformPerspective: 700,
        width: size,
        height: size,
      }}
      animate={{ scale: reactive ? 1.12 : 1, rotate: reactive ? -3 : 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
    >
      <motion.div
        style={{ width: '100%', height: '100%' }}
        animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <img
          src="/assets/crafture-mascot-transparent.webp"
          alt=""
          width={size}
          height={size}
          draggable={false}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            display: 'block',
            filter: 'drop-shadow(0 10px 18px rgba(23, 37, 31, 0.18))',
          }}
        />
      </motion.div>
    </motion.div>
  );
}
