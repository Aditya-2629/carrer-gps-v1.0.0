'use client';

import {useEffect,useRef,useState} from 'react';
import styles from './preview.module.css';

export default function WalkingIntro(){
  const curtain=useRef(null);
  const [active,setActive]=useState(true);
  const [leaving,setLeaving]=useState(false);
  const [walking,setWalking]=useState(false);
  const stop=()=>setLeaving(true);
  useEffect(()=>{
    const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
    if(preference.matches || navigator.connection?.saveData){
      setActive(false);
      return;
    }
    const content=curtain.current?.nextElementSibling;
    if(content)content.inert=true;
    const onPreference=()=>{if(preference.matches)setActive(false)};
    preference.addEventListener('change',onPreference);
    const timeout=setTimeout(stop,4100);
    return ()=>{clearTimeout(timeout);if(content)content.inert=false;preference.removeEventListener('change',onPreference)};
  },[]);
  useEffect(()=>{
    if(!leaving)return;
    const timeout=setTimeout(()=>setActive(false),280);
    return ()=>clearTimeout(timeout);
  },[leaving]);
  useEffect(()=>{
    if(active)return;
    const content=document.querySelector('[data-crafture-home-content]');
    if(content)content.inert=false;
    window.dispatchEvent(new Event('crafture:intro-end'));
  },[active]);
  if(!active)return null;
  return <div ref={curtain} className={styles.openingCurtain} data-crafture-intro data-leaving={leaving}>
    <div className={styles.openingScene} aria-hidden="true">
      <div className={styles.openingGuide} data-walking={walking}>
        <img src="/assets/images/mascot-compass.webp" alt="" width="192" height="192" />
        <video className={styles.openingWalk} src="/assets/crafture-mascot-transparent.webm" muted autoPlay playsInline preload="auto" onPlaying={()=>setWalking(true)} onEnded={stop} onError={stop}/>
      </div>
      <img className={styles.openingWordmark} src="/assets/images/crafture-text-logo-display.webp" alt="" width="960" height="246" fetchPriority="high" />
      <svg viewBox="0 0 680 30" preserveAspectRatio="none" className={styles.openingTrack}><path d="M 0 21 Q 125 7 260 15 T 510 18 T 680 5" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
    </div>
    <button className={styles.skipIntro} type="button" onClick={stop}>Skip intro</button>
  </div>;
}
