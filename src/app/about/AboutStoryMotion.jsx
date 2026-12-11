'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import ui from './about.module.css';

const Player=dynamic(()=>import('./AboutStoryPlayer'),{ssr:false});
export default function AboutStoryMotion({children}){
 const host=useRef(null);
 const [visible,setVisible]=useState(false),[reduced,setReduced]=useState(true),[eligible,setEligible]=useState(false),[paused,setPaused]=useState(false),[active,setActive]=useState(true);
 useEffect(()=>{
  const mq=matchMedia('(prefers-reduced-motion: reduce)');
  const sync=()=>setReduced(mq.matches), onTab=()=>setActive(!document.hidden);
  sync();onTab();mq.addEventListener('change',sync);document.addEventListener('visibilitychange',onTab);
  const observer=new IntersectionObserver(([e])=>{setVisible(e.isIntersecting);if(e.isIntersecting)setEligible(true);},{threshold:.12});
  if(host.current)observer.observe(host.current);
  return ()=>{observer.disconnect();mq.removeEventListener('change',sync);document.removeEventListener('visibilitychange',onTab);};
 },[]);
 const show=eligible&&!reduced;
 return <div ref={host} className={ui.storyWrapper}>
   <div className={show?ui.storySrOnly:undefined}>{children}</div>
   {show&&<><div className={ui.storyPlayer} aria-hidden="true"><Player playing={visible&&active&&!paused}/></div><button type="button" className={ui.storyToggle} onClick={()=>setPaused(x=>!x)}>{paused?'Resume animation':'Pause animation'}</button></>}
 </div>;
}
