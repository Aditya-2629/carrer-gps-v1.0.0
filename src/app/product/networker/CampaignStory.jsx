'use client';
import {useEffect,useId,useRef,useState} from 'react';
import s from './network.module.css';

const names=['Audience','Personalize','Queue'];
export default function CampaignStory(){
 const root=useRef(null), id=useId();
 const [scene,setScene]=useState(0),[point,setPoint]=useState(false),[start,setStart]=useState(false),[manual,setManual]=useState(false);
 const [imported,setImported]=useState(false),[importCue,setImportCue]=useState(false);
 useEffect(()=>{
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');let onscreen=false;
  const sync=()=>setStart(onscreen&&!reduced.matches&&!document.hidden);
  const ob=new IntersectionObserver(([e])=>{onscreen=e.intersectionRatio>=.35;sync();},{threshold:.35});
  if(root.current)ob.observe(root.current);
  reduced.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
  return()=>{ob.disconnect();reduced.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync)};
 },[]);
 useEffect(()=>{
  if(!start||manual){setPoint(false);setImportCue(false);return;}
  setImportCue(false);
  if(scene===0)setImported(false);
  const aim=scene===0?setTimeout(()=>setImportCue(true),520):null;
  const importedAt=scene===0?setTimeout(()=>{setImportCue(false);setImported(true);},1340):null;
  const a=setTimeout(()=>setPoint(true),2900);
  const b=setTimeout(()=>{setPoint(false);setScene(v=>(v+1)%3);},3700);
  return()=>{clearTimeout(a);clearTimeout(b);clearTimeout(aim);clearTimeout(importedAt);};
 },[scene,start,manual]);
 const choose=i=>{setPoint(false);setImportCue(false);setManual(true);if(i===0)setImported(false);setScene(i);};
 return <section className={s.demo} ref={root} id="campaign" aria-label="Sample hiring outreach campaign" data-network-story={scene}>
  <div className={s.chrome}><span><i/><i/><i/> Campaign builder</span><b>SAMPLE CAMPAIGN</b></div>
  <div className={s.demoBody}><div className={s.demoTop}><span>SOFTWARE ENGINEER</span><h2>Reach the hiring team</h2></div>
   <div className={s.tabs} role="group" aria-label="Campaign demo views">
    {names.map((name,i)=><button type="button" aria-pressed={scene===i} aria-controls={id} onClick={()=>choose(i)} key={name}><small>0{i+1}</small>{name}
      {start&&!manual&&point&&(scene+1)%3===i&&<span className={s.cursor} aria-hidden="true"><svg width="24" height="26" viewBox="0 0 24 26"><path d="m3 3 16 12-8 1-3 8z" fill="#d7f96a" stroke="#184635" strokeWidth="1.8" strokeLinejoin="round"/></svg></span>}</button>)}
   </div>
   <div id={id} className={s.scene} key={scene}>
    {scene===0?<><div className={s.importTop}><p className={s.sceneLabel}>{imported?'Campaign list':'LinkedIn people results'}</p><button type="button" className={s.importButton} onClick={()=>{setManual(true);setImported(true);setImportCue(false);}} disabled={imported}>{imported?'✓ Added to list':'↓ Import to Crafture'}{start&&!manual&&importCue&&<span className={s.cursor} aria-hidden="true"><svg width="24" height="26" viewBox="0 0 24 26"><path d="m3 3 16 12-8 1-3 8z" fill="#d7f96a" stroke="#184635" strokeWidth="1.8" strokeLinejoin="round"/></svg></span>}</button></div><ul className={s.list}><li><i>AC</i><span><b>Aditya Chaudhary</b><small>Engineering manager</small></span><strong>{imported?'Added':'LinkedIn'}</strong></li><li><i>JR</i><span><b>Jordan Reed</b><small>Technical recruiter</small></span><strong>{imported?'Added':'LinkedIn'}</strong></li></ul></>:scene===1?<><p className={s.sceneLabel}>LinkedIn connection note</p><blockquote>Hi <mark>Aditya</mark>, I saw your team is hiring a frontend engineer. I recently fixed a signup flow in React and added regression tests. I’d love to learn what your team looks for.</blockquote><p className={s.sceneHint}>Preview the profile name and note before you start.</p></>:<><p className={s.sceneLabel}>Plan the next steps</p><ol className={s.sequence}><li><b>LinkedIn</b><span>Send connection note</span></li><li><b>Wait</b><span>Give them time to respond</span></li><li><b>Gmail</b><span>Follow up if appropriate</span></li></ol></>}
    <p className={s.sample}>Illustrative demo. Nothing is sent.</p>
   </div>
  </div>
 </section>;
}
