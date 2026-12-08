'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './preview.module.css';

const phases = [
  { name: 'Find the bottleneck', caption: '01 · Diagnose', title: 'Where is your search losing momentum?', description: 'Start by looking at the gap between applications and recruiter screens.', evidence: 'Applications → recruiter screens' },
  { name: 'Check the evidence', caption: '02 · Review', title: 'The skill is listed. The example is missing.', description: 'A target role asks for SQL, but the resume doesn’t show where it was used.', evidence: 'SQL appears only in the Skills section' },
  { name: 'Choose the next step', caption: '03 · Act', title: 'Add one example from real work.', description: 'Show how you used SQL in a project before sending the next application.', evidence: 'One change to make before applying again' },
];

export default function HeroSignal() {
  const root = useRef(null);
  const [step, setStep] = useState(0);
  const [allowed, setAllowed] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const refresh = () => setAllowed(!motion.matches);
    refresh();
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {threshold:.3});
    const element = root.current;
    if (element) observer.observe(element);
    motion.addEventListener('change', refresh);
    return () => { observer.disconnect(); motion.removeEventListener('change', refresh); };
  }, []);
  useEffect(() => {
    if (!allowed || !playing || !visible) return;
    const timer = window.setInterval(() => setStep(n => (n + 1) % phases.length), 3000);
    return () => window.clearInterval(timer);
  }, [allowed, playing, visible]);
  const data = phases[step];

  return <div className={styles.signal} ref={root}>
    <header className={styles.signalHeader}><strong>Career GPS</strong><span>Sample preview</span></header>
    <div className={styles.signalBody} key={step} data-phase={step}>
      <div className={styles.signalMap} aria-hidden="true">
        <div className={styles.signalLine}/>
        <span className={step===0 ? styles.signalNodeActive : ''}><i />Applications</span>
        <span className={step===1 ? styles.signalNodeActive : ''}><i />Recruiter screen</span>
        <span className={step===2 ? styles.signalNodeActive : ''}><i />Next action</span>
      </div>
      <div className={styles.signalText}>
        <p className={styles.signalCaption}>{data.caption}</p>
        <strong>{data.title}</strong>
        <p>{data.description}</p>
        <span>{data.evidence}</span>
      </div>
    </div>
    <div className={styles.signalFoot}>
      <div role="group" aria-label="Choose a sample report stage">{phases.map((phase,i)=><button key={phase.name} type="button" aria-pressed={step===i} aria-label={phase.name} className={styles.signalStep} onClick={()=> {setStep(i);setPlaying(false)}}>{i+1}</button>)}</div>
      {allowed && <button type="button" className={styles.signalToggle} onClick={()=>setPlaying(p=>!p)}>{playing ? 'Pause preview' : 'Play preview'}</button>}
    </div>
  </div>;
}
