'use client';

import Image from 'next/image';
import {useCallback,useEffect,useRef,useState} from 'react';
import {Player} from '@remotion/player';
import {interpolate,useCurrentFrame} from 'remotion';
import styles from './search-comparison.module.css';

const fps=30;
const beat=150;
const stages=[
  {
    id:'role', label:'Role fit', beforeTitle:'Same title', afterTitle:'The role that fits',
    before:'Two jobs say Operations Coordinator.', after:'One needs your inventory experience.',
    detail:'Compare responsibilities, not just titles. This role asks for cycle counts you’ve already done.',
  },
  {
    id:'resume', label:'Résumé', beforeTitle:'Generic bullet', afterTitle:'Relevant work up front',
    before:'Helped with warehouse operations.', after:'Checked stock counts and flagged discrepancies.',
    detail:'Career GPS highlights what to fix first: make the work the role asks for easy to find.',
  },
  {
    id:'outreach', label:'Outreach', beforeTitle:'Note left unsent', afterTitle:'Campaign launched',
    before:'A generic LinkedIn introduction.', after:'Reach the hiring managers you selected.',
    detail:'In this example, a Networker campaign sends a relevant LinkedIn message to the selected hiring managers or HR contacts.',
  },
];

function Glyph({kind}){
  const paths={
    role:<><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5h8v2M3 12h18m-11 0v2h4v-2"/></>,
    resume:<><path d="M14 3H6v18h12V8Zm0 0v5h4M9 12h6m-6 4h6"/></>,
    outreach:<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{paths[kind]}</svg>;
}

function ComparisonFrame({index,amount=1}){
  const step=stages[index];
  return <div className={styles.frame} data-visual-stage={step.id}>
    <div className={styles.panel}>
      <span className={styles.panelLabel}>Before</span>
      <div className={styles.mark}><Glyph kind={step.id}/></div>
      <strong>{step.beforeTitle}</strong>
      <p>{step.before}</p>
    </div>
    <div className={styles.panel} data-side="after">
      <span className={styles.panelLabel}>With Crafture</span>
      <div className={styles.mark}><Glyph kind={step.id}/></div>
      <strong>{step.afterTitle}</strong>
      <p><span className={styles.lineHighlight} style={{backgroundSize:(amount*100)+'% 100%'}}>{step.after}</span></p>
    </div>
  </div>;
}

function ComparisonScene(){
  const frame=useCurrentFrame();
  const index=Math.floor(frame/beat);
  const amount=interpolate(frame%beat,[18,49],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  return <ComparisonFrame index={index} amount={amount}/>;
}

export default function SearchComparison(){
  const anchor=useRef(null);
  const stage=useRef(null);
  const player=useRef(null);
  const [size,setSize]=useState(null);
  const [allowed,setAllowed]=useState(false);
  const [visible,setVisible]=useState(false);
  const [index,setIndex]=useState(1);
  const [manual,setManual]=useState(false);

  useEffect(()=>{
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
    let inView=false;
    const update=()=>{
      const permitted=!motion.matches&&!navigator.connection?.saveData;
      setAllowed(permitted);
      setVisible(permitted&&inView&&!document.hidden&&!document.querySelector('[data-crafture-intro]'));
    };
    update();
    const viewport=new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;update()},{threshold:.26});
    const resize=new ResizeObserver(([{contentRect}])=>setSize({
      width:Math.round(contentRect.width),height:Math.round(contentRect.height),
    }));
    viewport.observe(anchor.current);
    resize.observe(stage.current);
    motion.addEventListener('change',update);
    window.addEventListener('crafture:intro-end',update);
    document.addEventListener('visibilitychange',update);
    return ()=>{
      viewport.disconnect();resize.disconnect();
      motion.removeEventListener('change',update);
      window.removeEventListener('crafture:intro-end',update);
      document.removeEventListener('visibilitychange',update);
    };
  }, []);

  const hasPlayer=Boolean(allowed&&size?.width>0&&size?.height>0);
  useEffect(()=>{
    if(!hasPlayer||!player.current)return;
    const instance=player.current;
    const receiveFrame=({detail})=>setIndex(Math.floor(detail.frame/beat));
    instance.addEventListener('frameupdate',receiveFrame);
    return ()=>instance.removeEventListener('frameupdate',receiveFrame);
  },[hasPlayer]);

  useEffect(()=>{
    if(hasPlayer&&visible&&!manual)player.current?.play();
    else player.current?.pause();
  },[hasPlayer,visible,manual]);

  const choose=useCallback((next)=>{
    setManual(true);
    setIndex(next);
    player.current?.pause();
    player.current?.seekTo(next*beat+52);
  },[]);

  return <section className={styles.section} id="beforeafter" aria-labelledby="compare-title" ref={anchor}>
    <div className={styles.wrap}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>BEFORE &amp; AFTER</p>
          <h2 id="compare-title">Same job search.<br/><em>A clearer next step.</em></h2>
        </div>
        <p>See what changes when you match one role with work you’ve already done.</p>
      </header>
      <div className={styles.grid}>
        <figure className={styles.demo}>
          <figcaption>Example · Operations Coordinator</figcaption>
          <div className={styles.stage} ref={stage} aria-hidden="true">
            {hasPlayer?<Player ref={player} component={ComparisonScene}
              durationInFrames={stages.length*beat} initialFrame={beat+52}
              fps={fps} compositionWidth={size.width} compositionHeight={size.height}
              style={{width:'100%',height:'100%'}} loop controls={false} clickToPlay={false}
              doubleClickToFullscreen={false} spaceKeyToPlayOrPause={false} initiallyMuted/>
              :<ComparisonFrame index={index}/>}
          </div>
          <div role="group" aria-label="Comparison stages" className={styles.tabs}>
            {stages.map(({id,label},i)=><button key={id} type="button" aria-pressed={index===i}
              aria-controls="crafture-visual-comparison-detail" onClick={()=>choose(i)}>{label}</button>)}
          </div>
          <p className={styles.sr} id="crafture-visual-comparison-detail" aria-live={manual?'polite':undefined}>
            Before: {stages[index].before} With Crafture: {stages[index].after}
          </p>
          <details className={styles.detail}>
            <summary>Read the full example <span aria-hidden="true">+</span></summary>
            <ul>{stages.map(s=><li key={s.id}><strong>{s.label}:</strong> {s.detail}</li>)}</ul>
          </details>
        </figure>
        <div className={styles.art}>
          <Image src="/assets/crafture-evidence-editorial.webp" fill sizes="(max-width:720px) calc(100vw - 32px), 37vw" alt="" />
        </div>
      </div>
    </div>
  </section>;
}
