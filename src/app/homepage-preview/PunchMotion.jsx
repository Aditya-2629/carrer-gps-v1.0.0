'use client';
import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import s from './punch.module.css';
import Icon from './PunchIcon';
import JourneyStage from './PunchJourney';
const MotionPlayer = dynamic(() => import('./PunchPlayer'), { ssr:false });

export const demo = {
  hero: { title:'Job search workspace', tag:'Example workflow', frames:180, labels:['Target role','Priority fix','Next action'], values:['Software Engineer','Show the API work you did','Shortlist a backend role'] },
  journey: { title:'One application, three decisions', tag:'Example workflow', frames:450, labels:['Choose a role','Show the work','Give it a next step'], values:['Data Analyst · SQL reporting','Automated weekly SQL reports so product managers could spot customer drop-offs.','Recruiter intro · Draft · Follow up Friday'] },
  gps: { title:'Career GPS report', tag:'Example preview', frames:150, labels:['Inputs','Sample report','This week’s priority'], values:['Software Engineer · Resume + LinkedIn','Resume clarity · LinkedIn positioning','Show the API you built and why it mattered'] },
  pain: { title:'Find where the search got stuck', tag:'Example workflow', frames:180, labels:['Role fit','Evidence','Follow-through'], values:['Compare the requirements','Find the experience you can show','Pick the next action'] },
  proof: { title:'From job description to plan', tag:'Example report', frames:195, labels:['Job requirement','What the report finds','This week’s action'], values:['Inventory reconciliation','Stock-count experience is hard to spot','Add a concrete inventory example'] },
  network: { title:'Outreach campaign', tag:'Example preview', frames:150, labels:['Target role','Recruiter message','Next action'], values:['Product Manager · Recruiter contact','Personalized intro · Referral ask · Draft','Follow up Friday'] }
};

export function MotionSurface({ kind, visualStyle, active=-1, focus=-1, values, labels, phase, progress=1 }) {
  const info=demo[kind], diagram=kind==='pain'||kind==='proof';
  return <div className={s.workspace} data-demo={kind} data-phase={phase}>
    <div className={s.screenTop}><span className={s.screenDots} aria-hidden="true"><i/><i/><i/></span><span>{phase ?? info.title}</span><span className={s.example}>{info.tag}</span></div>
    <div className={s.workspaceBody} data-diagram={diagram}>
      {diagram&&<div className={s.track} aria-hidden="true"><div style={{transform:'scaleY('+progress+')'}}/><i style={{top:(progress*100)+'%'}}/></div>}
      {info.labels.map((label,i)=><div className={s.demoRow} data-active={active===i || focus===i} style={visualStyle?.(i)} key={label}><span className={s.rowIndex} aria-hidden="true">{String(i+1).padStart(2,'0')}</span><div><span className={s.rowLabel}>{labels?.[i] ?? label}</span><strong>{values?.[i] ?? info.values[i]}</strong></div><span className={s.rowGlyph} aria-hidden="true">{<Icon type={(diagram?['target','resume','right']:['up','spark','right'])[i]}/>}</span></div>)}
    </div>
  </div>;
}

export default function PunchMotion({ kind }) {
  const host=useRef(null);
  const [mobile,setMobile]=useState(false),[reduced,setReduced]=useState(true);
  const [run,setRun]=useState(0),[focus,setFocus]=useState(-1);
  useEffect(()=>{
    const m=matchMedia('(max-width: 720px)'), r=matchMedia('(prefers-reduced-motion: reduce)');
    const sync=()=>{setMobile(m.matches);setReduced(r.matches);if(r.matches)setRun(0);};
    sync();m.addEventListener('change',sync);r.addEventListener('change',sync);
    return()=>{m.removeEventListener('change',sync);r.removeEventListener('change',sync);};
  },[]);
  const played=useRef(false);
  const [inView,setInView]=useState(false);
  useEffect(()=>{
    if(reduced||!host.current||typeof IntersectionObserver==='undefined')return;
    const node=host.current;
    let visible=false,timer;
    const start=()=>{
      clearTimeout(timer);
      if(!visible||played.current||document.querySelector('[data-crafture-intro]'))return;
      timer=setTimeout(()=>{
        if(played.current)return;
        played.current=true;
        setFocus(-1);
        setRun(1);
      },180);
    };
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;setInView(visible);start();},{threshold:.45});
    observer.observe(node);
    window.addEventListener('crafture:intro-end',start);
    return()=>{clearTimeout(timer);observer.disconnect();window.removeEventListener('crafture:intro-end',start);};
  },[reduced]);
  const activate=()=>{
    played.current=true;
    setFocus(-1);
    setRun(v=>v+1);
  };
  const showPlayer=run>0&&inView&&!reduced&&focus===-1;
  const w=mobile?380:570, h=kind==='journey'?(mobile?350:390):(mobile?305:330);
  return <div ref={host} className={s.motion} style={{'--stage-ratio':w+'/'+h}} data-motion={kind}>
    <div className={s.stage}>
      {kind==='journey'?<JourneyStage/>:<MotionSurface kind={kind} focus={focus} />}
      {showPlayer&&<div className={s.animated} aria-hidden="true"><MotionPlayer key={run+'-'+w} kind={kind} frames={demo[kind].frames} width={w} height={h} /></div>}
      {!reduced&&<button type="button" className={s.stageTarget} onClick={activate} aria-label={`Play ${demo[kind].title} animation`} />}
    </div>
    {kind==='hero'&&<div className={s.motionBar}>
      {kind==='hero'&&<div className={s.stateControls} aria-label="Inspect the example workflow">{demo.hero.labels.map((label,i)=><button key={label} type="button" aria-pressed={focus===i} onClick={()=>{setRun(0);setFocus(focus===i?-1:i);}}>{label}</button>)}</div>}
    </div>}
  </div>;
}
