'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * HeroLoopDemo — a lightweight, 100% vector/CSS/SVG product loop.
 *
 * One seamless 9-second cycle (Framer Motion keyframes, repeat: Infinity):
 *   Beat 1 (0–3s)   A cursor drags a demo resume file into a glowing
 *                    Crafture dropzone and it snaps in with a checkmark.
 *   Beat 2 (3–6s)   The camera zooms into the 5-Stage Hiring Funnel and
 *                    flags "Phase 2: Bottleneck Detected".
 *   Beat 3 (6–9s)   A Before (red) bullet morphs into an After (green)
 *                    STAR rewrite — real experience, kept intact.
 *
 * No video, no new image assets, no network requests. The animation is
 * decorative (aria-hidden) with a plain-language summary for screen
 * readers. Respects prefers-reduced-motion by rendering a static frame.
 */

const CYCLE = 9;

const FUNNEL_STAGES = ['Resume', 'Screen', 'Tech', 'Final', 'Offer'];

const FLOW_STEPS = ['Assess', 'Diagnose', 'Optimise', 'Execute', 'Improve'];

function Beat({ children, opacity, times }) {
  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center px-4 sm:px-6"
      initial={false}
      animate={{ opacity }}
      transition={{
        duration: CYCLE,
        repeat: Infinity,
        repeatType: 'loop',
        ease: 'easeInOut',
        times,
      }}
      aria-hidden="true"
    >
      {children}
    </motion.div>
  );
}

function BrowserChrome() {
  return (
    <div
      className="flex items-center gap-3 border-b px-4 py-3"
      style={{ borderColor: '#E5EAE6' }}
      aria-hidden="true"
    >
      <span className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: '#F87171' }} />
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: '#FBBF24' }} />
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: '#52B788' }} />
      </span>
      <span
        className="flex items-center gap-1.5 rounded-md px-3 py-1 font-mono text-[11px]"
        style={{ background: '#F5F7F5', color: '#252B28' }}
      >
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#15803D" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="11" width="18" height="11" rx="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
        crafture.me/check
      </span>
      <span
        className="ml-auto hidden items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide sm:inline-flex"
        style={{ background: '#ECFDF5', color: '#15803D', border: '1px solid #A7F3D0' }}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
        Live demo
      </span>
    </div>
  );
}

