'use client';

import { motion } from 'framer-motion';
import { useMascot } from '../context/MascotContext';
import Icon from './Icons';

const MILESTONES = [
  'Profile upload',
  '90+ US job posts',
  'STAR fixes',
  'Action plan',
];

export default function HeroBaselineStage() {
  const mascot = useMascot();

  return (
    <motion.div
      className="hero-baseline-stage"
      aria-label="Crafture career guide"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="baseline-track-wrap">
        <svg
          className="baseline-svg"
          viewBox="0 0 1200 72"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="craftureBaselineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#174c38" stopOpacity="0.18" />
              <stop offset="40%" stopColor="#306b4e" stopOpacity="0.85" />
              <stop offset="72%" stopColor="#58b947" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#ff671b" stopOpacity="0.85" />
            </linearGradient>
          </defs>
          <motion.path
            d="M 16 56 Q 380 18 760 44 T 1184 36"
            stroke="url(#craftureBaselineGrad)"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>

        <div className="baseline-stage-content">
          <motion.div
            className="baseline-mascot-slot"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <img
              src="/assets/images/mascot-compass.webp"
              alt="Crafture Career GPS guide holding a compass"
              width="104"
              height="100"
              className="standing-media"
            />
          </motion.div>

          <div className="baseline-speech">
            <div className="baseline-wordmark-row">
              <img
                src="/assets/images/crafture-text-logo.png"
                alt="Crafture — Your journey to excellence starts here"
                width="170"
                height="44"
                className="baseline-wordmark-img logo-light"
              />
              <img
                src="/assets/images/crafture-text-logo-dark.webp"
                alt="Crafture — Your journey to excellence starts here"
                width="170"
                height="44"
                className="baseline-wordmark-img logo-dark"
              />
              <ul className="baseline-milestones" aria-label="Check milestones">
                {MILESTONES.map((label, idx) => (
                  <motion.li
                    key={label}
                    initial={{ opacity: 0, y: 4 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.15 + idx * 0.08 }}
                  >
                    {label}
                  </motion.li>
                ))}
              </ul>
            </div>
            <p className="baseline-dialogue">
              “Click any waypoint on the 3D terrain above, or walk through each section with me to
              see what is blocking callbacks and how to fix it first.”
            </p>
            <div className="baseline-actions">
              <button
                type="button"
                className="baseline-action-btn"
                onClick={() => mascot?.replayIntro()}
              >
                <Icon name="play" size={14} />
                Replay intro
              </button>
              <a href="#features" className="baseline-link-btn">
                Inspect sample toolkit
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
