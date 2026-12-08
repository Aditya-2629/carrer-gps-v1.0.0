'use client';

import {useEffect,useRef,useState} from 'react';
import styles from './preview.module.css';

export default function HeroFilm(){
  const el=useRef(null);
  const section=useRef(null);
  const [motion,setMotion]=useState(false);
  const [visible,setVisible]=useState(false);
  const [paused,setPaused]=useState(false);
  useEffect(()=>{
    const mq=window.matchMedia('(prefers-reduced-motion: reduce)');
    const update=()=>setMotion(!mq.matches && !navigator.connection?.saveData);
    update();
    mq.addEventListener('change',update);
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.25});
    if(section.current) observer.observe(section.current);
    return ()=>{mq.removeEventListener('change',update);observer.disconnect()};
  },[]);
  useEffect(()=>{
    if(!el.current)return;
    if(motion && visible && !paused)el.current.play().catch(()=>setPaused(true));
    else el.current.pause();
  },[motion,visible,paused]);
  return <figure className={styles.motionV2} ref={section}>
    {motion ? <video ref={el} muted loop playsInline preload="none" poster="/assets/crafture-hero-poster.webp" aria-hidden="true" src="/assets/crafture-hero-motion.mp4"/> : <img src="/assets/crafture-hero-poster.webp" alt="" width="864" height="504"/>}
    <figcaption><span>Spot where your job search stalls. See what to fix and draft a personal note.</span>{motion && <button type="button" onClick={()=>setPaused(value=>!value)}>{paused?'Play animation':'Pause animation'}</button>}</figcaption>
  </figure>;
}
