'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView } from 'framer-motion';
import Icon from './Icons';

const facts = [
  { icon: 'layers', target: 90, suffix: '+', label: 'US job descriptions' },
  { icon: 'people', target: 8, suffix: '+ years', label: 'US recruiting experience' },
  { icon: 'flag', target: 3000, suffix: '+', label: 'Recruiter placements', comma: true },
];

function AnimatedStat({ target, suffix, comma }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [val, setVal] = useState(target);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVal(target);
      return;
    }
    const controls = animate(0, target, {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setVal(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, target]);

  const formatted = comma ? val.toLocaleString('en-US') : String(val);

  return (
    <strong ref={ref} className="tabular-nums">
      {formatted}
      {suffix}
    </strong>
  );
}

export default function WhyCraftureStrip() {
  return (
    <section className="facts" id="whycrafture" aria-label="Crafture recruiting experience">
      <div className="wrap facts-inner">
        {facts.map((fact, idx) => (
          <motion.div
            className="fact"
            key={fact.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.42, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="fact-icon">
              <Icon name={fact.icon} size={25} />
            </span>
            <div>
              <AnimatedStat target={fact.target} suffix={fact.suffix} comma={fact.comma} />
              <span>{fact.label}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
