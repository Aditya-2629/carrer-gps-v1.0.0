'use client';
import { useEffect, useRef, useState } from 'react';
import Icon from './PunchIcon';
import s from './crafture-story.module.css';

const scenes=[
 {name:'Find your next move',short:'Pick a role',from:0},
 {name:'Make the application stronger',short:'Improve your application',from:4.5},
 {name:'Reach the right people',short:'Reach hiring teams',from:10},
 {name:'Two tools, one clearer plan',short:'Explore the tools',from:15},
];
const avatar=(n)=> <i className={s.avatar} data-portrait={n} aria-hidden="true"/>;
function Scenes({index}){
 if(index===0)return <div className={s.scene}>
  <div className={s.card}><small>EXAMPLE TARGET ROLE</small><strong>Data Analyst</strong><p>U.S. · SQL · Analytics</p></div>
  <div className={s.card+' '+s.accent}><Icon type="target"/><strong>Start with a role you can back up.</strong><p>Compare what it asks for with what you’ve done.</p></div>
 </div>;
 if(index===1)return <div className={s.scene}>
  <div className={s.card}><small>CAREER GPS · SAMPLE FINDING</small><strong>Recruiter screens → technical rounds</strong><p>This is where the search stalled.</p></div>
  <div className={s.card+' '+s.accent}><small>WHAT TO FIX NEXT</small><strong>Show where you used SQL.</strong><p>Add a bullet about a real reporting project.</p></div>
 </div>;
 if(index===2)return <div className={s.scene}>
  <div className={s.card}><small>CRAFTURE NETWORK · SAMPLE CAMPAIGN</small><div className={s.people}>{avatar(1)}{avatar(2)}{avatar(3)}<strong>Hiring managers &amp; HR</strong></div><p>LinkedIn + email outreach</p></div>
  <div className={s.card+' '+s.accent}><small>DRAFT INTRO</small><strong className={s.typed}>I built SQL reports for product teams.</strong><p>Use the same real example in your outreach.</p></div>
 </div>;
 return <div className={s.scene+' '+s.products}>
  <div className={s.card}><Icon type="target"/><small>CAREER GPS</small><strong>Know what to fix.</strong><p>Resume, LinkedIn and your job-search plan.</p></div>
  <div className={s.card+' '+s.accent}><Icon type="connect"/><small>CRAFTURE NETWORK</small><strong>Know who to reach.</strong><p>LinkedIn and email campaigns for hiring teams.</p></div>
 </div>;
}

export default function CraftureStory(){
  const box=useRef(null);
  const [reduced,setReduced]=useState(true);
  const [visible,setVisible]=useState(false);
  const [paused,setPaused]=useState(false);
  const [scene,setScene]=useState(0);
  const elapsed=useRef(0);
  const currentScene=useRef(0);
  useEffect(()=>{
    const query=matchMedia('(prefers-reduced-motion: reduce)');
    const sync=()=>setReduced(query.matches);sync();
    query.addEventListener('change',sync);
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.25});
    if(box.current)observer.observe(box.current);
    return()=>{query.removeEventListener('change',sync);observer.disconnect();};
  },[]);
  useEffect(()=>{
    if(reduced||!visible||paused)return;
    let frame,previous=performance.now();
    const tick=(now)=>{
      if(!document.hidden&&!document.querySelector('[data-crafture-intro]')){
        elapsed.current=(elapsed.current+Math.min(Math.max(now-previous,0),80))%20000;
        const step=elapsed.current/1000;
        const index=step>=15?3:step>=10?2:step>=4.5?1:0;
        if(currentScene.current!==index){currentScene.current=index;setScene(index);}
        box.current?.style.setProperty('--story-progress',(elapsed.current/20000).toFixed(4));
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
  return <div ref={box} className={s.frame} data-crafture-story={reduced?'static':scene} aria-label="Crafture workspace example" onPointerMove={pointer}>
   <div className={s.chrome}><span className={s.dots} aria-hidden="true"><i/><i/><i/></span><b>Crafture Workspace</b><span className={s.sample}>Sample</span></div>
   {!reduced&&<div className={s.canvas} aria-hidden="true">
    <div className={s.kicker}>{avatar(0)}<span>One U.S. job search</span><span>{String(scene+1).padStart(2,'0')} / 04</span></div>
    <div key={scene} className={paused?s.still:s.phase} data-beat={scene}>
      <strong className={s.caption}>{scenes[scene].name}</strong>
      <Scenes index={scene}/>
      <svg className={s.cursor} viewBox="0 0 28 32" width="28" height="32"><path d="M3 2l21 16-10 1-4 9z" fill="#c5f766" stroke="#153924" strokeWidth="2" strokeLinejoin="round"/></svg>
    </div>
   </div>}
   <ol className={reduced?s.static:s.semantic}>
    <li><b>Find the right role.</b> Compare the requirements with your experience.</li>
    <li><b>Improve your application.</b> Career GPS shows where your search stalls and what to fix.</li>
    <li><b>Reach hiring teams.</b> Create LinkedIn and email campaigns with Crafture Network.</li>
   </ol>
   {!reduced&&<div className={s.bottom}><span>{scenes[scene].short}</span><div aria-hidden="true"><i/></div><button type="button" onClick={()=>setPaused(v=>!v)} aria-label={paused?'Resume demo motion':'Pause demo motion'} title={paused?'Resume demo motion':'Pause demo motion'} className={paused?s.pauseActive:s.pauseControl}>{paused?'Resume':'Pause'}</button></div>}
  </div>;
}
