'use client';
import {useState} from 'react';
import {useNetworkScene} from './useNetworkScene';
import s from './network.module.css';

export default function SettingsDemo() {
 const [selected,setBeat]=useState(2),[manual,setManual]=useState(false);
 const {ref,scene,playing,timeline}=useNetworkScene(3,manual);
 const beat=playing?scene.beat:selected;
  return <section ref={ref} className={s.settingsDemo} aria-label="Sample campaign settings" data-settings-beat={beat}>{timeline}
  <header><b>Settings</b><small>SAMPLE SETUP</small></header>
  <div className={s.settingsTabs} role="group" aria-label="Settings demo views">
   <button type="button" aria-pressed={beat!==2} onClick={()=>{setManual(true);setBeat(1);}}>Account activity</button><button type="button" aria-pressed={beat===2} onClick={()=>{setManual(true);setBeat(2);}}>Integrations</button>
  </div>
  {beat===2?<div key="integrations" className={s.settingsScene} data-scene-hit={playing&&scene.hit}><span>OPTIONAL CONNECTIONS</span><b>Choose what you need</b><ul><li>Gmail <small>Ready to connect</small></li><li>Google Drive backup <small>Optional</small></li><li>Telegram / AI provider <small>Optional</small></li></ul></div>:
  <div key={beat} className={s.settingsScene} data-scene-hit={playing&&scene.hit}><span>ACCOUNT ACTIVITY</span><b>{beat===0?'Set your time zone':'Select working days'}</b><ul><li>Time zone <small>{playing&&beat===0&&!scene.commit?'Choose time zone':'Eastern Time'}</small></li><li>Working days <small>{playing&&beat===1&&!scene.commit?'Choose days':'Monday to Friday'}</small></li><li>Daily limits <small>Set by you</small></li></ul></div>}
 </section>;
}
