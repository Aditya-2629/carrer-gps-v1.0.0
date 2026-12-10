'use client';
import React from 'react';
import {useCurrentFrame, interpolate, Easing, Img} from 'remotion';
const forest='#18382b', ink='#15382a', muted='#51685d', lime='#d3f05c', line='#dbe6d9', cream='#f7f8ee';
const networkLogo = '/assets/images/crafture-network-logo.jpg';
function NetworkLogo({size, radius, style}) {
 return <Img src={networkLogo} alt="" data-network-hero-logo style={{display:'block',width:size,height:size,borderRadius:radius,objectFit:'contain',...style}} />;
}
const shots=[
 {time:0,until:120,click:72,k:'01 / FIND',head:['Find your','people.'],desc:'Start with profiles that fit the role you’re targeting.',ui:'LinkedIn · People results',point:[535,364]},
 {time:120,until:252,click:95,k:'02 / IMPORT',head:['From search','to a list.'],desc:'Save the profiles you want to reach in a single list.',ui:'Prospects / Saved lists',point:[505,198]},
 {time:252,until:384,click:80,k:'03 / BUILD',head:['Turn the list','into a campaign.'],desc:'Choose that same list and build a repeatable sequence.',ui:'Campaign builder / Audience',point:[530,347]},
 {time:384,until:516,click:84,k:'04 / PERSONALIZE',head:['Make it','personal.'],desc:'Pair a LinkedIn introduction with a Gmail follow-up.',ui:'Campaign builder / Sequence',point:[517,347]},
 {time:516,until:684,click:82,k:'05 / SCHEDULE',head:['Run it on','your schedule.'],desc:'Pick workdays and hours. See what’s up next in the queue.',ui:'Campaign settings / Schedule',point:[522,347]},
 {time:684,until:816,click:79,k:'06 / ACCESS',head:['Make the right','connection.'],desc:'Crafture Network. LinkedIn and email outreach for your job search.',ui:'Crafture Network / Access',point:[342,300]},
];
const curve=Easing.bezier(.2,.72,.28,1);
const lerp=(f,a,b,x,y)=>interpolate(f,[a,b],[x,y],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:curve});
const box={display:'flex',alignItems:'center'};
const filler={fontSize:12,fontWeight:800,letterSpacing:1.5,color:'#567463'};
const plain={border:'1px solid '+line,background:'#fff',borderRadius:12};
function Chip({children}){return <span style={{background:'#e6f1e0',borderRadius:25,padding:'6px 10px',fontSize:12,fontWeight:800,color:ink,whiteSpace:'nowrap'}}>{children}</span>;}
function Btn({children,at,w=153}){return <div style={{position:'absolute',left:at[0]-w/2,top:at[1]-21,height:42,width:w,background:forest,color:'#f0ffc0',borderRadius:10,display:'grid',placeItems:'center',fontWeight:850,fontSize:14,whiteSpace:'nowrap'}}>{children}</div>;}
function Person({label,copy,ini}){return <div style={{...box,...plain,gap:10,padding:'7px 11px',minHeight:45,marginBottom:7}}><span style={{background:'#d9ead2',borderRadius:30,width:29,height:29,display:'grid',placeItems:'center',fontSize:10,fontWeight:850}}>{ini}</span><div style={{fontSize:13,fontWeight:850}}>{label}<div style={{fontSize:10,color:muted,fontWeight:600,marginTop:2}}>{copy}</div></div></div>;}
function Screen({idx,hit,local,click,point}){
 const list=[['Sample profile A','Engineering manager','A'],['Sample profile B','Technical recruiter','B'],['Sample profile C','Frontend lead','C']];
 const badge=idx===0?(hit?'IMPORT COMPLETE':'PEOPLE RESULTS'):idx===1?'SAVED LISTS':idx===2?'PROSPECT SOURCE':idx===3?'OUTREACH SEQUENCE':idx===4?'ACCOUNT ACTIVITY':'REQUEST ACCESS';
 const setup={position:'absolute',left:22,top:70,right:22};
 return <>
 <div style={setup}>
  <div style={filler}>{badge}</div>
  {idx===0&&<><div style={{...plain,margin:'8px 0',padding:'8px 10px',fontSize:14,fontWeight:750}}>⌕ &nbsp; Engineering Manager</div>{list.map(([label,copy,ini])=><Person key={ini} label={label} copy={copy} ini={ini}/>)}{hit&&<div style={{marginTop:10,fontSize:14,fontWeight:850,color:forest}}>✓ Profiles added to saved list</div>}</>}
  {idx===1&&<><h2 style={{fontSize:27,margin:'10px 0'}}>Frontend hiring teams</h2><div style={{...plain,background:'#eef7e6',padding:12,...box,justifyContent:'space-between',marginBottom:10}}><b>{hit?'Ready for a campaign':'50 profiles'}</b><Chip>SAMPLE LIST</Chip></div>{list.slice(0,2).map(([label,copy,ini])=><Person key={ini} label={label} copy={copy} ini={ini}/>)}</>}
  {idx===2&&<><h2 style={{fontSize:27,margin:'10px 0'}}>Create a campaign</h2><div style={{...plain,padding:12,margin:'12px 0',fontSize:14}}><b>Source: Saved Lists</b><div style={{...box,justifyContent:'space-between',marginTop:11,padding:'8px 10px',background:'#edf5e8',borderRadius:7}}>Frontend hiring teams <Chip>50 · SAMPLE</Chip></div></div><div style={{...plain,padding:10,fontSize:13}}>{hit?'✓ Audience added. Build the sequence next.':'Choose an existing list to set your audience.'}</div></>}
  {idx===3&&<><h2 style={{fontSize:24,margin:'10px 0'}}>Frontend roles · Sample</h2><div style={{...plain,padding:10,fontSize:13}}><b>1&nbsp; LinkedIn note</b><p style={{margin:'7px 0',lineHeight:1.5}}>Hi there! I saw your frontend role. I recently improved a React signup flow and would love to learn more about your team.</p></div><div style={{...box,gap:8,marginTop:8,fontSize:13}}><Chip>Wait</Chip>{hit&&<Chip>✓ 2&nbsp; Gmail follow-up</Chip>}</div></>}
  {idx===4&&<><h2 style={{fontSize:24,margin:'10px 0'}}>Choose when it runs</h2><div style={{...plain,padding:10,fontSize:13}}><div style={{...box,justifyContent:'space-between'}}><b>Schedule</b><Chip>Eastern Time</Chip></div><div style={{...box,gap:5,marginTop:10}}>{['M','T','W','T','F','S','S'].map((d,i)=><span key={i} style={{borderRadius:7,padding:'6px 9px',background:i<5?'#dbefcf':'#f3f3ed',fontWeight:850}}>{d}</span>)}</div><div style={{marginTop:9,color:muted}}>Working hours · 09:00–17:00</div></div>{hit&&<p style={{fontSize:14,fontWeight:800}}>✓ Saved · Your next steps are visible in the queue.</p>}</>}
  {idx===5&&<div style={{textAlign:'center',marginTop:8}}><NetworkLogo size={70} radius={18} style={{margin:'0 auto 13px'}} /><h2 style={{fontSize:32,margin:0}}>Crafture Network</h2><p style={{color:muted,fontSize:14,marginTop:8}}>{hit?'Open a prefilled request. You choose when to send.':'A browser extension for thoughtful outreach.'}</p></div>}
 </div>
 <Btn at={point} w={idx===5?246:idx===4?145:idx===1?192:190}>{[
  hit?'✓ Added to list':'↓ Import to Crafture',hit?'✓ List selected':'Use this list',hit?'✓ Audience set':'Continue to sequence',hit?'✓ Email step added':'＋ Add Gmail follow-up',hit?'✓ Schedule saved':'Save schedule',hit?'✓ Request ready':'Request access on WhatsApp ↗'
 ][idx]}</Btn>
 </>;
}
export function Promo(){
 const f=useCurrentFrame();
 const i=shots.findIndex(s=>f>=s.time&&f<s.until);
 const shot=shots[Math.max(i,0)],t=f-shot.time;
 const hit=t>=shot.click, [x,y]=shot.point;
 const intro=lerp(t,0,11,0,1), zoom=1+lerp(t,shot.click-4,shot.click+11,0,.056)-lerp(t,shot.click+25,shot.click+43,0,.056);
 const ptr=lerp(t,shot.click-22,shot.click-4,0,1);
 const ptrOn=t>=shot.click-22&&t<shot.click+27;
 const ring=lerp(t,shot.click,shot.click+14,.55,1.65),ringOpacity=hit?lerp(t,shot.click,shot.click+16,.91,0):0;
 return <div data-network-hero-beat={i} style={{width:1280,height:720,overflow:'hidden',background:cream,color:ink,position:'relative',fontFamily:'Inter,Arial,sans-serif'}}>
   <div style={{position:'absolute',inset:0,background:'radial-gradient(ellipse at 84% 40%, #ebf4d9 0%, transparent 60%), radial-gradient(#779d78 .55px, transparent .7px)',backgroundSize:'auto, 19px 19px',opacity:.68}}/>
   <header style={{position:'absolute',left:53,top:41,right:53,display:'flex',justifyContent:'space-between',alignItems:'center',fontSize:16,fontWeight:850}}><div style={{...box,gap:9}}><NetworkLogo size={30} radius={8} /> Crafture Network</div><Chip>PRODUCT WALKTHROUGH</Chip></header>
   <div style={{position:'absolute',left:56,top:196,width:510,opacity:intro,transform:'translateY('+((1-intro)*17)+'px)'}}>
    <div style={{...filler,color:'#315b42',marginBottom:14}}>{shot.k}</div>
    <h1 style={{fontSize:69,lineHeight:.98,letterSpacing:-3.3,margin:0,fontWeight:900}}>{shot.head[0]}<br/><span style={{color:'#3a6a48',fontFamily:'Georgia,serif',fontStyle:'italic',fontWeight:700}}>{shot.head[1]}</span></h1>
    <p style={{color:muted,fontSize:22,lineHeight:1.5,maxWidth:380,marginTop:21}}>{shot.desc}</p>
   </div>
   <div style={{position:'absolute',left:538,top:145,width:685,height:427,opacity:intro,transform:'translateX('+((1-intro)*14)+'px)'}}>
    <div style={{position:'absolute',inset:0,background:'#dcebd5',borderRadius:26,transform:'rotate(-2.3deg) translate(6px,7px)'}}/>
    <div style={{position:'absolute',inset:0,...plain,borderRadius:23,boxShadow:'0 18px 58px #244a2925',overflow:'hidden',transformOrigin:x+'px '+y+'px',transform:'scale('+zoom+')'}}>
     <div style={{...box,justifyContent:'space-between',height:47,padding:'0 17px',borderBottom:'1px solid '+line,background:'#eef5e9'}}><div style={{...box,gap:5}}>{['#96b298','#aec4a6','#d2dcab'].map(c=><i key={c} style={{width:7,height:7,borderRadius:10,background:c}}/>)}<b style={{marginLeft:6,fontSize:13}}>{shot.ui}</b></div><span style={{...filler,fontSize:10}}>SAMPLE DATA</span></div>
     <Screen idx={i} hit={hit} local={t} click={shot.click} point={[x,y]}/>
     {ptrOn&&<div style={{pointerEvents:'none',position:'absolute',left:x+78*(1-ptr),top:y+34*(1-ptr),transform:'translate(0,-1px)',opacity:lerp(t,shot.click-22,shot.click-16,0,1)*(1-lerp(t,shot.click+16,shot.click+27,0,1))}}>
      <div style={{position:'absolute',width:43,height:43,border:'2px solid #93b44e',borderRadius:'50%',left:-16,top:-17,opacity:ringOpacity,transform:'scale('+ring+')'}}/><svg width="32" height="34" viewBox="0 0 32 34"><path d="M3 2 26 17 15 19 11 30Z" fill={lime} stroke={forest} strokeWidth="2.6" strokeLinejoin="round"/></svg>
     </div>}
    </div>
   </div>
   <footer style={{position:'absolute',left:54,right:54,bottom:46,display:'flex',justifyContent:'space-between',alignItems:'center',fontSize:12,fontWeight:850,letterSpacing:1.1,color:muted}}><span>LINKEDIN + EMAIL OUTREACH</span><span>CRAFTURE.ME</span></footer>
 </div>;
}
