'use client';

import {useEffect,useRef,useState} from 'react';
import {Player} from '@remotion/player';
import {interpolate,useCurrentFrame} from 'remotion';
import styles from './search-comparison.module.css';

const fps=30;
const beat=135;
const rows=[
  {name:'Find jobs',before:'Similar titles. Hard to tell which role fits.',after:'Compare the work with experience you already have.'},
  {name:'Apply',before:'Not sure what to change in your résumé.',after:'Career GPS shows what to fix first.'},
  {name:'Reach out',before:'Not sure who to contact or what to say.',after:'Choose hiring teams and send your message through a Networker campaign.'},
];

function Progress(){
  const frame=useCurrentFrame();
  const index=Math.floor(frame/beat);
  const progress=interpolate(frame%beat,[0,beat-1],[0,100]);
  return <div className={styles.progress}>
    {rows.map(({name},i)=><span key={name} style={{'--fill':(i<index?100:i===index?progress:0)+'%'}}/>)}
  </div>;
}

export default function SearchComparison(){
  const box=useRef(null);
  const player=useRef(null);
  const [enabled,setEnabled]=useState(false);
  const [playing,setPlaying]=useState(false);
  const [active,setActive]=useState(-1);
  useEffect(()=>{
    const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
    let onscreen=false;
    const refresh=()=>{
      const allowed=!preference.matches&&!navigator.connection?.saveData;
      setEnabled(allowed);
      setPlaying(allowed&&onscreen&&!document.hidden&&!document.querySelector('[data-crafture-intro]'));
    };
    const io=new IntersectionObserver(([entry])=>{onscreen=entry.intersectionRatio>=.25;refresh()},{threshold:.25});
    io.observe(box.current);
    refresh();
    preference.addEventListener('change',refresh);
    document.addEventListener('visibilitychange',refresh);
    window.addEventListener('crafture:intro-end',refresh);
    return ()=>{
      io.disconnect();
      preference.removeEventListener('change',refresh);
      document.removeEventListener('visibilitychange',refresh);
      window.removeEventListener('crafture:intro-end',refresh);
    };
  },[]);
  useEffect(()=>{
    const instance=player.current;
    if(!enabled||!instance)return;
    const onFrame=({detail})=>setActive(Math.floor(detail.frame/beat));
    instance.addEventListener('frameupdate',onFrame);
    return ()=>instance.removeEventListener('frameupdate',onFrame);
  },[enabled]);
  useEffect(()=>{
    if(playing)player.current?.play();
    else player.current?.pause();
  },[playing,enabled]);
  return (
    <section className={styles.section} id="beforeafter" aria-labelledby="compare-title" ref={box}>
      <div className={styles.wrap}>
        <p className={styles.eyebrow}>BEFORE &amp; AFTER</p>
        <h2 id="compare-title">Less guesswork.<br/><em>A clearer next step.</em></h2>
        <div className={styles.comparison} role="table" aria-label="What gets easier with Crafture">
          <div className={styles.headingRow} role="row">
            <span className={styles.onlyDesktop} role="columnheader">Job search step</span>
            <span role="columnheader">Before</span>
            <span role="columnheader">With Crafture</span>
          </div>
          {rows.map(({name,before,after},i)=>(
            <div key={name} className={styles.row} role="row">
              <strong role="rowheader">{name}</strong>
              <p className={styles.before} role="cell">{before}</p>
              <p className={styles.after} role="cell" data-active={enabled&&active===i}>{after}</p>
            </div>
          ))}
        </div>
        <div className={styles.motion} aria-hidden="true">
          {enabled?<Player ref={player} component={Progress} fps={fps}
            durationInFrames={beat*rows.length} compositionWidth={180} compositionHeight={7}
            style={{width:'100%',height:'100%'}} loop controls={false} clickToPlay={false}
            doubleClickToFullscreen={false} spaceKeyToPlayOrPause={false} initiallyMuted/>:null}
        </div>
      </div>
    </section>
  );
}
