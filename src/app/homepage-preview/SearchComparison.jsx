'use client';

import {useEffect,useRef,useState} from 'react';
import {Player} from '@remotion/player';
import {interpolate,useCurrentFrame} from 'remotion';
import styles from './search-comparison.module.css';

const fps=30;
const beat=138;
const rows=[
  {
    name:'Role',
    before:'Two jobs have the same title. It’s hard to tell which one fits.',
    after:'Choose the inventory-focused role: it asks for cycle counts you’ve already done.',
  },
  {
    name:'Application',
    before:'A generic resume says “helped with warehouse operations.”',
    after:'Career GPS points to what to fix first: show the stock counts you handled and the discrepancies you flagged.',
  },
  {
    name:'Outreach',
    before:'A generic LinkedIn note sits unsent.',
    after:'Launch a Networker campaign with a relevant message for the hiring managers or HR contacts you select.',
  },
];

function Stages(){
  const frame=useCurrentFrame();
  const active=Math.min(rows.length-1,Math.floor(frame/beat));
  const progress=interpolate(frame%beat,[0,beat-1],[0,1]);
  return <div className={styles.timeline}>
    {rows.map(({name},i)=><span key={name} data-latest={active===i} style={{'--fill':i<active?'100%':i===active?progress*100+'%':'0%'}}/>)}
  </div>;
}

export default function SearchComparison(){
  const host=useRef(null);
  const player=useRef(null);
  const [enabled,setEnabled]=useState(false);
  const [running,setRunning]=useState(false);
  const [active,setActive]=useState(null);
  useEffect(()=>{
    const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
    let onscreen=false;
    const refresh=()=>{
      const allow=!preference.matches&&!navigator.connection?.saveData;
      setEnabled(allow);
      setRunning(allow&&onscreen&&!document.hidden&&!document.querySelector('[data-crafture-intro]'));
    };
    const observer=new IntersectionObserver(([entry])=>{onscreen=entry.isIntersecting;refresh()},{threshold:.2});
    observer.observe(host.current);
    refresh();
    preference.addEventListener('change',refresh);
    document.addEventListener('visibilitychange',refresh);
    window.addEventListener('crafture:intro-end',refresh);
    return ()=>{
      observer.disconnect();
      preference.removeEventListener('change',refresh);
      document.removeEventListener('visibilitychange',refresh);
      window.removeEventListener('crafture:intro-end',refresh);
    };
  },[]);
  useEffect(()=>{
    const instance=player.current;
    if(!enabled||!instance)return;
    const onFrame=({detail})=>setActive(Math.min(rows.length-1,Math.floor(detail.frame/beat)));
    instance.addEventListener('frameupdate',onFrame);
    return ()=>instance.removeEventListener('frameupdate',onFrame);
  },[enabled]);
  useEffect(()=>{
    if(running)player.current?.play();
    else player.current?.pause();
  },[running,enabled]);
  return (
    <section id="beforeafter" className={styles.section} aria-labelledby="compare-title" ref={host}>
      <div className={styles.wrap}>
        <header className={styles.intro}>
          <p>BEFORE &amp; AFTER</p>
          <h2 id="compare-title">Same job search. A clearer next step.</h2>
          <div>Example: a warehouse worker looking for an Operations Coordinator role.</div>
        </header>
        <div className={styles.panels}>
          <div className={styles.before}>
            <h3>Before</h3>
            <ol>{rows.map(({name,before},i)=><li key={name}>
              <span className={styles.step} aria-hidden="true">{i+1}</span>
              <div><strong>{name}</strong><p>{before}</p></div>
            </li>)}</ol>
          </div>
          <div className={styles.after}>
            <div className={styles.afterHead}>
              <h3>With Crafture</h3>
              <div className={styles.player} aria-hidden="true">
                {enabled?<Player ref={player} component={Stages} durationInFrames={beat*rows.length}
                  fps={fps} compositionWidth={180} compositionHeight={12} loop controls={false}
                  clickToPlay={false} doubleClickToFullscreen={false} spaceKeyToPlayOrPause={false}
                  initiallyMuted style={{width:'100%',height:'100%'}}/>:null}
              </div>
            </div>
            <ol>{rows.map(({name,after},i)=><li key={name} data-focus={enabled&&active===i}>
              <span className={styles.step} aria-hidden="true">{i+1}</span>
              <div><strong>{name}</strong><p>{after}</p></div>
            </li>)}</ol>
          </div>
        </div>
      </div>
    </section>
  );
}
