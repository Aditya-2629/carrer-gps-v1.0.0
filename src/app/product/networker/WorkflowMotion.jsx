'use client';
import {useEffect,useRef,useState} from 'react';
import s from './network.module.css';

const copy=[
 ['Build a focused list','Open LinkedIn people results and use Import to Crafture to add profiles to a campaign.'],
 ['Write for the person','Start with a profile detail and one relevant example of your work.'],
 ['Plan the follow-up','Space out LinkedIn and Gmail steps, then see what’s next in the queue.'],
];

export default function WorkflowMotion(){
 const root=useRef(null);
 const [motion,setMotion]=useState(false),[step,setStep]=useState(-1),[acted,setActed]=useState(false);
 useEffect(()=>{
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');let visible=false;
  const sync=()=>setMotion(visible&&!reduced.matches&&!document.hidden);
  const watcher=new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync();},{threshold:.26});
  if(root.current)watcher.observe(root.current);
  reduced.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
  return()=>{watcher.disconnect();reduced.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync);};
 },[]);
 useEffect(()=>{
  if(!motion){setStep(-1);setActed(false);return;}
  let timers=[];
  const queue=(delay,fn)=>timers.push(setTimeout(fn,delay));
  const stop=()=>{timers.forEach(clearTimeout);timers=[];};
  let disposed=false;
  // Keep only the active beat's two timeouts instead of accumulating handles.
  const schedule=(i)=>{
   if(disposed)return;
   stop();setStep(i);setActed(false);
   queue(740,()=>setActed(true));queue(2550,()=>schedule((i+1)%3));
  };
  schedule(0);
  return()=>{disposed=true;stop();};
 },[motion]);
 return <ol ref={root} className={s.workflowMotion} aria-label="LinkedIn profile to campaign workflow" data-workflow-step={step}>
  {copy.map(([title,desc],i)=>{
   const active=step===i,done=(!motion||step!==i||acted);
   return <li key={title} className={s.workflowCard} data-active={active} data-workflow-done={active&&acted}>
    <div className={s.workflowText}><span>0{i+1}</span><h3>{title}</h3><p>{desc}</p></div>
    <div className={s.workflowVisual} aria-hidden="true">
     {i===0?<><span className={s.wfLabel}>LINKEDIN PEOPLE RESULTS</span><div className={s.wfLine}><i>AC</i><b>Aditya Chaudhary</b></div><div className={s.wfTarget}>{done?'✓ Added to campaign':'↓ Import to Crafture'}</div></>:
      i===1?<><span className={s.wfLabel}>LINKEDIN NOTE</span><div className={s.wfDraft}>"{done?<><mark>Hi Aditya, I saw your team is hiring.</mark> I recently fixed a React signup flow…</>:'Hi, I’d like to connect.'}"</div><div className={s.wfTarget}>{done?'✓ Personal note ready':'Personalize note'}</div></>:
      <><span className={s.wfLabel}>CAMPAIGN QUEUE</span><div className={s.wfLine}><b>LinkedIn note</b><small>{done?'1 · First step':'Draft'}</small></div><div className={s.wfTarget}>{done?'✓ Gmail follow-up queued':'＋ Add Gmail follow-up'}</div></>}
     {active&&<span className={s.wfPointer} data-hit={acted} key={step}><svg width="21" height="24" viewBox="0 0 24 26"><path d="m3 3 16 12-8 1-3 8z" fill="#d7f96a" stroke="#184635" strokeWidth="1.8" strokeLinejoin="round"/></svg></span>}
    </div>
   </li>;
  })}
 </ol>;
}
