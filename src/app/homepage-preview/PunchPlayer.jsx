'use client';
import { Player } from '@remotion/player';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { MotionSurface } from './PunchMotion';
import JourneyStage from './PunchJourney';
import GpsReportScene from './GpsReportScene';
import CompareAtAGlance from './CompareAtAGlance';
const starts={hero:[0,45,105],pain:[0,48,100],proof:[0,50,105],journey:[90,180,300],gps:[0,45,90],network:[0,45,105]};
function Film({kind,frames}){
  const frame=useCurrentFrame();
  if(kind==='compare'){
    const motion=[12,74,136].map(start=>interpolate(frame,[start,start+16,start+36,start+56],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)}));
    return <AbsoluteFill><CompareAtAGlance motion={motion}/></AbsoluteFill>;
  }
  const points=starts[kind];
  const progress=interpolate(frame,[0,points[2]+20],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.quad)});
  const active=frame>frames-32?-1:frame>=points[2]?2:frame>=points[1]?1:frame>=points[0]?0:-1;
  const visualStyle=i=>{
    const p=interpolate(frame,[points[i],points[i]+20],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
    if(kind==='hero') return {'--hero-cue':active===i?p:0};
    return {transform:'translate3d('+((1-p)*18)+'px,0,0)',opacity:.38+p*.62};
  };
  if(kind==='gps'){
    const part=frame<70?0:frame<142?1:2;
    const start=[0,70,142][part];
    const enter=interpolate(frame,[start,start+14],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
    return <AbsoluteFill><GpsReportScene part={part} enter={enter}/></AbsoluteFill>;
  }
  if(kind==='journey'){
    const movement=points.map((start,i)=>interpolate(frame,[start,start+[45,60,45][i]],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)}));
    return <AbsoluteFill><JourneyStage movement={movement}/></AbsoluteFill>;
  }
  return <AbsoluteFill style={{padding:0}}><MotionSurface kind={kind} active={active} visualStyle={visualStyle} progress={progress} /></AbsoluteFill>;
}
export default function PunchPlayer({kind,frames,width,height}){
  return <Player component={Film} inputProps={{kind,frames}} durationInFrames={frames} compositionWidth={width} compositionHeight={height} fps={30} playbackRate={1.2} autoPlay loop controls={false} clickToPlay={false} spaceKeyToPlayOrPause={false} showPosterWhenUnplayed={false} style={{width:'100%',height:'100%'}} />;
}
