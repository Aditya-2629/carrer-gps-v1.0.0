'use client';
import {useEffect,useRef,useState} from 'react';
import s from './network.module.css';

export default function SettingsDemo() {
 const ref=useRef(null);
 const [beat,setBeat]=useState(2),[play,setPlay]=useState(false),[manual,setManual]=useState(false);
 useEffect(()=>{
   const reduce=matchMedia('(prefers-reduced-motion: reduce)');let inside=false;
   function sync(){setPlay(inside&&!reduce.matches&&!document.hidden);}
   const observer=new IntersectionObserver(([e])=>{inside=e.intersectionRatio>=.35;sync();},{threshold:.35});
   if(ref.current)observer.observe(ref.current);
   reduce.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
   return()=>{observer.disconnect();reduce.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync);};
 },[]);
 useEffect(()=>{
   if(!play||manual)return;
   setBeat(0);
   const timer=setInterval(()=>setBeat(i=>(i+1)%3),2100);
   return()=>clearInterval(timer);
 },[play,manual]);
 return <section ref={ref} className={s.settingsDemo} aria-label="Sample campaign settings" data-settings-beat={beat}>
  <header><b>Settings</b><small>SAMPLE SETUP</small></header>
  <div className={s.settingsTabs} role="group" aria-label="Settings demo views">
   <button type="button" aria-pressed={beat!==2} onClick={()=>{setManual(true);setBeat(1);}}>Account activity</button><button type="button" aria-pressed={beat===2} onClick={()=>{setManual(true);setBeat(2);}}>Integrations</button>
  </div>
  {beat===2?<div key="integrations" className={s.settingsScene}><span>OPTIONAL CONNECTIONS</span><b>Choose what you need</b><ul><li>Gmail <small>Ready to connect</small></li><li>Google Drive backup <small>Optional</small></li><li>Telegram / AI provider <small>Optional</small></li></ul></div>:
  <div key={beat} className={s.settingsScene}><span>ACCOUNT ACTIVITY</span><b>{beat===0?'Set your time zone':'Select working days'}</b><ul><li>Time zone <small>Eastern Time</small></li><li>Working days <small>Monday to Friday</small></li><li>Daily limits <small>Set by you</small></li></ul></div>}
 </section>;
}
