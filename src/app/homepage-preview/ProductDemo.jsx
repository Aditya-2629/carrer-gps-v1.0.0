'use client';

import { useEffect, useRef, useState } from 'react';
import { Player } from '@remotion/player';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import styles from './product-demo.module.css';

const demos = {
  gps: {
    name: 'Career GPS',
    label: 'Sample report',
    seconds: 4,
    steps: [
      { tab: 'Find the gap', title: 'Your SQL work is hard to find', copy: 'This Data Analyst role asks for SQL reporting. Your resume lists SQL, but the project where you used it is near the bottom.' },
      { tab: 'Prioritize', title: 'Move the reporting project up', copy: 'Put the project near the top of your resume and describe what you built with SQL.' },
      { tab: 'Edit a bullet', title: 'Show the work in one line', before: 'Helped with sales reports.', copy: 'Used SQL to automate weekly sales reporting.' },
    ],
  },
  network: {
    name: 'Networker',
    label: 'Sample outreach',
    seconds: 3.5,
    steps: [
      { tab: 'Pick', title: 'Taylor · Hiring manager', copy: 'Taylor’s team is hiring an inventory analyst.' },
      { tab: 'Personalize', title: 'Connect your work to the opening', copy: 'Mention your weekly inventory checks and ask about the role.' },
      { tab: 'Review', title: 'LinkedIn draft · Unsent', copy: 'Hi Taylor, I saw your inventory analyst opening. I’ve done weekly stock checks and would love to hear about the role.' },
    ],
  },
};

function DemoPanel({ demo, index, opacity = 1, offset = 0 }) {
  const step = demo.steps[index];
  return (
    <div className={styles.canvas} data-stage={step.tab}>
      <div className={styles.toolbar}>
        <span>{demo.label}</span><span>{index + 1} / {demo.steps.length}</span>
      </div>
      <div className={styles.tabs}>
        {demo.steps.map(({ tab }, i) => <span key={tab} data-current={index === i}>{tab}</span>)}
      </div>
      <div className={styles.evidence} style={{ opacity, translate: '0 ' + offset + 'px' }}>
        <strong>{step.title}</strong>
        {step.before && <p className={styles.before}>{step.before}</p>}
        <p>{step.copy}</p>
      </div>
    </div>
  );
}

function DemoScene({ demo }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stepFrames = demo.seconds * fps;
  const index = Math.floor(frame / stepFrames);
  const progress = interpolate(frame % stepFrames, [0, 10], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return <DemoPanel demo={demo} index={index} opacity={.55 + .45 * progress} offset={7 * (1 - progress)} />;
}

export default function ProductDemo({ product }) {
  const demo = demos[product];
  const panel = useRef(null);
  const player = useRef(null);
  const [canAnimate, setCanAnimate] = useState(false);
  const [visible, setVisible] = useState(false);
  const [size, setSize] = useState(null);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const refreshPreference = () => setCanAnimate(!preference.matches && !navigator.connection?.saveData);
    refreshPreference();
    preference.addEventListener('change', refreshPreference);

    let inView = false;
    const refreshVisibility = () => {
      const show = inView && !document.hidden && !document.querySelector('[data-crafture-intro]');
      setVisible(show);
      if (show) setReady(true);
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .35;
      refreshVisibility();
    }, { threshold: .35 });
    const screen = panel.current;
    observer.observe(screen);
    const resize = new ResizeObserver(([{ contentRect }]) => {
      setSize({ width: Math.floor(contentRect.width), height: Math.floor(contentRect.height) });
    });
    resize.observe(screen);
    document.addEventListener('visibilitychange', refreshVisibility);
    window.addEventListener('crafture:intro-end', refreshVisibility);

    return () => {
      observer.disconnect();
      resize.disconnect();
      preference.removeEventListener('change', refreshPreference);
      document.removeEventListener('visibilitychange', refreshVisibility);
      window.removeEventListener('crafture:intro-end', refreshVisibility);
    };
  }, []);

  const showPlayer = canAnimate && ready && size?.width > 0 && size.height > 0;
  useEffect(() => {
    if (showPlayer && visible && !paused) player.current?.play();
    else player.current?.pause();
  }, [showPlayer, visible, paused]);

  const fps = 30;

  return (
    <figure className={styles.figure} aria-label={demo.name + ' example'}>
      <div ref={panel} className={styles.screen} data-product={product}>
        {showPlayer ? (
          <div aria-hidden="true" className={styles.player}>
            <Player ref={player} component={DemoScene} inputProps={{ demo }}
              fps={fps} durationInFrames={demo.seconds * fps * demo.steps.length}
              compositionWidth={size.width} compositionHeight={size.height} style={{ width: '100%', height: '100%' }}
              loop initiallyMuted controls={false} clickToPlay={false}
              doubleClickToFullscreen={false} spaceKeyToPlayOrPause={false} />
          </div>
        ) : <DemoPanel demo={demo} index={selected} />}
      </div>
      <div className={styles.controls}>
        {showPlayer ? (
          <button type="button" onClick={() => setPaused(!paused)}>{paused ? 'Play example' : 'Pause example'}</button>
        ) : (
          demo.steps.map(({ tab }, index) => (
            <button key={tab} type="button" aria-pressed={selected === index} onClick={() => {
              setSelected(index);
            }}>{tab}</button>
          ))
        )}
      </div>
      {showPlayer && (
        <figcaption className={styles.transcript}>
          {demo.steps.map(({ title, before, copy }) => <p key={title}>{title}. {before && before + ' '}{copy}</p>)}
        </figcaption>
      )}
    </figure>
  );
}
