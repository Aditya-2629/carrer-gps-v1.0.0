'use client';
import { useEffect, useRef } from 'react';
import { Player } from '@remotion/player';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';

const ink='#14243a', green='#136749', mint='#e8f6ef', muted='#51647d', line='#dce7e4';
const easing=Easing.bezier(.2,.7,.2,1);
const stepFrames=110;
const stages=[
 {title:'Find your direction',name:'Career GPS',logo:'/assets/images/crafture-gps-logo.jpg',button:'Open priorities',confirmed:'Priority: strengthen your project example',before:[['Résumé','Skills and experience'],['LinkedIn','Profile and headline'],['Job search activity','Progress across stages']],after:[['Where progress slows','Recruiter screen'],['What to focus on','Show the work behind one skill']]},
 {title:'Keep outreach organized',name:'Crafture Network',logo:'/assets/images/crafture-network-logo.jpg',button:'View Queue',confirmed:'Next follow-up is easy to find',before:[['LinkedIn','Hiring manager outreach'],['Gmail','Follow-up message'],['Schedule','Working hours and limits']],after:[['LinkedIn note','Queued'],['Gmail follow-up','Next in Queue']]},
 {title:'Make your next move',name:'Your job search',button:'Review next steps',confirmed:'One clear next step',before:[['Starting a job hunt?','Check what to improve'],['Planning a switch?','Organize who to reach out to']],after:[['Career GPS','Know what to focus on'],['Crafture Network','Know who to follow up with']]},
];

function StoryScene(){
 const frame=useCurrentFrame(),index=Math.min(2,Math.floor(frame/stepFrames)),f=frame-index*stepFrames,step=stages[index],clicked=f>=49;
 const map=(a,b,x,y)=>interpolate(f,[a,b],[x,y],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing});
 const pointerX=map(19,47,553,119),pointerY=map(19,47,309,396);
 const travel=map(0,17,1,0), direction=index===1?-1:1;
 const progress=Math.min(1,(frame+1)/(stepFrames*3+44));
 return <AbsoluteFill data-about-beat={index} data-about-clicked={clicked} style={{fontFamily:'Inter, Arial, sans-serif',color:ink,background:'#edf6f2',padding:23,boxSizing:'border-box'}}>
   <div style={{height:44,display:'flex',alignItems:'center',justifyContent:'space-between',gap:16}}>
    <strong style={{fontSize:23,letterSpacing:-.6}}>Tools for your next career move</strong>
    <div aria-hidden="true" style={{fontSize:19,fontWeight:800,color:green}}>0{index+1} / 03</div>
   </div>
   <div style={{position:'relative',height:365,border:'1px solid '+line,borderRadius:16,background:'white',boxShadow:'0 10px 22px #14243a0b',padding:22,boxSizing:'border-box',opacity:1-.26*travel,transform:index===2?'translateY('+(18*travel)+'px)':'translateX('+(28*travel*direction)+'px)',clipPath:travel?(index===1?'inset(0 0 0 '+(36*travel)+'% round 16px)':'inset(0 '+(36*travel)+'% 0 0 round 16px)'):undefined}}>
    <div style={{display:'flex',alignItems:'center',gap:10,fontSize:20,fontWeight:800,color:green}}>
     {step.logo&&<img src={step.logo} alt="" width="33" height="33" style={{objectFit:'contain',borderRadius:8}}/>}{step.name}
    </div>
    <h2 style={{fontSize:32,lineHeight:1.12,letterSpacing:-.9,margin:'9px 0 16px',fontWeight:840}}>{step.title}</h2>
    <div style={{display:'grid',gap:7}}>
     {(clicked?step.after:step.before).map(([label,value],n)=><div key={label} style={{minHeight:43,boxSizing:'border-box',padding:'6px 11px',border:'1px solid '+line,borderRadius:8,background:clicked&&n===0?mint:'#f8fafc',display:'flex',alignItems:'center',justifyContent:'space-between',gap:12,opacity:clicked?map(49+n*5,63+n*5,.40,1):1,transform:clicked?'translateX('+map(49+n*5,63+n*5,19,0)+'px)':'none'}}>
       <strong style={{fontSize:17,lineHeight:1.2}}>{label}</strong><span style={{textAlign:'right',fontSize:15,color:muted,lineHeight:1.2}}>{value}</span>
     </div>)}
    </div>
    <div data-about-action style={{position:'absolute',left:22,bottom:20,minHeight:43,borderRadius:8,background:clicked?mint:'#28a879',color:clicked?green:'#09291e',padding:'11px 14px',boxSizing:'border-box',fontSize:17,fontWeight:800,transform:clicked?'translateY('+map(49,62,6,0)+'px)':'none'}}>{clicked?'✓ '+step.confirmed:step.button+' ↗'}</div>
   </div>
   <div style={{height:5,marginTop:16,background:'#d4e7df',borderRadius:8}}><div style={{width:(progress*100)+'%',height:'100%',background:'#28a879',borderRadius:8}}/></div>
   {f>=19&&f<76&&<div data-about-cursor style={{position:'absolute',left:pointerX,top:pointerY,opacity:map(19,26,0,1)*(1-map(65,76,0,1))}}>
    {f>=49&&f<64&&<i style={{position:'absolute',left:-13,top:-13,width:25,height:25,border:'2px solid #28a879',borderRadius:'50%',transform:'scale('+map(49,64,.65,2)+')',opacity:map(49,64,1,0)}}/>}
    <svg viewBox="0 0 26 32" width="29" height="35"><path d="m3 3 3 24 5-7 6 9 4-3-6-8 8-2z" fill="#d4f489" stroke="#14243a" strokeWidth="2.2" strokeLinejoin="round"/></svg>
   </div>}
 </AbsoluteFill>;
}

export default function AboutStoryPlayer({playing}){
 const player=useRef(null),ended=useRef(false);
 useEffect(()=>{const p=player.current;const done=()=>{ended.current=true;};p?.addEventListener("ended",done);return ()=>p?.removeEventListener("ended",done);},[]);
 useEffect(()=>{if(playing&&!ended.current)player.current?.play();else player.current?.pause();},[playing]);
 return <Player ref={player} component={StoryScene} durationInFrames={374} fps={30} compositionWidth={640} compositionHeight={475} autoPlay={playing} initiallyMuted numberOfSharedAudioTags={0} moveToBeginningWhenEnded={false} controls={false} clickToPlay={false} doubleClickToFullscreen={false} style={{width:'100%',display:'block'}} acknowledgeRemotionLicense />;
}
