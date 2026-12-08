'use client';

import {useEffect, useRef, useState} from 'react';
import {Player} from '@remotion/player';
import {interpolate, useCurrentFrame} from 'remotion';
import styles from './application-motion.module.css';

const fps = 30;
const sceneFrames = 180;
const scenes = [
  {
    label: 'Choose a role',
    cards: [
      ['Operations Coordinator', 'Tracks stock discrepancies and cycle counts.', true],
      ['Operations Coordinator', 'Schedules field crews and service visits.', false],
    ],
  },
  {
    label: 'Show your experience',
    cards: [
      ['Resume', 'Checked warehouse stock counts and flagged discrepancies.', true],
      ['LinkedIn', 'Checked warehouse stock counts and flagged discrepancies.', true],
    ],
  },
  {
    label: 'Reach out',
    cards: [
      ['Draft to a hiring manager', 'Hi Jordan, I saw your Operations Coordinator opening. I’ve checked warehouse stock counts and flagged discrepancies. Could I ask how your team handles cycle counts?', true],
    ],
  },
];

function Boards({index, progress = 1}) {
  return (
    <div className={styles.boards} style={{'--evidence': progress}}>
      {scenes[index].cards.map(([label, text, match]) => (
        <div key={label + text} className={styles.card} data-match={match}>
          <strong>{label}</strong>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}

function Scene() {
  const frame = useCurrentFrame();
  const index = Math.min(scenes.length - 1, Math.floor(frame / sceneFrames));
  const local = frame % sceneFrames;
  const progress = interpolate(local, [0, 14], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <div className={styles.scene}>
      <div className={styles.steps}>
        {scenes.map(({label}, i) => (
          <span key={label} data-current={i === index}><b>{i + 1}</b> {label}</span>
        ))}
      </div>
      <div className={styles.evidence}>Same experience: <strong>warehouse stock counts</strong></div>
      <Boards index={index} progress={progress}/>
    </div>
  );
}

export default function ApplicationMotion() {
  const root = useRef(null);
  const player = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [running, setRunning] = useState(false);
  const [compact, setCompact] = useState(false);
  const [selected, setSelected] = useState(0);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const small = window.matchMedia('(max-width: 680px)');
    let visible = false;
    const update = () => {
      const allowed = !preference.matches && !navigator.connection?.saveData;
      setEnabled(allowed);
      setCompact(small.matches);
      setRunning(allowed && visible && !document.hidden);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }, {threshold: .25});
    observer.observe(root.current);
    update();
    preference.addEventListener('change', update);
    small.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', update);
      small.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  useEffect(() => {
    if (running) player.current?.play();
    else player.current?.pause();
  }, [running, enabled, compact]);

  return (
    <figure ref={root} className={styles.figure}>
      <figcaption>Example: one experience, from job posting to outreach</figcaption>
      {enabled ? (
        <>
          <div aria-hidden="true" className={styles.player}>
            <Player key={compact ? 'compact' : 'wide'} ref={player} component={Scene}
              durationInFrames={sceneFrames * scenes.length} fps={fps}
              compositionWidth={compact ? 420 : 900} compositionHeight={compact ? 325 : 260}
              style={{width:'100%',height:'100%'}} loop controls={false} clickToPlay={false}
              doubleClickToFullscreen={false} spaceKeyToPlayOrPause={false} initiallyMuted />
          </div>
          <ol className={styles.readerOnly}>
            {scenes.map(({label, cards}) => <li key={label}>{label}: {cards.map(([title, text]) => title + ': ' + text).join(' ')}</li>)}
          </ol>
        </>
      ) : (
        <div className={styles.staticScene}>
          <div className={styles.staticSteps} role="group" aria-label="Application example steps">
            {scenes.map(({label}, i) => <button key={label} type="button" aria-pressed={selected === i}
              onClick={() => setSelected(i)}>{i + 1}. {label}</button>)}
          </div>
          <div className={styles.staticEvidence}>Same experience: <strong>warehouse stock counts</strong></div>
          <div aria-live="polite"><Boards index={selected}/></div>
        </div>
      )}
    </figure>
  );
}
