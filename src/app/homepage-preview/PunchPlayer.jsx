'use client';
import { Player } from '@remotion/player';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { MotionSurface } from './PunchMotion';
const oldJourney=['Four similar job tabs','“Worked on weekly reports.”','Spreadsheet entry · No follow-up date'];
const oldLabels=['Unsorted roles','Generic résumé bullet','After applying'];
const starts={hero:[0,45,105],pain:[0,48,100],proof:[0,50,105],journey:[90,180,300],gps:[0,45,90],network:[0,45,105]};
function Film({kind,frames}){
  const frame=useCurrentFrame(), points=starts[kind];
  const traditional=kind==='journey'&&frame<points[0];
  const progress=interpolate(frame,[0,points[2]+20],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.quad)});
  const values=kind==='journey'?oldJourney.map((item,i)=>frame<points[i]?item:undefined):undefined;
  const labels=kind==='journey'?oldLabels.map((item,i)=>frame<points[i]?item:undefined):undefined;
  const active=frame>frames-32?-1:frame>=points[2]?2:frame>=points[1]?1:frame>=points[0]?0:-1;
  const visualStyle=i=>{
    if(kind==='journey'&&frame<points[i])return {opacity:.85};
    const p=interpolate(frame,[points[i],points[i]+20],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
    return {transform:'translate3d('+((1-p)*18)+'px,0,0)',opacity:.38+p*.62};
  };
  return <AbsoluteFill style={{padding:0}}><MotionSurface kind={kind} active={active} visualStyle={visualStyle} progress={progress} values={values} labels={labels} phase={kind==='journey'?(traditional?'Traditional job search':'With Crafture'):undefined} /></AbsoluteFill>;
}
export default function PunchPlayer({kind,frames,width,height}){
  return <Player component={Film} inputProps={{kind,frames}} durationInFrames={frames} compositionWidth={width} compositionHeight={height} fps={30} autoPlay controls={false} clickToPlay={false} spaceKeyToPlayOrPause={false} showPosterWhenUnplayed={false} style={{width:'100%',height:'100%'}} />;
}
