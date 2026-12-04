'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useMascot } from '../context/MascotContext';
import Icon from './Icons';
import { appUrl } from './navigation';

const POSE_SRC = {
  compass: {
    src: '/assets/images/mascot-compass.webp',
    alt: 'Crafture guide holding a compass',
  },
  network: {
    src: '/assets/images/mascot-network.webp',
    alt: 'Crafture guide presenting LinkedIn outreach',
  },
  growth: {
    src: '/assets/images/logo.png',
    alt: 'Crafture guide beside rising growth bars',
  },
};

const SECTION_ORDER = [
  'hero',
  'whycrafture',
  'howitworks',
  'features',
  'problem',
  'crafture-network',
  'beforeafter',
  'pricing',
  'community',
  'faq',
  'finalcta',
];

export default function MascotGuide() {
  const mascot = useMascot();
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!mascot) return null;

  const { activeSection, currentTip, expanded, setExpanded, isCustomTip, clearExplain } = mascot;
  const pose = POSE_SRC[currentTip.pose] || POSE_SRC.compass;
  const stepIdx = Math.max(0, SECTION_ORDER.indexOf(activeSection));
  const progressPct = Math.round(((stepIdx + 1) / SECTION_ORDER.length) * 100);

  return (
    <AnimatePresence>
      {pastHero && (
        <motion.aside
          key="mascot-companion"
          className={`mascot-dock ${expanded ? 'is-open' : 'is-collapsed'}`}
          aria-label="Crafture interactive page guide"
          initial={{ opacity: 0, y: 20, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.94 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        >
          <AnimatePresence>
            {expanded && (
              <motion.div
                key="mascot-bubble"
                className="mascot-bubble"
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                role="region"
                aria-live="polite"
              >
                <div className="mascot-bubble-top">
                  <span className="mascot-badge">{currentTip.label}</span>
                  <div className="mascot-bubble-controls">
                    {isCustomTip && (
                      <button
                        type="button"
                        className="mascot-reset-tip"
                        onClick={clearExplain}
                        title="Back to section overview"
                      >
                        Reset
                      </button>
                    )}
                    <button
                      type="button"
                      className="mascot-minimize-btn"
                      onClick={() => setExpanded(false)}
                      aria-label="Close guide explanation"
                    >
                      <Icon name="close" size={14} />
                    </button>
                  </div>
                </div>
                <p className="mascot-text">{currentTip.text}</p>
                <div className="mascot-bubble-footer">
                  <div className="mascot-progress-track" aria-hidden="true">
                    <div className="mascot-progress-fill" style={{ width: `${progressPct}%` }} />
                  </div>
                  <a
                    href={appUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mascot-cta-link"
                  >
                    Free check
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="button"
            className="mascot-avatar-btn"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            aria-label={expanded ? 'Hide guide explanation' : 'Open Crafture guide explanation'}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={pose.src}
                src={pose.src}
                alt={pose.alt}
                width="54"
                height="54"
                className="mascot-avatar-img"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.18 }}
              />
            </AnimatePresence>
            {!expanded && <span className="mascot-pill-label">Ask guide</span>}
          </button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