function BeatOneUpload() {
  return (
    <div className="relative w-full">
      {/* Dropzone */}
      <motion.div
        className="absolute right-1 top-1/2 flex h-[118px] w-[46%] -translate-y-1/2 flex-col items-center justify-center gap-1.5 rounded-2xl border-2 border-dashed text-center sm:right-3"
        style={{ borderColor: '#E5EAE6', background: '#F5F7F5' }}
        initial={false}
        animate={{
          borderColor: ['#E5EAE6', '#E5EAE6', '#15803D', '#15803D', '#E5EAE6'],
          boxShadow: [
            '0 0 0 0 rgba(21,128,61,0)',
            '0 0 0 0 rgba(21,128,61,0)',
            '0 0 26px 4px rgba(21,128,61,0.30)',
            '0 0 26px 4px rgba(21,128,61,0.30)',
            '0 0 0 0 rgba(21,128,61,0)',
          ],
        }}
        transition={{
          duration: CYCLE,
          repeat: Infinity,
          repeatType: 'loop',
          ease: 'easeInOut',
          times: [0, 0.18, 0.24, 0.3, 1],
        }}
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#15803D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
        <span className="px-2 text-[11px] font-semibold leading-tight" style={{ color: '#252B28' }}>
          Drop your resume here
        </span>
        <span className="text-[10px]" style={{ color: '#64748B' }}>PDF · LinkedIn · 2 min</span>
        {/* Checkmark snap */}
        <motion.span
          className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full text-white shadow-md"
          style={{ background: '#15803D' }}
          initial={false}
          animate={{ scale: [0, 0, 1, 1, 1, 0], opacity: [0, 0, 1, 1, 0, 0] }}
          transition={{
            duration: CYCLE,
            repeat: Infinity,
            repeatType: 'loop',
            ease: 'easeOut',
            times: [0, 0.22, 0.27, 0.3, 0.36, 1],
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </motion.span>
      </motion.div>

      {/* Draggable demo file + cursor */}
      <motion.div
        className="absolute left-1 top-[16%] sm:left-3"
        initial={false}
        animate={{
          x: [0, 110, 110, 110, 0, 0],
          y: [0, 38, 38, 38, 0, 0],
          opacity: [1, 1, 0, 0, 0, 1],
        }}
        transition={{
          duration: CYCLE,
          repeat: Infinity,
          repeatType: 'loop',
          ease: 'easeInOut',
          times: [0, 0.2, 0.24, 0.94, 0.99, 1],
        }}
      >
        <div
          className="flex w-[132px] items-center gap-2 rounded-xl border px-2.5 py-2 shadow-sm sm:w-[150px]"
          style={{ background: '#FFFFFF', borderColor: '#E5EAE6' }}
        >
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[10px] font-extrabold"
            style={{ background: '#FEF2F2', color: '#DC2626' }}
          >
            PDF
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[11px] font-bold leading-tight" style={{ color: '#17251F' }}>
              Alex_Rivera_Resume.pdf
            </span>
            <span className="block text-[10px]" style={{ color: '#64748B' }}>Demo file · 84 KB</span>
          </span>
        </div>
        {/* Cursor arrow trailing the file */}
        <svg
          className="absolute -bottom-3 -right-2"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="#17251F"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="M5 3l14 7-6.5 1.5L9 18 5 3z" />
        </svg>
      </motion.div>

      <p className="absolute bottom-0 left-1 text-[11px] font-semibold sm:left-3" style={{ color: '#64748B' }}>
        Step 1 · Upload — we read what recruiters actually see
      </p>
    </div>
  );
}

function BeatTwoFunnel() {
  return (
    <motion.div
      className="flex w-full flex-col items-center gap-4"
      initial={false}
      animate={{ scale: [1, 1, 1.05, 1.05, 1] }}
      transition={{
        duration: CYCLE,
        repeat: Infinity,
        repeatType: 'loop',
        ease: 'easeInOut',
        times: [0, 0.33, 0.45, 0.6, 1],
      }}
    >
      <p className="text-center text-[13px] font-bold" style={{ color: '#17251F' }}>
        Your 5-Stage Hiring Funnel
      </p>

      {/* Funnel track */}
      <div className="relative w-full max-w-[440px]">
        <div className="flex items-start justify-between gap-1">
          {FUNNEL_STAGES.map((stage, i) => {
            const isBottleneck = i === 1;
            return (
              <div key={stage} className="flex flex-1 flex-col items-center gap-1.5 text-center">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-full border-2 text-[12px] font-extrabold"
                  style={{
                    background: isBottleneck ? '#FEF2F2' : i === 0 ? '#ECFDF5' : '#FFFFFF',
                    borderColor: isBottleneck ? '#DC2626' : i === 0 ? '#15803D' : '#E5EAE6',
                    color: isBottleneck ? '#DC2626' : i === 0 ? '#15803D' : '#64748B',
                  }}
                >
                  {i + 1}
                </span>
                <span className="text-[10px] font-semibold leading-tight sm:text-[11px]" style={{ color: '#252B28' }}>
                  {stage}
                </span>
              </div>
            );
          })}
        </div>
        {/* Progress sweep — stalls at Phase 2 */}
        <div className="relative mt-3 h-1.5 w-full overflow-hidden rounded-full" style={{ background: '#E5EAE6' }}>
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full"
            style={{ background: '#15803D' }}
            initial={false}
            animate={{ width: ['0%', '0%', '40%', '40%', '0%'] }}
            transition={{
              duration: CYCLE,
              repeat: Infinity,
              repeatType: 'loop',
              ease: 'easeInOut',
              times: [0, 0.36, 0.55, 0.63, 1],
            }}
          />
        </div>
      </div>

      {/* Bottleneck callout */}
      <motion.div
        className="flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-bold shadow-sm sm:text-xs"
        style={{ background: '#FEF2F2', borderColor: '#FECACA', color: '#DC2626' }}
        initial={false}
        animate={{ opacity: [0, 0, 1, 1, 0], scale: [0.92, 0.92, 1, 1, 0.92] }}
        transition={{
          duration: CYCLE,
          repeat: Infinity,
          repeatType: 'loop',
          ease: 'easeOut',
          times: [0, 0.4, 0.46, 0.6, 1],
        }}
      >
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
        Phase 2: Bottleneck Detected — most applications stall at screening
      </motion.div>
    </motion.div>
  );
}

function BeatThreeStar() {
  return (
    <div className="flex w-full max-w-[440px] flex-col gap-2.5">
      <p className="text-center text-[13px] font-bold" style={{ color: '#17251F' }}>
        Same experience. Sharper story.
      </p>

      {/* Before — red */}
      <motion.div
        className="rounded-xl border px-3.5 py-2.5"
        style={{ background: '#FEF2F2', borderColor: '#FECACA' }}
        initial={false}
        animate={{ opacity: [1, 1, 0.45, 0.45, 1] }}
        transition={{
          duration: CYCLE,
          repeat: Infinity,
          repeatType: 'loop',
          ease: 'easeInOut',
          times: [0, 0.7, 0.76, 0.94, 1],
        }}
      >
        <span className="mb-1 block text-[10px] font-extrabold uppercase tracking-wide" style={{ color: '#DC2626' }}>
          Before
        </span>
        <span className="block text-xs leading-snug" style={{ color: '#252B28' }}>
          “Helped with sales and client work.”
        </span>
      </motion.div>

      {/* After — green */}
      <motion.div
        className="rounded-xl border px-3.5 py-2.5 shadow-sm"
        style={{ background: '#F0FDF4', borderColor: '#A7F3D0' }}
        initial={false}
        animate={{ opacity: [0, 0, 1, 1, 0], y: [14, 14, 0, 0, 14] }}
        transition={{
          duration: CYCLE,
          repeat: Infinity,
          repeatType: 'loop',
          ease: 'easeOut',
          times: [0, 0.7, 0.76, 0.94, 1],
        }}
      >
        <span className="mb-1 block text-[10px] font-extrabold uppercase tracking-wide" style={{ color: '#15803D' }}>
          After · STAR rewrite · Example
        </span>
        <span className="block text-xs leading-snug" style={{ color: '#17251F' }}>
          “Rebuilt the outreach playbook and lifted regional revenue 18% in two quarters.”
        </span>
      </motion.div>

      {/* Preserved-experience badge */}
      <motion.div
        className="mx-auto mt-1 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold text-white shadow-sm"
        style={{ background: '#15803D' }}
        initial={false}
        animate={{ opacity: [0, 0, 1, 1, 0], scale: [0.9, 0.9, 1, 1, 0.9] }}
        transition={{
          duration: CYCLE,
          repeat: Infinity,
          repeatType: 'loop',
          ease: 'easeOut',
          times: [0, 0.8, 0.86, 0.94, 1],
        }}
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="20 6 9 17 4 12" />
        </svg>
        100% Real Experience Preserved
      </motion.div>
    </div>
  );
}

function StaticFrame() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center" aria-hidden="true">
      <span
        className="flex h-12 w-12 items-center justify-center rounded-full text-white"
        style={{ background: '#15803D' }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </span>
      <p className="text-sm font-bold" style={{ color: '#17251F' }}>Resume received — bottleneck found, story sharpened.</p>
      <p className="text-xs" style={{ color: '#64748B' }}>Upload · Diagnose · Rewrite — the full Crafture loop.</p>
    </div>
  );
}

export default function HeroLoopDemo() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className="w-full overflow-hidden rounded-[20px] border text-left shadow-[0_18px_40px_-16px_rgba(23,37,31,0.25)]"
      style={{ background: '#FFFFFF', borderColor: '#E5EAE6' }}
    >
      <BrowserChrome />

      <div className="relative h-[300px] sm:h-[310px]" style={{ background: '#F5F7F5' }}>
        <p className="sr-only">
          Demo: drop a resume into Crafture, watch the hiring funnel flag the screening
          bottleneck, then see a vague bullet rewritten in the STAR format — with the
          real experience kept intact.
        </p>
        {reduceMotion ? (
          <StaticFrame />
        ) : (
          <>
            <Beat opacity={[1, 1, 0, 0, 1]} times={[0, 0.3, 0.36, 0.94, 1]}>
              <BeatOneUpload />
            </Beat>
            <Beat opacity={[0, 0, 1, 1, 0, 0]} times={[0, 0.3, 0.36, 0.63, 0.69, 1]}>
              <BeatTwoFunnel />
            </Beat>
            <Beat opacity={[0, 0, 1, 1, 0]} times={[0, 0.63, 0.69, 0.94, 1]}>
              <BeatThreeStar />
            </Beat>
          </>
        )}
      </div>

      {/* Flow strip — Assess → Diagnose → Optimise → Execute → Improve */}
      <div
        className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 border-t px-4 py-3"
        style={{ borderColor: '#E5EAE6', background: '#FFFFFF' }}
        aria-hidden="true"
      >
        {FLOW_STEPS.map((step, i) => (
          <React.Fragment key={step}>
            <span
              className="rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide sm:text-[11px]"
              style={i === 0
                ? { background: '#15803D', color: '#FFFFFF' }
                : { background: '#F5F7F5', color: '#252B28' }}
            >
              {step}
            </span>
            {i < FLOW_STEPS.length - 1 && (
              <span style={{ color: '#15803D', fontSize: '11px' }} aria-hidden="true">→</span>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
