'use client';

import {useEffect,useRef,useState} from 'react';
import {Player} from '@remotion/player';
import {Easing,interpolate,useCurrentFrame} from 'remotion';
import ui from './brand-motion.module.css';

const FPS=30, FRAMES=261, SCENES=87;
const steps = [
  {title:'Read the role',label:'Job posting',name:'Data Analyst',heading:'What the role needs',copy:'Build weekly reports with SQL.',aside:'Look for a specific skill in the job description.',kind:'role'},
  {title:'Show the match',label:'Résumé',name:'Relevant experience',heading:'Show where you used it',copy:'Used SQL to automate weekly sales reporting.',aside:'Put the skill in a real example, not just a skills list.',kind:'resume'},
  {title:'Make contact',label:'Outreach draft',name:'Message to a hiring manager',heading:'Make the message specific',copy:'Hi Taylor, I saw your team is hiring a Data Analyst. I’ve used SQL to automate weekly sales reporting and would love to learn how your team works.',aside:'A draft to review. Nothing has been sent.',kind:'note'},
];

function Mark({kind}){
  return <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
    {kind==='role' && <><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 12h18m-11 0v2h4v-2"/></>}
    {kind==='resume' && <><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Zm0 0v6h6M8 13h8m-8 4h6"/></>}
    {kind==='note' && <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>}
  </svg>;
}

function Workspace({frame}){
  const index=Math.min(2,Math.floor(frame/SCENES)), step=steps[index], local=frame%SCENES;
  const inView=interpolate(local,[0,12],[0,1],{easing:Easing.out(Easing.cubic),extrapolateRight:'clamp'});
  const mark=interpolate(local,[13,33],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const out=interpolate(local,[77,86],[1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  return <div className={ui.canvas}>
    <div className={ui.window}>
      <div className={ui.top}><span><i/> Job search workspace</span><small>Sample workflow</small></div>
      <div className={ui.stages}>
        {steps.map((s,i)=><span key={s.kind} data-current={i===index}><b>{i+1}</b>{s.title}</span>)}
      </div>
      <div className={ui.surface}>
        <div className={ui.document} key={step.kind} style={{opacity:inView*out,transform:'translateY('+(7*(1-inView))+'px)'}}>
          <div className={ui.docHead}><span className={ui.icon}><Mark kind={step.kind}/></span><div><small>{step.label}</small><strong>{step.name}</strong></div></div>
          <div className={ui.docBody}><div className={ui.docTitle}>{step.heading}</div>
            <p><span style={{backgroundSize:(mark*100)+'% 100%'}}>{step.copy}</span></p>
          </div>
          <div className={ui.aside}>{step.aside}</div>
        </div>
      </div>
      <div className={ui.footer}><span>From job description to a clear next move.</span><span aria-hidden="true">{index+1} / 3</span></div>
    </div>
  </div>;
}
function Scene(){return <Workspace frame={useCurrentFrame()}/>;}

export default function BrandMotion(){
  const box=useRef(null), player=useRef(null);
  const [run,setRun]=useState(false);
  useEffect(()=>{
    const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
    let onScreen=false;
    const refresh=()=>setRun(onScreen&&!document.hidden&&!reduce.matches&&!navigator.connection?.saveData&&!document.querySelector('[data-crafture-intro]'));
    const observer=new IntersectionObserver(([entry])=>{onScreen=entry.isIntersecting;refresh()},{threshold:.25});
    if(box.current)observer.observe(box.current);
    reduce.addEventListener('change',refresh);
    window.addEventListener('crafture:intro-end',refresh);
    document.addEventListener('visibilitychange',refresh);
    return ()=>{observer.disconnect();reduce.removeEventListener('change',refresh);window.removeEventListener('crafture:intro-end',refresh);document.removeEventListener('visibilitychange',refresh)};
  },[]);
  useEffect(()=>{if(run)player.current?.play();else player.current?.pause()},[run]);
  return <figure ref={box} className={ui.stage} aria-label="Sample job search workflow: read the role, add a relevant résumé example, then draft a personal message.">
    <div aria-hidden="true" className={ui.figureContent}>
      {run?<Player ref={player} component={Scene} durationInFrames={FRAMES} fps={FPS} compositionWidth={640} compositionHeight={432}
        style={{width:'100%',height:'100%'}} autoPlay loop controls={false} clickToPlay={false} doubleClickToFullscreen={false} spaceKeyToPlayOrPause={false} initiallyMuted/>
        :<div className={ui.poster}><Workspace frame={38}/></div>}
    </div>
  </figure>;
}
