'use client';
import { useId, useRef, useState } from 'react';
import s from './career-gps.module.css';

const labels = ['Overview', 'Resume Lab', 'LinkedIn Studio'];
const stages = [['Applications','6,000',100],['Recruiter screens','25',100],['Technical rounds','0',0]];

export default function Report() {
  const [active,setActive] = useState(0);
  const id = useId(), tabs = useRef([]);
  function move(e) {
    const keys = {ArrowRight:(active+1)%3,ArrowLeft:(active+2)%3,Home:0,End:2};
    const next = keys[e.key];
    if (typeof next !== 'number') return;
    e.preventDefault();setActive(next);tabs.current[next]?.focus();
  }
  return <section className={s.report} id="report" aria-label="Interactive sample Career GPS report">
    <div className={s.reportBar}><span><b aria-hidden="true">↗</b> Career GPS <small>Report</small></span><strong>SAMPLE</strong></div>
    <div className={s.tabs} role="tablist" aria-label="Report views" onKeyDown={move}>
      {labels.map((t,i)=><button ref={el => {tabs.current[i]=el;}} key={t} id={id+'-t'+i} type="button" role="tab" tabIndex={active===i?0:-1} aria-selected={active===i} aria-controls={id+'-panel'} onClick={()=>setActive(i)}>{t}</button>)}
    </div>
    <div className={s.panel} id={id+'-panel'} role="tabpanel" aria-labelledby={id+'-t'+active} tabIndex={0}>
      <div key={active} className={s.content}>
        <div className={s.reportMeta}><span>Example candidate</span><span>Data Analyst · U.S.</span></div>
        {active===0 ? <>
          <h2>Where progress stalled</h2><p className={s.caption}>Last 90 days · illustrative example</p>
          <ul className={s.funnel}>{stages.map(([label,value,width],i)=><li key={label} data-blocked={i===2}><span>{label}</span><strong>{value}</strong><i aria-hidden="true" style={{'--fill':width+'%'}} /></li>)}</ul>
          <div className={s.finding}><span aria-hidden="true">↳</span><div><b>First fix: the recruiter screen</b><p>Practice a 60-second answer that ties one real SQL project to the target role.</p></div></div>
        </> : active===1 ? <>
          <h2>Show the skill in action</h2><p className={s.caption}>SQL is listed, but the resume doesn’t show where it was used.</p>
          <div className={s.evidence}><div><small>BEFORE</small><p>Helped with weekly reporting.</p></div><div><small>STAR REWRITE · SAMPLE</small><p>Used <mark>SQL to reconcile order data</mark> and flag discrepancies before the weekly operations review.</p></div></div>
          <div className={s.finding}><span aria-hidden="true">↳</span><div><b>What changed</b><p>The rewrite makes the candidate’s existing work visible without adding a claim or a number.</p></div></div>
        </> : <>
          <h2>Make the target role obvious</h2><p className={s.caption}>Headline and About suggestions grounded in the candidate’s work.</p>
          <div className={s.evidence}><div><small>HEADLINE · EXAMPLE</small><p>Data Analyst | SQL and Operations Reporting</p></div><div><small>ABOUT · OPENING</small><p>I use SQL to turn order data into weekly reporting that helps operations teams spot discrepancies.</p></div></div>
        </>}
      </div>
    </div>
  </section>;
}
