'use client';

import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import Icon from './Icons';
import dynamic from 'next/dynamic';
import { appUrl } from './navigation';

const Horizon3D = dynamic(() => import('./Horizon3D'), { ssr: false });

export default function FinalCta() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '200px' });
  const reduceMotion = useReducedMotion();
  return (
    <section ref={sectionRef} className="closing" id="finalcta">
      {inView && reduceMotion === false && <Horizon3D />}
      <div className="wrap closing-inner">
        <div className="closing-copy">
          <h2>
            Find your <em>next move.</em>
          </h2>
          <p className="closing-sub">
            Get your personalized Career GPS score, missing skills list, and 7-day action plan in
            two minutes.
          </p>
        </div>

        <motion.div
          className="closing-mascot-action"
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <img
            src="/assets/images/logo.png"
            alt="Crafture mascot cheering beside rising career growth bars"
            width="92"
            height="97"
            loading="lazy"
            className="closing-mascot-img"
          />
          <div>
            <a className="button light" href={appUrl} target="_blank" rel="noopener noreferrer">
              <Icon name="compass" />
              Start my free check
            </a>
            <small>2 minutes · No credit card needed</small>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
