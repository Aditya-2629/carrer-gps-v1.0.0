'use client';
import {useEffect,useRef,useState} from 'react';
import {Player} from '@remotion/player';
import {Easing,interpolate,useCurrentFrame} from 'remotion';
import styles from './preview.module.css';

const FPS=30, FRAMES=136;
const ease=Easing.bezier(.22,1,.36,1);
const progress=(f,a,b)=>interpolate(f,[a,b],[0,1],{easing:ease,extrapolateLeft:'clamp',extrapolateRight:'clamp'});

function Desk({frame,wide=true}){
  const p=progress(frame,0,52), q=progress(frame,18,74), r=progress(frame,54,120);
  const paint='#115e43', ink='#122921', soft='#edf8f0';
  return <svg viewBox={wide?'0 0 960 380':'190 0 585 380'} width="100%" height="100%" aria-hidden="true">
    <defs><filter id="paper-shadow" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="13" stdDeviation="15" floodColor="#12422e" floodOpacity=".12"/></filter></defs>
    <path d="M222 315H741" stroke="#dcece1"/>
    <g opacity={.33+.67*p} transform={'translate('+(305-36*(1-p))+' '+(133+31*(1-p))+') rotate('+(-13+6*p)+' 118 90)'} filter="url(#paper-shadow)">
      <rect width="235" height="171" rx="6" fill="#f6faf7" stroke="#bad5c6" strokeWidth="2"/>
      <text x="21" y="43" fill={paint} fontSize="19" fontWeight="700" fontFamily="Arial">Job search</text>
      <path d="M22 70h126m-126 18h103m-103 18h127m-127 20h88" stroke="#c2d4ca" strokeWidth="6" strokeLinecap="round"/>
    </g>
    <g opacity={.45+.55*q} transform={'translate('+(379-21*(1-q))+' '+(58+25*(1-q))+') rotate('+(8+8*(1-q))+' 112 133)'} filter="url(#paper-shadow)">
      <rect width="228" height="245" rx="7" fill="#fff" stroke="#bed7c9" strokeWidth="2"/>
      <circle cx="32" cy="34" r="14" fill={soft}/><path d="M26 34l4 4 8-9" fill="none" stroke={paint} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <text x="55" y="40" fill={ink} fontSize="19" fontWeight="700" fontFamily="Arial">My résumé</text>
      <path d="M25 77h161m-161 20h123m-123 47h150m-150 20h133m-133 18h103" stroke="#d5e2da" strokeWidth="6" strokeLinecap="round"/>
      <rect x="21" y="112" width={178*q} height="16" rx="3" fill="#d3f3ac"/>
      <path d="M28 120h142" stroke="#75a382" strokeWidth="3" strokeLinecap="round" opacity={q}/>
    </g>
    <g opacity={r} transform={'translate('+(523+28*(1-r))+' '+(187+18*(1-r))+') rotate('+(-5+5*(1-r))+' 100 48)'} filter="url(#paper-shadow)">
      <rect width="181" height="104" rx="7" fill="#d9f7b4"/>
      <text x="17" y="35" fill={paint} fontSize="14" fontWeight="700" letterSpacing="1" fontFamily="Arial">NEXT MOVE</text>
      <text x="17" y="66" fill={ink} fontSize="21" fontWeight="750" fontFamily="Arial">Show the work.</text>
      <path d="M19 81h107" stroke="#7bb456" strokeWidth="2" strokeLinecap="round"/>
    </g>
    <g opacity={r} transform="translate(675 110)">
      <path d="M0 20C0 7 7 0 20 0 7 0 0-7 0-20 0-7-7 0-20 0-7 0 0 7 0 20Z" fill="#efae51"/>
      <circle cx="27" cy="25" r="4" fill="#128761"/>
    </g>
  </svg>;
}
function Scene({wide}){return <Desk frame={useCurrentFrame()} wide={wide}/>;}

export default function BrandMotion(){
  const ref=useRef(null);
  const [animate,setAnimate]=useState(false);
  const [wide,setWide]=useState(true);
  useEffect(()=>{
    const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
    const small=window.matchMedia('(max-width: 640px)');
    const size=()=>setWide(!small.matches);size();
    const preference=()=>{if(reduce.matches)setAnimate(false)};
    small.addEventListener('change',size);
    reduce.addEventListener('change',preference);
    const start=()=>setAnimate(true);
    const observer=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting)return;
      if(!reduce.matches&&!navigator.connection?.saveData){
        if(document.querySelector('[data-crafture-intro]'))window.addEventListener('crafture:intro-end',start,{once:true});
        else start();
      }
      observer.disconnect();
    },{threshold:.25});
    if(ref.current)observer.observe(ref.current);
    return ()=>{small.removeEventListener('change',size);reduce.removeEventListener('change',preference);window.removeEventListener('crafture:intro-end',start);observer.disconnect()};
  },[]);
  return <div ref={ref} className={styles.brandStage} aria-hidden="true">
    {animate ? <Player component={Scene} inputProps={{wide}} durationInFrames={FRAMES} fps={FPS}
      compositionWidth={wide?960:585} compositionHeight={380} style={{width:'100%',height:'100%'}}
      autoPlay controls={false} clickToPlay={false} doubleClickToFullscreen={false} spaceKeyToPlayOrPause={false} initiallyMuted />
      : <Desk frame={FRAMES-1} wide={wide}/>}
  </div>;
}
