'use client';

import { motion } from 'framer-motion';
import Icon from './Icons';
import { appUrl } from './navigation';
import TerrainFigure from './TerrainFigure';
import HeroBaselineStage from './HeroBaselineStage';

export default function Hero() {
  return (
    <section className="hero" id="hero" aria-labelledby="hero-title">
      <div className="wrap hero-layout">
        <motion.div
          className="hero-copy"
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="eyebrow"><span className="rule"/>RESUME &amp; LINKEDIN CHECK</div>
          <h1 id="hero-title">
            Your career,
            <br />
            <em>mapped out.</em>
          </h1>
          <p>
            Find out what’s holding back your US job search. Get a recruiter-built check of your
            resume and LinkedIn, with a clear plan for what to fix first.
          </p>
          <div className="hero-actions">
            <a
              href={appUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button primary"
              id="heroStartBtn"
            >
              <Icon name="compass" />
              Check my job search
            </a>
            <a href="#howitworks" className="text-action">
              <Icon name="play" size={19} />
              How it works
            </a>
          </div>
          <div className="hero-note">
            <Icon name="time" size={15} />
            2-minute check<span>·</span>No credit card needed
          </div>
        </motion.div>
        <motion.div
          initial={false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        >
          <TerrainFigure />
        </motion.div>
      </div>
      <div className="wrap">
        <HeroBaselineStage />
      </div>
    </section>
  );
}
