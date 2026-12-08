'use client';

import {useEffect,useRef,useState} from 'react';
import styles from './preview.module.css';

export default function WalkingIntro(){
  const curtain=useRef(null);
  const [active,setActive]=useState(true);
  const [leaving,setLeaving]=useState(false);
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
  return <div ref={curtain} className={styles.openingCurtain} data-crafture-intro data-leaving={leaving} aria-hidden="true">
    <div className={styles.openingScene}>
      <img className={styles.openingWordmark} src="/assets/images/crafture-text-logo-display.webp" alt="" width="960" height="246" fetchPriority="high" />
      <video className={styles.openingWalk} src="/assets/crafture-mascot-transparent.webm" muted autoPlay playsInline preload="auto" onEnded={stop} onError={stop}/>
    </div>
  </div>;
}
