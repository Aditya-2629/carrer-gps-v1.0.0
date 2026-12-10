'use client';
import {useEffect,useMemo,useRef} from 'react';
import {Player} from '@remotion/player';
import {useCurrentFrame} from 'remotion';

const BEAT=87;
function Sequence({count,onScene}){
 const frame=useCurrentFrame(),beat=Math.min(count-1,Math.floor(frame/BEAT)),phase=frame%BEAT;
 const cue=phase>=8&&phase<39,commit=phase>=29,hit=phase>=29&&phase<41;
 useEffect(()=>{onScene({beat,cue,commit,hit});},[beat,cue,commit,hit,onScene]);
 return null;
}
export default function NetworkTimeline({count,onScene}){
 const inputProps=useMemo(()=>({count,onScene}),[count,onScene]);
 return <div aria-hidden="true" inert data-network-remotion="true" style={{position:'absolute',width:1,height:1,overflow:'hidden',pointerEvents:'none'}}><Player component={Sequence} inputProps={inputProps} durationInFrames={BEAT*count} fps={30} compositionWidth={16} compositionHeight={16} autoPlay initiallyMuted numberOfSharedAudioTags={0} loop controls={false} clickToPlay={false} spaceKeyToPlayOrPause={false} style={{width:1,height:1}}/></div>;
}
