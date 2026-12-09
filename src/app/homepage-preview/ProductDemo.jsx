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
    label: 'Sample LinkedIn campaign',
    seconds: 4,
    steps: [
      { tab: 'Create', title: 'New campaign: Inventory Analyst outreach', copy: 'Start a LinkedIn campaign for the roles you’re targeting.' },
      { tab: 'Audience', title: 'Add hiring managers and HR contacts', copy: 'Choose who should receive your outreach and add the message you want to send.' },
      { tab: 'Launch', title: 'Campaign launched', copy: 'Networker sends the outreach through your campaign. Example message to Taylor: “I saw your inventory analyst opening and would love to connect.”' },
    ],
  },
};

function EvidenceVisual({ demo, index, progress }){
  if(demo.name==='Career GPS'){
    if(index===0) return <div className={styles.columns}>
      <div><small>ROLE ASKS FOR</small><strong>SQL reporting</strong><span className={styles.badge}>Data Analyst</span></div>
      <div style={{borderColor:progress>.5?'#ba8d7f':undefined}}><small>RÉSUMÉ SHOWS</small><strong>SQL listed</strong><span className={styles.warn}>Project hard to find</span></div>
    </div>;
    if(index===1) return <div className={styles.stack}>
      <small>RECOMMENDED FIX</small>
      <div className={styles.lift} style={{transform:'translateY('+(16*(1-progress))+'px)'}}>↑ Move your SQL project up</div>
      <div className={styles.shortLine}/><div className={styles.shortLine}/>
    </div>;
    return <div className={styles.stack}>
      <small>RÉSUMÉ BULLET</small>
      <span className={styles.oldBullet}>Helped with sales reports.</span>
      <strong className={styles.newBullet} style={{opacity:.5+.5*progress}}>Used SQL to automate weekly sales reporting.</strong>
    </div>;
  }
  if(index===0) return <div className={styles.stack}>
    <small>CAMPAIGN NAME</small><strong className={styles.field}>Inventory Analyst outreach</strong><span className={styles.badge}>LinkedIn campaign</span>
  </div>;
  if(index===1) return <div className={styles.stack}>
    <small>SELECTED CONTACTS</small>
    <div className={styles.contact} style={{transform:'translateX('+(8*(1-progress))+'px)'}}><span>✓</span> Hiring managers</div>
    <div className={styles.contact} style={{opacity:.6+.4*progress}}><span>✓</span> HR contacts</div>
  </div>;
  return <div className={styles.stack}>
    <small>SAMPLE OUTREACH</small>
    <strong className={styles.lift} style={{transform:'translateX('+(12*(1-progress))+'px)'}}>↗ Campaign launched</strong>
    <span className={styles.badge}>To selected contacts</span>
  </div>;
}

function DemoPanel({demo,index,progress=1}){
  const step=demo.steps[index];
  return (
    <div className={styles.canvas} data-stage={step.tab}>
      <div className={styles.toolbar}><span>{demo.label}</span><span>{index+1} / {demo.steps.length}</span></div>
      <div className={styles.tabs}>
        {demo.steps.map(({tab},i)=><span key={tab} data-current={index===i}>{tab}</span>)}
      </div>
      <div className={styles.evidence}><EvidenceVisual demo={demo} index={index} progress={progress}/></div>
    </div>
  );
}

function DemoScene({ demo }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stepFrames = demo.seconds * fps;
  const index = Math.floor(frame / stepFrames);
  const progress = interpolate(frame % stepFrames, [4, 31], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return <DemoPanel demo={demo} index={index} progress={progress} />;
}

export default function ProductDemo({ product }) {
  const demo = demos[product];
  const panel = useRef(null);
  const player = useRef(null);
  const [canAnimate, setCanAnimate] = useState(false);
  const [visible, setVisible] = useState(false);
  const [size, setSize] = useState(null);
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
    if (showPlayer && visible) player.current?.play();
    else player.current?.pause();
  }, [showPlayer, visible]);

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
      {!showPlayer && <div className={styles.controls}>
        {demo.steps.map(({ tab }, index) => (
            <button key={tab} type="button" aria-pressed={selected === index} onClick={() => {
              setSelected(index);
            }}>{tab}</button>
        ))}
      </div>}
      {(
        <figcaption className={styles.transcript}>
          {demo.steps.map(({ title, before, copy }) => <p key={title}>{title}. {before && before + ' '}{copy}</p>)}
        </figcaption>
      )}
    </figure>
  );
}
