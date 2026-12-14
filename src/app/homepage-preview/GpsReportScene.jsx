import Icon from './PunchIcon';
import s from './punch.module.css';

const tabs=['Overview & Action Plan','Resume Lab','LinkedIn Studio'];

export default function GpsReportScene({part=0,enter=1}){
  return <div className={s.gpsReport} data-demo="gps" data-report-stage={part}>
    <header className={s.gpsBar}><span>Career GPS report</span></header>
    <div className={s.gpsTabs}>{tabs.map((t,i)=><span key={t} data-motion-cue={i} data-current={i===part}>{t}</span>)}</div>
    <div className={s.gpsPane} style={{opacity:.52+enter*.48,transform:enter<1?'translateX('+((part===2?-1:1)*21*(1-enter))+'px)':undefined,clipPath:enter<1?'inset(0 '+(part===2?0:56*(1-enter))+'% 0 '+(part===2?56*(1-enter):0)+'%)':undefined}}>
      {part===0?<><div className={s.gpsFunnel} aria-label="90-day example for a Healthcare Business Analyst">
        <div><strong>6,000</strong><small>Applications</small></div><div><strong>25</strong><small>Recruiter screens</small></div><div data-blocked="true"><strong>0</strong><small>Technical rounds</small></div>
      </div><div className={s.gpsInsight} data-blocked="true"><Icon type="target"/><div><small>Where you’re stuck</small><strong>Screening to technical rounds</strong></div></div>
      <div className={s.gpsInsight}><Icon type="right"/><div><small>7-day action plan</small><strong>Practice a focused 60-second intro.</strong></div></div></>:null}
      {part===1?<><div className={s.gpsInsight} data-blocked="true"><Icon type="find"/><div><small>Evidence check</small><strong>Data governance is listed but not shown in the work.</strong></div></div>
      <div className={s.gpsDiff}><p><small>Before</small> Worked on reporting.</p><p><small>STAR rewrite</small> Built Tableau reports to compare claims by region.</p></div>
      <p className={s.gpsHint}>Use relevant market keywords only when your work supports them.</p></>:null}
      {part===2?<><div className={s.gpsInsight}><Icon type="target"/><div><small>Target role</small><strong>Healthcare Business Analyst</strong></div></div>
      <div className={s.gpsInsight}><Icon type="resume"/><div><small>Profile suggestions</small><strong>Headline and About options based on your actual work.</strong></div></div>
      <div className={s.gpsInsight}><Icon type="right"/><div><small>Continue your plan</small><strong>Use your 30/60/90-day roadmap.</strong></div></div></>:null}
    </div>
  </div>;
}
