'use client';

import {useEffect,useRef,useState} from 'react';
import {Player} from '@remotion/player';
import {Easing,interpolate,useCurrentFrame} from 'remotion';
import styles from './search-comparison.module.css';

const fps=30;
const beat=150;
const beats=[
  {id:'roles', label:'Find jobs', before:'Same job title', after:'Pick the work that fits', note:'Compare responsibilities, not just titles.'},
  {id:'resume', label:'Apply', before:'Relevant work buried', after:'Proof up front', note:'Career GPS shows what to fix before you apply.'},
  {id:'outreach', label:'Reach out', before:'A note left unsent', after:'Campaign launched', note:'Networker sends your LinkedIn message to the contacts you select.'},
];
const green='#15803d', ink='#18352a', mist='#dfecdf', paper='#fffef8', soft='#9eb5a3';

function Paper({x,y,w=106,h=112,fill=paper}){
  return <rect x={x} y={y} width={w} height={h} rx="7" fill={fill} stroke={soft}/>;
}
function Bars({x,y,width=62,fill='#bfc8b9'}){
  return <g fill={fill}><rect x={x} y={y} width={width} height="4" rx="2"/><rect x={x} y={y+10} width={width*.74} height="4" rx="2"/></g>;
}
function Check({x,y,opacity=1}){
  return <g opacity={opacity}><circle cx={x} cy={y} r="12" fill={green}/><path d={`M${x-4} ${y}l3 3 5-6`} fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></g>;
}
function Props({id,after,motion}){
  const p=after?motion:0;
  return <svg aria-hidden="true" viewBox="0 0 186 145" fill="none">
    <rect x="6" y="5" width="174" height="135" rx="12" fill={after?'#eff6ea':'#eee9de'}/>
    <path d="M28 125h130" stroke={after?'#c7dfc3':'#d4ccbb'} strokeDasharray="3 6"/>
    {id==='roles'&&<>
      <g opacity={1-p*.48} transform={`translate(${-p*9} ${p*8}) rotate(-12 83 68)`}>
        <Paper x="36" y="28" w="84" h="90"/><Bars x={47} y={51} width={55}/><Bars x={47} y={78} width={56}/>
      </g>
      <g transform={`translate(${-p*22} ${-p*10}) rotate(${9*(1-p)} 117 77)`}>
        <Paper x="74" y="39" w="81" h="90"/>
        <rect x="86" y="53" width="57" height="5" rx="2" fill={ink}/><Bars x={86} y={72} width={54}/>
        <rect x="84" y="96" width="60" height="12" rx="3" fill={mist} opacity={p}/>
        <path d="M89 102h48" stroke={green} strokeWidth="2" opacity={p}/>
      </g>
      {after&&<Check x={137} y={112} opacity={p}/>}
    </>}
    {id==='resume'&&<>
      <Paper x="43" y="18" w="101" h="112"/>
      <rect x="57" y="32" width="50" height="6" rx="2" fill={ink}/>
      <Bars x={57} y={55} width={67} fill={soft}/>
      <Bars x={57} y={77} width={58}/>
      <g transform={`translate(${p*7} ${-p*60})`}>
        <rect x="54" y="104" width="78" height="13" rx="3" fill={after?mist:'#dfddd2'}/>
        <path d="M60 110h62" stroke={after?green:soft} strokeWidth="3" strokeLinecap="round"/>
      </g>
      {after&&<Check x={140} y={44} opacity={p}/>}
    </>}
    {id==='outreach'&&<>
      <Paper x="33" y="20" w="114" h="104"/>
      {[0,1].map(i=><g key={i} opacity={after?1:.62}>
        <circle cx={50} cy={40+i*20} r="6" fill={mist}/>
        <path d={`M62 ${40+i*20}h48`} stroke={soft} strokeWidth="4" strokeLinecap="round"/>
        {after&&<path d={`M118 ${39+i*20}l3 3 6-7`} stroke={green} strokeWidth="2" opacity={p}/>}
      </g>)}
      <g transform={`translate(${24*p} ${-13*p})`}>
        <rect x="48" y="79" width="57" height="32" rx="5" fill={after?mist:'#e7e2d8'} stroke={soft}/>
        <path d="m50 82 26 16 27-16" stroke={after?green:soft} strokeWidth="2" strokeLinejoin="round"/>
      </g>
      {after&&<Check x={145} y={104} opacity={p}/>}
    </>}
  </svg>;
}
function Scene({index,progress=1}){
  const b=beats[index];
  return <div className={styles.scene} data-scene={b.id}>
    <div className={styles.side}><span>Before</span><Props id={b.id} after={false} motion={0}/><strong>{b.before}</strong></div>
    <div className={styles.side} data-after><span>With Crafture</span><Props id={b.id} after motion={progress}/><strong>{b.after}</strong></div>
  </div>;
}
function Motion(){
  const frame=useCurrentFrame();
  const index=Math.floor(frame/beat);
  const progress=interpolate(frame%beat,[8,46],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
  return <Scene index={index} progress={progress}/>;
}

export default function SearchComparison(){
  const root=useRef(null), stage=useRef(null), player=useRef(null);
  const [size,setSize]=useState(null);
  const [enabled,setEnabled]=useState(false);
  const [visible,setVisible]=useState(false);
  const [index,setIndex]=useState(0);
  const [manual,setManual]=useState(false);
  useEffect(()=>{
    const reduce=matchMedia('(prefers-reduced-motion: reduce)');
    let onscreen=false;
    const refresh=()=>{
      const can=!reduce.matches&&!navigator.connection?.saveData;
      setEnabled(can);
      setVisible(can&&onscreen&&!document.hidden&&!document.querySelector('[data-crafture-intro]'));
    };
    refresh();
    const io=new IntersectionObserver(([entry])=>{onscreen=entry.isIntersecting;refresh()},{threshold:.3});
    const ro=new ResizeObserver(([{contentRect:r}])=>setSize({width:Math.round(r.width),height:Math.round(r.height)}));
    io.observe(root.current);ro.observe(stage.current);
    reduce.addEventListener('change',refresh);
    document.addEventListener('visibilitychange',refresh);
    window.addEventListener('crafture:intro-end',refresh);
    return ()=>{io.disconnect();ro.disconnect();reduce.removeEventListener('change',refresh);document.removeEventListener('visibilitychange',refresh);window.removeEventListener('crafture:intro-end',refresh)};
  },[]);
  const hasPlayer=Boolean(enabled&&size?.width>0&&size?.height>0);
  useEffect(()=>{
    if(!hasPlayer||!player.current)return;
    const instance=player.current;
    const step=({detail})=>setIndex(Math.floor(detail.frame/beat));
    instance.addEventListener('frameupdate',step);
    return ()=>instance.removeEventListener('frameupdate',step);
  },[hasPlayer]);
  useEffect(()=>{
    if(hasPlayer&&visible&&!manual)player.current?.play();
    else player.current?.pause();
  },[hasPlayer,visible,manual]);
  function choose(next){
    setManual(true);setIndex(next);
    player.current?.pause();player.current?.seekTo(next*beat+54);
  }
  return <section className={styles.section} id="beforeafter" aria-labelledby="compare-title" ref={root}>
    <div className={styles.wrap}>
      <header className={styles.header}><p>BEFORE &amp; AFTER</p><h2 id="compare-title">Less guesswork. <em>A clearer next step.</em></h2></header>
      <figure className={styles.demo}>
        <div className={styles.stage} ref={stage} aria-hidden="true">
          {hasPlayer?<Player ref={player} component={Motion} durationInFrames={beats.length*beat}
            fps={fps} compositionWidth={size.width} compositionHeight={size.height}
            loop controls={false} clickToPlay={false} doubleClickToFullscreen={false}
            spaceKeyToPlayOrPause={false} initiallyMuted style={{width:'100%',height:'100%'}}/>:<Scene index={index}/>}
        </div>
        <figcaption id="job-flow-caption" className={styles.caption} aria-live={manual?'polite':undefined}>
          <span className={styles.sr}>Before: {beats[index].before}. With Crafture: {beats[index].after}. </span>{beats[index].note}
        </figcaption>
        <div className={styles.controls} role="group" aria-label="Comparison steps">
          {beats.map(({id,label},i)=><button key={id} type="button" aria-pressed={index===i} aria-controls="job-flow-caption" onClick={()=>choose(i)}>{label}</button>)}
        </div>
      </figure>
    </div>
  </section>;
}
