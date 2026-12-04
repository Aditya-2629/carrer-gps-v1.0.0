'use client';

import { motion } from 'framer-motion';
import Icon from './Icons';
import Horizon3D from './Horizon3D';
import { appUrl } from './navigation';

export default function FinalCta() {
  return (
    <section className="closing" id="finalcta">
      <Horizon3D />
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
          initial={{ opacity: 0, y: 12 }}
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
