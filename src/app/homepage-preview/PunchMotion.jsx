'use client';
import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import s from './punch.module.css';
import Icon from './PunchIcon';
import JourneyStage from './PunchJourney';
import GpsReportScene from './GpsReportScene';
import CompareAtAGlance from './CompareAtAGlance';
const MotionPlayer = dynamic(() => import('./PunchPlayer'), { ssr:false });

export const demo = {
  compare: {title:'Career GPS comparison',frames:218},
  hero: { title:'Job search workspace', tag:'Example workflow', frames:180, labels:['90-day activity','Where it stalls','First move'], values:['6,000 applications · 25 screens · 0 technical rounds','Screening to technical rounds','Practice a focused 60-second intro'] },
  journey: { title:'From diagnosis to a better application', tag:'Example workflow', frames:450, labels:['Find the bottleneck','Check the proof','Rewrite the bullet'], values:['Recruiter screens are not turning into technical rounds','Show where you used each skill','Automated weekly SQL reports so product managers could spot customer drop-offs.'] },
  gps: { title:'Career GPS report', tag:'Example assessment', frames:216, labels:['Overview & Action Plan','Resume Lab','LinkedIn Studio'], values:['90-day funnel and priorities','Skill evidence and STAR rewrites','Headline and About suggestions'] },
  pain: { title:'Find where the search got stuck', tag:'Example workflow', frames:180, labels:['Inputs','Diagnose','Prioritize'], values:['Resume, LinkedIn and 90-day activity','Find the stage that stops progressing','Get your first action and a 7-day plan'] },
  proof: { title:'From job description to plan', tag:'Example report', frames:195, labels:['Software Engineer role','Compare against hiring demand','This week’s action'], values:['API troubleshooting','The resume lists debugging without a real example','Explain one issue you diagnosed and fixed'] },
  network: { title:'Outreach campaign', tag:'Example preview', frames:150, labels:['Audience · Product Manager role','Channels','Next action'], values:['Hiring managers and HR teams','LinkedIn and email outreach','Launch campaign'] }
};

export function MotionSurface({ kind, visualStyle, active=-1, focus=-1, values, labels, phase, progress=1 }) {
  const info=demo[kind], diagram=kind==='pain'||kind==='proof';
  return <div className={s.workspace} data-demo={kind} data-phase={phase}>
    <div className={s.screenTop}><span className={s.screenDots} aria-hidden="true"><i/><i/><i/></span><span>{phase ?? info.title}</span><span className={s.example}>{info.tag}</span></div>
    <div className={s.workspaceBody} data-diagram={diagram} data-illustrated={kind==='pain'||kind==='network'}>
      {diagram&&<div className={s.track} aria-hidden="true"><div style={{transform:'scaleY('+progress+')'}}/><i style={{top:(progress*100)+'%'}}/></div>}
      {info.labels.map((label,i)=><div className={s.demoRow} data-motion-cue={i} data-active={active===i || focus===i} style={visualStyle?.(i)} key={label}>{kind==='network'&&i===0?<span className={s.demoPeople} aria-hidden="true"><i/><i/></span>:<span className={s.rowIndex} aria-hidden="true">{String(i+1).padStart(2,'0')}</span>}<div><span className={s.rowLabel}>{labels?.[i] ?? label}</span><strong>{values?.[i] ?? info.values[i]}</strong></div><span className={s.rowGlyph} aria-hidden="true">{<Icon type={(diagram?['target','resume','right']:['up','spark','right'])[i]}/>}</span></div>)}
      {(kind==='pain'||kind==='network')&&<div className={s.demoArt} data-art={kind} aria-hidden="true"/>}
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
  const w=kind==='compare'?(mobile?380:1040):(mobile?380:570), h=kind==='compare'?(mobile?378:250):kind==='journey'?(mobile?350:390):(mobile?305:330);
  return <div ref={host} className={s.motion} style={{'--stage-ratio':w+'/'+h}} data-motion={kind}>
    <div className={s.stage}>
      {kind==='compare'?<CompareAtAGlance/>:kind==='journey'?<JourneyStage/>:kind==='gps'?<GpsReportScene/>:<MotionSurface kind={kind} focus={focus} />}
      {showPlayer&&<div className={s.animated} aria-hidden="true"><MotionPlayer key={run+'-'+w} kind={kind} frames={demo[kind].frames} width={w} height={h} /></div>}
      {!reduced&&<button type="button" className={s.stageTarget} onClick={activate} aria-label={`Play ${demo[kind].title} animation`} />}
    </div>
    {kind==='hero'&&<div className={s.motionBar}>
      {kind==='hero'&&<div className={s.stateControls} aria-label="Inspect the example workflow">{demo.hero.labels.map((label,i)=><button key={label} type="button" aria-pressed={focus===i} onClick={()=>{setRun(0);setFocus(focus===i?-1:i);}}>{label}</button>)}</div>}
    </div>}
  </div>;
}
