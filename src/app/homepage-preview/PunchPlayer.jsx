'use client';
import { Player } from '@remotion/player';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { MotionSurface } from './PunchMotion';
import JourneyStage from './PunchJourney';
import GpsReportScene from './GpsReportScene';
import CompareAtAGlance from './CompareAtAGlance';
import { DemoDirection } from './DemoDirection';

const beats={hero:[0,45,105],pain:[0,56,112],proof:[0,50,105],journey:[0,126,256],gps:[0,70,142],network:[0,49,98],compare:[0,65,130]};
const clickFrame=16;
const ratio=(frame,a,b)=>interpolate(frame,[a,b],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)});
function Film({kind,frames}){
 const frame=useCurrentFrame();
 const points=beats[kind];
 const index=frame>=points[2]?2:frame>=points[1]?1:0;
 const local=frame-points[index], length=(points[index+1]??frames)-points[index];
 const clicked=local>=clickFrame;
 let content;
 if(kind==='compare'){
  content=<CompareAtAGlance animated motion={points.map((start,i)=>i<index?1:i===index?ratio(frame,start+6,start+31):0)} active={index}/>;
 }else if(kind==='gps'){
  const part=Math.max(0,index-(clicked?0:1));
  const reveal=clicked&&part>0?ratio(local,clickFrame,clickFrame+19):1;
  content=<GpsReportScene part={part} enter={reveal}/>;
 }else if(kind==='journey'){
  content=<JourneyStage movement={points.map(start=>ratio(frame,start+clickFrame,start+clickFrame+27))}/>;
 }else{
  const active=index>0&&!clicked?index-1:clicked?index:-1;
  const progress=ratio(local,clickFrame-4,clickFrame+17);
  const accent=1-ratio(local,clickFrame+15,clickFrame+32);
  const visualStyle=(kind==='network'||kind==='pain')?i=>{
   if(i!==index)return undefined;
   if(kind==='network')return {transform:'translateY('+((1-progress)*19)+'px)',opacity:.48+progress*.52,'--motion-sweep':progress*100+'%','--motion-trail':accent};
   return {'--motion-sweep':progress*100+'%','--motion-trail':accent};
  }:undefined;
  content=<MotionSurface kind={kind} active={active} visualStyle={visualStyle} progress={ratio(frame,clickFrame,points[2]+clickFrame+12)}/>;
 }
 return <AbsoluteFill data-scene-motion={kind}><DemoDirection camera={false} enabled={kind==='gps'||kind==='hero'} index={index} local={local} length={length}>{content}</DemoDirection></AbsoluteFill>;
}
export default function PunchPlayer({kind,frames,width,height}){
 return <Player component={Film} inputProps={{kind,frames}} durationInFrames={frames} compositionWidth={width} compositionHeight={height} fps={30} playbackRate={kind === 'compare' ? 1.35 : 1.2} autoPlay loop controls={false} clickToPlay={false} spaceKeyToPlayOrPause={false} showPosterWhenUnplayed={false} style={{width:'100%',height:'100%'}}/>;
}
