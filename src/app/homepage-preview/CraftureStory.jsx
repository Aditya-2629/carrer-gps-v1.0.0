'use client';
import { useEffect, useRef, useState } from 'react';
import Icon from './PunchIcon';
import s from './crafture-story.module.css';

const LOOP_MS=18200;
const chapters=[
 {label:'01 / From scattered to focused', title:'Find a role worth your time.', from:0},
 {label:'02 / Before & after', title:'Make your application stronger.', from:3600},
 {label:'03 / From draft to outreach', title:'Get in front of hiring teams.', from:7600},
 {label:'04 / Why Crafture', title:'Built around how U.S. recruiters hire.', from:11600},
 {label:'05 / The Crafture toolkit', title:'Two tools. One job search.', from:14800},
];
const avatar=(n)=><i className={s.avatar} data-portrait={n} aria-hidden="true"/>;
const art=(kind)=><div className={s.spotArt} data-art={kind} aria-hidden="true"/>;
function Pointer(){
 return <span className={s.pointerAnchor} data-demo-pointer><span className={s.clickRing}/><svg className={s.storyPointer} width="31" height="35" viewBox="0 0 29 33"><path d="M2 1l24 17-11 2-5 11z" fill="#ccf968" stroke="#193824" strokeWidth="2.2" strokeLinejoin="round"/></svg></span>;
}
function Action({children,result}){
 return <div className={s.demoAction} data-click-target><span>{children}</span><span className={s.actionResult}><Icon type="right"/>{result}</span><Pointer/></div>;
}
function Shot({index}){
 if(index===0)return <div className={s.camera} data-shot-layout="roles">
  <div className={s.demoStack}>
   <div className={s.ghostTile}><b>Scattered job tabs</b><small>Many roles · No priority</small></div>
   <div className={s.selectedTile}><small>EXAMPLE ROLE</small><b>Data Analyst</b><span>SQL · Analytics</span><Action result="Role selected">Choose this role</Action></div>
  </div>
  {art('roles')}
 </div>;
 if(index===1)return <div className={s.camera} data-shot-layout="resume">
  {art('resume')}
  <div className={s.resumeSheet}><small>BEFORE · SKILL WITHOUT PROOF</small><b>“Worked on reports.”</b><Action result="See the difference">Compare the rewrite</Action><span className={s.revealText}><small>WITH CRAFTURE</small>Automated weekly SQL reports for the product team.</span></div>
 </div>;
 if(index===2)return <div className={s.camera} data-shot-layout="network">
  <div className={s.contactSheet}><small>CRAFTURE NETWORK · SAMPLE</small><div className={s.people}>{avatar(1)}{avatar(2)}{avatar(3)}</div><b>Hiring managers &amp; HR</b><span>LinkedIn + email</span><Action result="Draft ready">Draft a message</Action><span className={s.revealText}>I built SQL reports for product teams.</span></div>
  {art('network')}
 </div>;
 if(index===3)return <div className={s.camera} data-shot-layout="why">
  {art('resume')}
  <div className={s.resumeSheet}><small>WHY CRAFTURE</small><b>8+ years in U.S. recruiting &amp; staffing</b><Action result="See your next step">See what’s different</Action><span className={s.revealText}>Role evidence, a clear next step, and focused outreach.</span></div>
 </div>;
 return <div className={s.camera} data-shot-layout="toolkit">
  <div className={s.toolTile}>{art('resume')}<small>CAREER GPS</small><b>Know what to fix.</b><span>Find gaps and improve your application.</span></div>
  <div className={s.toolTile}>{art('network')}<small>CRAFTURE NETWORK</small><b>Know who to reach.</b><span>Run LinkedIn and email outreach.</span></div>
 </div>;
}

export default function CraftureStory(){
 const box=useRef(null);
 const [reduced,setReduced]=useState(true),[visible,setVisible]=useState(false),[paused,setPaused]=useState(false);
 const [beat,setBeat]=useState({index:0,clicked:false});
 const elapsed=useRef(0),current=useRef({index:0,clicked:false});
 useEffect(()=>{
  const query=matchMedia('(prefers-reduced-motion: reduce)');
  const sync=()=>setReduced(query.matches);sync();
  query.addEventListener('change',sync);
  const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.24});
  if(box.current)observer.observe(box.current);
  return()=>{query.removeEventListener('change',sync);observer.disconnect();};
 },[]);
 useEffect(()=>{
  if(reduced||!visible||paused)return;
  let frame,previous=performance.now();
  const tick=(now)=>{
   if(!document.hidden&&!document.querySelector('[data-crafture-intro]')){
    elapsed.current=(elapsed.current+Math.min(Math.max(now-previous,0),80))%LOOP_MS;
    const i=elapsed.current>=14800?4:elapsed.current>=11600?3:elapsed.current>=7600?2:elapsed.current>=3600?1:0;
    const clicked=i<4&&(elapsed.current-chapters[i].from)>=980;
    if(current.current.index!==i||current.current.clicked!==clicked){
     current.current={index:i,clicked};setBeat(current.current);
    }
   }
   previous=now;frame=requestAnimationFrame(tick);
  };
  frame=requestAnimationFrame(tick);
  return()=>cancelAnimationFrame(frame);
 },[reduced,visible,paused]);

 const pointer=(event)=>{
  if(reduced||event.pointerType!=='mouse')return;
  const rect=event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--spot-x',((event.clientX-rect.left)/rect.width*100).toFixed(1)+'%');
  event.currentTarget.style.setProperty('--spot-y',((event.clientY-rect.top)/rect.height*100).toFixed(1)+'%');
 };
 return <div ref={box} className={s.frame} data-crafture-story={reduced?'static':beat.index} aria-label="Crafture workspace example" onPointerMove={pointer}>
  <div className={s.chrome}><span className={s.dots} aria-hidden="true"><i/><i/><i/></span><b>Crafture Workspace</b><span className={s.sample}>Sample</span></div>
  {!reduced&&<div className={s.canvas} aria-hidden="true" data-camera-paused={paused||!visible}>
   <div key={beat.index} className={s.shot} data-beat={beat.index} data-clicked={beat.clicked}>
    <div className={s.chapter}>{avatar(0)}<span>{chapters[beat.index].label}</span></div>
    <strong className={s.motionTitle}>{chapters[beat.index].title}</strong>
    <Shot index={beat.index}/>
   </div>
  </div>}
  <ol className={reduced?s.static:s.semantic}>
    <li><b>Find the right role.</b> Compare the requirements with your experience.</li>
    <li><b>Improve your application.</b> Career GPS shows where your search stalls and what to fix.</li>
    <li><b>Reach hiring teams.</b> Create LinkedIn and email campaigns with Crafture Network.</li>
    <li><b>Built with recruiting experience.</b> Crafture brings 8+ years in U.S. recruiting and staffing.</li>
  </ol>
  {!reduced&&<button type="button" onClick={()=>setPaused(v=>!v)} aria-label={paused?'Resume demo motion':'Pause demo motion'} className={paused?s.resume:s.pauseControl}>{paused?'Resume motion':'Pause motion'}</button>}
 </div>;
}
