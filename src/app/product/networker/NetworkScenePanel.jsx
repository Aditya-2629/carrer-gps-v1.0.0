'use client';
import {useNetworkScene} from './useNetworkScene';
import s from './network.module.css';

const content={
 queue:{label:'Campaign queue',beats:[
  ['LinkedIn step','Connection note','Waiting for acceptance','Open Queue'],
  ['Gmail step','Follow-up email','Scheduled','Review follow-up'],
  ['Account activity','Next run','Within working hours','Check schedule'],
 ]},
 replies:{label:'Reply playbook',beats:[
  ['Incoming reply','Can you share your resume?','Recruiter response','Open reply'],
  ['Playbook match','Resume request','Saved template','Find a template'],
  ['Draft reply','Thanks for reaching out. Happy to share my resume.','Draft ready · Not sent','Use template'],
 ]},
 privacy:{label:'Where your data lives',beats:[
  ['Browser extension','Campaign list','Saved in this browser by default','Save list'],
  ['LinkedIn','Your existing Chrome session','No separate extension sign-in','Open LinkedIn'],
  ['Integrations','Drive backup, Telegram and AI','Optional · Only when connected','Review settings'],
 ]},
};
export default function NetworkScenePanel({kind}){
 const data=content[kind],{ref,playing,scene,timeline}=useNetworkScene(data.beats.length);
 const [label,title,result,action]=data.beats[scene.beat];
 return <section ref={ref} className={s.visualPanel} aria-label={data.label+' example'} data-motion-kind={kind} data-motion-beat={playing?scene.beat:-1} data-scene-hit={playing&&scene.hit}>
  {timeline}<header><b>{data.label}</b><small>SAMPLE VIEW</small></header>
  <div className={s.visualBody} key={scene.beat}>
   <p className={s.wfLabel}>{label}</p><h3>{title}</h3><div className={s.sceneAction}>{scene.commit?'✓ '+result:action}
    {playing&&scene.cue&&<i className={s.wfPointer} data-hit={scene.hit} aria-hidden="true"><svg width="21" height="24" viewBox="0 0 24 26"><path d="m3 3 16 12-8 1-3 8z" fill="#d7f96a" stroke="#184635" strokeWidth="1.8" strokeLinejoin="round"/></svg></i>}
   </div>
  </div>
 </section>;
}
