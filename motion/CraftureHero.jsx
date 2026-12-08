import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Easing} from 'remotion';

const marks = [
  {x: 135, y: 226, label: 'APPLICATIONS', title: 'Sent, then silence', detail: 'Find where it stalls', icon: '01'},
  {x: 342, y: 147, label: 'CAREER GPS', title: 'Show where you used SQL', detail: 'Add one real project bullet', icon: '02'},
  {x: 528, y: 254, label: 'NETWORKER', title: 'A personal note', detail: 'Ready to review', icon: '03'},
];
const route = 'M -30 312 C 63 312 76 257 135 226 S 250 194 342 147 S 473 292 528 254 S 649 171 764 172';

export const CraftureHero = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const ease = Easing.out(Easing.cubic);
  const val = (a,b) => interpolate(frame,[a,b],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:ease});
  const end = interpolate(frame,[durationInFrames-15,durationInFrames-1],[1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  return <AbsoluteFill style={{background:'#102b25',alignItems:'center',justifyContent:'center',fontFamily:'Arial,sans-serif'}}>
    <svg viewBox="0 0 720 420" width="100%" height="100%" role="presentation">
      <defs>
        <linearGradient id="surface" x2="100%" y2="100%" gradientUnits="objectBoundingBox"><stop stopColor="#102b25"/><stop offset=".7" stopColor="#145440"/><stop offset="1" stopColor="#101e31"/></linearGradient>
        <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#92ecc1" strokeOpacity=".16"/></pattern>
        <linearGradient id="line"><stop stopColor="#5effc0"/><stop offset=".55" stopColor="#cbff65"/><stop offset="1" stopColor="#ffb777"/></linearGradient>
        <radialGradient id="light"><stop stopColor="#4cff9e" stopOpacity=".24"/><stop offset="1" stopColor="#4cff9e" stopOpacity="0"/></radialGradient>
      </defs>
      <rect width="720" height="420" fill="url(#surface)"/>
      <rect width="720" height="420" fill="url(#grid)"/>
      <ellipse cx={128+425*val(0,135)} cy="220" rx="250" ry="180" fill="url(#light)"/>
      <text x="36" y="42" fill="#ebfff1" fontSize="16" fontWeight="700" letterSpacing="2">THE JOB SEARCH, IN FOCUS</text>
      <text x="683" y="42" textAnchor="end" fill="#a8efd0" fontSize="15">Sample journey</text>
      <path d={route} fill="none" stroke="#cbffed" strokeOpacity=".23" strokeWidth="2" strokeDasharray="3 8"/>
      <path d={route} pathLength="1" fill="none" stroke="url(#line)" strokeWidth="5" strokeLinecap="round" strokeDasharray="1" strokeDashoffset={1-val(9,149)} opacity={end}/>
      {marks.map((item,i)=>{
        const f=val(10+i*44,34+i*44);
        const x=[54,255,477][i], y=[248,55,273][i];
        return <g key={item.label} opacity={f*end}>
          <circle cx={item.x} cy={item.y} r={13+3*Math.sin(frame*.11-i)} fill="#c9ff75" opacity=".21"/>
          <circle cx={item.x} cy={item.y} r="6" fill="#d5ff83"/>
          <g transform={'translate('+x+','+(y+15*(1-f))+')'}>
            <rect x="0" y="5" width={i===1?228:190} height="88" rx="13" fill="#09281d" opacity=".48"/>
            <rect width={i===1?228:190} height="88" rx="13" fill={i===1?'#e6ffcb':'#f2fff6'}/>
            <text x="16" y="24" fill="#175b44" fontSize="13" fontWeight="700" letterSpacing="1">{item.label}</text>
            <text x="16" y="48" fill="#122d26" fontSize="17" fontWeight="700">{item.title}</text>
            <text x="16" y="70" fill="#31594c" fontSize="14">{item.detail}</text>
            <text x={i===1?210:172} textAnchor="end" y="24" fill="#226a4c" fontSize="15">{item.icon}</text>
          </g>
        </g>;
      })}
      <text x="36" y="393" fill="#d5ffed" fontSize="14" letterSpacing="1">FIND THE GAP. MAKE THE NEXT MOVE.</text>
    </svg>
  </AbsoluteFill>;
};
