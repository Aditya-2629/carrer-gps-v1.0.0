'use client';

import {useEffect,useRef,useState} from 'react';
import {Player} from '@remotion/player';
import {Easing,interpolate,useCurrentFrame} from 'remotion';
import ui from './brand-motion.module.css';

const FPS=30, DESKTOP_SCENE=102, MOBILE_SCENE=180;
const steps = [
  {title:'Read the job',label:'Job posting',name:'Data Analyst',heading:'What they need',copy:'Build weekly reports with SQL.',highlight:'weekly reports with SQL',aside:'Pick one specific skill the job asks for.',kind:'role'},
  {title:'Update resume',label:'Resume',name:'Work experience',heading:'Show how you used it',copy:'Used SQL to automate weekly sales reporting.',highlight:'SQL to automate weekly sales reporting',aside:'Show the skill in a real project.',kind:'resume'},
  {title:'Write a note',label:'Outreach draft',name:'Note to a hiring manager',heading:'Connect your work to the role',copy:'Hi Taylor, I saw your Data Analyst opening. I’ve used SQL to automate weekly sales reporting. Could we talk about the role?',highlight:'used SQL to automate weekly sales reporting',aside:'Draft only. Nothing sent.',kind:'note'},
];

function Mark({kind}){
  return <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
    {kind==='role' && <><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 12h18m-11 0v2h4v-2"/></>}
    {kind==='resume' && <><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Zm0 0v6h6M8 13h8m-8 4h6"/></>}
    {kind==='note' && <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>}
  </svg>;
}

function Workspace({frame, sceneFrames=DESKTOP_SCENE}){
  const index=Math.min(2,Math.floor(frame/sceneFrames)), step=steps[index], local=frame%sceneFrames;
  const inView=interpolate(local,[0,12],[0,1],{easing:Easing.out(Easing.cubic),extrapolateRight:'clamp'});
  const mark=interpolate(local,[13,33],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const out=interpolate(local,[sceneFrames-10,sceneFrames-1],[1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const [before,after]=step.copy.split(step.highlight);
  return <div className={ui.canvas}>
    <div className={ui.window}>
      <div className={ui.top}><span><i/> Job search workspace</span><small>Example</small></div>
      <div className={ui.stages}>
        {steps.map((s,i)=><span key={s.kind} data-current={i===index}><b>{i+1}</b>{s.title}</span>)}
      </div>
      <div className={ui.surface}>
        <div className={ui.document} data-kind={step.kind} key={step.kind} style={{opacity:inView*out,transform:'translateY('+(7*(1-inView))+'px)'}}>
          <div className={ui.docHead}><span className={ui.icon}><Mark kind={step.kind}/></span><div><small>{step.label}</small><strong>{step.name}</strong></div></div>
          <div className={ui.docBody}><div className={ui.docTitle}>{step.heading}</div>
            <p>{before}<span style={{backgroundSize:(mark*100)+'% 100%'}}>{step.highlight}</span>{after}</p>
          </div>
          <div className={ui.aside}>{step.aside}</div>
        </div>
      </div>
      <div className={ui.footer}><span>Job posting → resume → message</span><span aria-hidden="true">{index+1} / 3</span></div>
    </div>
  </div>;
}
function Scene({sceneFrames}){return <Workspace frame={useCurrentFrame()} sceneFrames={sceneFrames}/>;}

export default function BrandMotion(){
  const box=useRef(null), player=useRef(null);
  const [run,setRun]=useState(false);
  const [enabled,setEnabled]=useState(false);
  const [compact,setCompact]=useState(false);
  useEffect(()=>{
    const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
    const phone=window.matchMedia('(max-width: 600px)');
    const size=()=>setCompact(phone.matches);size();
    phone.addEventListener('change',size);
    let onScreen=false;
    const refresh=()=>{
      const allow=!reduce.matches&&!navigator.connection?.saveData&&!document.querySelector('[data-crafture-intro]');
      setEnabled(allow);
      setRun(onScreen&&!document.hidden&&allow);
    };
    refresh();
    const observer=new IntersectionObserver(([entry])=>{onScreen=entry.intersectionRatio>=.15;refresh()},{threshold:.15});
    if(box.current)observer.observe(box.current);
    reduce.addEventListener('change',refresh);
    window.addEventListener('crafture:intro-end',refresh);
    document.addEventListener('visibilitychange',refresh);
    return ()=>{observer.disconnect();phone.removeEventListener('change',size);reduce.removeEventListener('change',refresh);window.removeEventListener('crafture:intro-end',refresh);document.removeEventListener('visibilitychange',refresh)};
  },[]);
  const sceneFrames=compact?MOBILE_SCENE:DESKTOP_SCENE;
  useEffect(()=>{if(run)player.current?.play();else player.current?.pause()},[run,enabled,compact]);
  return <figure ref={box} className={ui.stage} aria-label="Sample job search workflow: read the role, add a relevant resume example, then draft a personal message.">
    <div aria-hidden="true" className={ui.figureContent}>
      {enabled?<Player key={sceneFrames} ref={player} component={Scene} inputProps={{sceneFrames}} durationInFrames={sceneFrames*steps.length} fps={FPS} compositionWidth={compact?440:640} compositionHeight={compact?478:432}
        style={{width:'100%',height:'100%'}} loop controls={false} clickToPlay={false} doubleClickToFullscreen={false} spaceKeyToPlayOrPause={false} initiallyMuted/>
        :<div className={ui.poster}><Workspace frame={38}/></div>}
    </div>
  </figure>;
}
