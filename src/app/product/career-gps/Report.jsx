'use client';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import careerLogo from '../../../../public/assets/images/crafture-gps-logo.jpg';
import s from './career-gps.module.css';
import heroStyles from './report-hero.module.css';

const ReportTimeline=dynamic(()=>import('./ReportTimeline'),{ssr:false});
const ReportHeroTimeline = dynamic(() => import('./ReportHeroTimeline'), {ssr:false});
const labels = ['Overview', 'Resume Lab', 'LinkedIn Studio'];
const stages = [['Applications','6,000',100],['Recruiter screens','25',100],['Technical rounds','0',0]];

export default function Report({detailed=false}) {
  const [active,setActive] = useState(0);
  const id = useId(), tabs = useRef([]), frame = useRef(null);
  const [paused,setPaused] = useState(false);
  const [visible,setVisible] = useState(false), [reduced,setReduced] = useState(true);
  const [focusInside,setFocusInside] = useState(false);
  const [hovering,setHovering] = useState(false);
  const [manualHold,setManualHold] = useState(false);
  const resumeTimer = useRef(null);
  const [heroScene,setHeroScene] = useState(null);
  const [introReady,setIntroReady] = useState(false);
  const [pageVisible,setPageVisible] = useState(true);
  const [loopScene,setLoopScene] = useState({active:0,cursor:-1,click:false});
  const allowMotion = visible && pageVisible && !reduced && !paused && !focusInside;
  const heroPlaying = !detailed && introReady && allowMotion && !hovering && !manualHold;
  const showHeroTimeline = !detailed && !reduced && !paused && (heroPlaying || heroScene !== null);
  const phase = detailed || reduced || paused || manualHold || focusInside || hovering ? 4 : (heroScene?.phase ?? 4);
  const onHeroScene = useCallback(scene => {setHeroScene(scene);setActive(scene.active);}, []);
  const onLoopScene = useCallback(scene=>{setLoopScene(scene);setActive(scene.active);},[]);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotion = () => setReduced(mq.matches);
    const onVisibility = () => setPageVisible(!document.hidden);
    onMotion();onVisibility();
    mq.addEventListener('change',onMotion);
    document.addEventListener('visibilitychange',onVisibility);
    const intro = frame.current?.closest('[data-crafture-home-content]');
    const onIntro = () => setIntroReady(!intro?.hasAttribute('inert'));
    onIntro();
    const introObserver = new MutationObserver(onIntro);
    if (!detailed && intro) introObserver.observe(intro, {attributes:true,attributeFilter:['inert']});
    const cutoff = detailed ? .35 : .22;
    const observe = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= cutoff), {threshold:cutoff});
    if(frame.current) observe.observe(frame.current);
    return () => {observe.disconnect();introObserver.disconnect();mq.removeEventListener('change',onMotion);document.removeEventListener('visibilitychange',onVisibility);};
  },[detailed]);
  useEffect(() => {
    if (detailed) return;
    const releaseOutside = e => {
      if (frame.current?.contains(e.target)) return;
      window.clearTimeout(resumeTimer.current);
      setManualHold(false);
    };
    document.addEventListener('pointerdown', releaseOutside, true);
    return () => {
      window.clearTimeout(resumeTimer.current);
      document.removeEventListener('pointerdown', releaseOutside, true);
    };
  }, [detailed]);
  function holdTour(ms = 5000) {
    window.clearTimeout(resumeTimer.current);
    setManualHold(true);
    resumeTimer.current = window.setTimeout(() => setManualHold(false), ms);
  }
  function select(index) {
    if (detailed) setPaused(true);
    else holdTour();
    setActive(index);
  }
  const cue = detailed ? (allowMotion ? loopScene.cursor : -1) : (heroPlaying ? (heroScene?.cursor ?? -1) : -1);
  const click = detailed ? allowMotion && loopScene.click : heroPlaying && Boolean(heroScene?.click);
  function move(e) {
    const keys = {ArrowRight:(active+1)%3,ArrowLeft:(active+2)%3,Home:0,End:2};
    const next = keys[e.key];
    if (typeof next !== 'number') return;
    e.preventDefault();select(next);tabs.current[next]?.focus();
  }
  return <section className={detailed?s.report+" "+s.fullReport:s.report} id={detailed?"full-example":"report"} ref={frame} aria-label="Interactive sample Career GPS report" data-hero-phase={detailed ? undefined : phase} onPointerEnter={e=>{if(!detailed&&e.pointerType==='mouse')setHovering(true);}}
    onPointerLeave={e=>{if(!detailed&&e.pointerType==='mouse'){setHovering(false);if(manualHold)holdTour(1200);}}}
    onFocus={e=>{if(detailed&&e.target===e.currentTarget)return;if(detailed||e.target.matches(':focus-visible'))setFocusInside(true);}} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocusInside(false);}}>
    {showHeroTimeline && <ReportHeroTimeline playing={heroPlaying} onScene={onHeroScene} />}
    {detailed && visible && !reduced && !paused && <ReportTimeline playing={allowMotion} onScene={onLoopScene} />}
    <div className={s.reportBar}><span><Image src={careerLogo} alt="" width={25} height={25} style={{objectFit:"contain",borderRadius:6,verticalAlign:"middle",marginRight:4}} /> Career GPS <small>Report</small></span></div>
    <div className={s.tabs} role="tablist" aria-label="Report views" onKeyDown={move}>
      {labels.map((t,i)=><button ref={el => {tabs.current[i]=el;}} key={t} id={id+'-t'+i} type="button" role="tab" tabIndex={active===i?0:-1} aria-selected={active===i} aria-controls={id+'-panel'} data-cue={cue===i} data-click={click&&cue===i} onClick={()=>select(i)}>{t}{cue===i&&<i className={s.clickCue} aria-hidden="true"><svg viewBox="0 0 24 25" width="20" height="20"><path d="m3 2 16 11-8 1-3 8Z" fill="#daf982" stroke="#18392a" strokeWidth="1.6" strokeLinejoin="round"/></svg></i>}</button>)}
    </div>
    <div className={s.panel} data-report-push={detailed&&click} id={id+'-panel'} role="tabpanel" aria-labelledby={id+'-t'+active} tabIndex={0}>
      <div key={active} className={s.content} data-story-beat={active}>
        <div className={s.reportMeta}><span>Example candidate</span><span>{detailed?'Software Engineer · USA':'Data Analyst · USA'}</span></div>
        {active===0 ? <>
          <h2>{detailed?'Your first week, then the roadmap':'Where progress stalled'}</h2><p className={s.caption}>{detailed?'Example priority: explain how you fixed a broken React signup flow.':'Activity over the last 90 days'}</p>
          {detailed ? <ol className={s.deepRoadmap}><li><b>Next 7 days</b><span>Write, practice and record a 60-second project story.</span></li><li><b>30 days</b><span>Use it in screens and note the follow-up questions.</span></li><li><b>60 days</b><span>Strengthen skill evidence for recurring role requirements.</span></li><li><b>90 days</b><span>Check where applications are progressing and adjust.</span></li></ol> : <ul className={s.funnel+' '+heroStyles.funnel}>{stages.map(([label,value,width],i)=><li key={label} data-entered={phase>=i} data-blocked={i===2&&phase>=3} data-stalled={i===2&&phase>=3}><span>{label}</span><strong>{value}</strong><i aria-hidden="true" style={{'--fill':width+'%'}} /></li>)}</ul>}
          <div className={detailed?s.finding:s.finding+' '+heroStyles.action} data-recommendation={detailed ? undefined : phase>=4}><span aria-hidden="true">↳</span><div><b>{detailed?'First fix: the recruiter screen':'Fix this first: the recruiter screen'}</b><p>{detailed?'Practice a 60-second answer: how you found the signup bug, fixed it and verified the change.':'Practice a 60-second answer that ties one real SQL project to the target role.'}</p></div></div>
        </> : active===1 ? <>
          <h2>Show the skill in action</h2><p className={s.caption}>{detailed?'React is listed, but the resume doesn’t show what the candidate built or fixed.':'SQL is listed, but the resume doesn’t show where it was used.'}</p>{detailed&&<dl className={s.matchList}><div><dt>What employers in the USA ask for</dt><dd>React, debugging and test coverage</dd></div><div><dt>What the resume shows</dt><dd>React listed; no project evidence</dd></div><div><dt>What the candidate confirms</dt><dd>Fixed a signup form that cleared inputs after a failed request</dd></div></dl>}
          <div className={s.evidence}><div><small>BEFORE</small><p>{detailed?'Worked on frontend features.':'Helped with weekly reporting.'}</p></div><div><small>STAR REWRITE</small>{detailed?<p><mark>Fixed a React signup flow</mark> that dropped form inputs on errors, and added a regression test for failed requests.</p>:<p>Used <mark>SQL to reconcile order data</mark> and flag discrepancies before the weekly operations review.</p>}</div></div>
          <div className={s.finding}><span aria-hidden="true">↳</span><div><b>What changed</b><p>The rewrite makes the candidate’s existing work visible without adding a claim or a number.</p></div></div>
        </> : <>
          <h2>Make the target role obvious</h2><p className={s.caption}>Headline and About suggestions grounded in the candidate’s work.</p>{detailed&&<div className={s.finding}><span aria-hidden="true">↳</span><div><b>What the review found</b><p>The resume shows React debugging and testing, but neither appears in the current profile.</p></div></div>}
          <div className={s.evidence}><div><small>BEFORE · GENERIC HEADLINE</small><p>Open to work | Searching for new opportunities</p></div><div><small>AFTER · FOCUSED HEADLINE</small><p>{detailed?'Software Engineer | React, TypeScript and Testing':'Data Analyst | SQL and Operations Reporting'}</p></div><div><small>ABOUT · OPENING</small><p>{detailed?'I build and debug React interfaces, with tests that catch regressions in flows like signup.':'I use SQL to turn order data into weekly reporting that helps operations teams spot discrepancies.'}</p></div></div>
        </>}
      </div>
    </div>
  </section>;
}
