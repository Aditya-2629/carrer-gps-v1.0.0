'use client';
import { useEffect, useRef } from 'react';
import { Player } from '@remotion/player';
import { useCurrentFrame } from 'remotion';

// Render the actual report as HTML; the silent composition drives the live tabs.
const cues = [{at:31,tab:0},{at:128,tab:1},{at:254,tab:2},{at:387,tab:0}];
const frames = 465;

function ReportSequence({onScene}) {
  const frame = useCurrentFrame();
  let active = 0, cursor = -1, click = false;
  for(const {at,tab} of cues) {
    if(frame >= at)active=tab;
    if(frame >= at-22 && frame < at+13)cursor=tab;
    if(frame >= at && frame < at+13)click=true;
  }
  useEffect(()=>{onScene({active,cursor,click});},[active,cursor,click,onScene]);
  return null;
}

export default function ReportTimeline({playing,onScene}) {
  const playerRef = useRef(null);
  useEffect(() => {
    const player=playerRef.current;
    if(!player)return;
    if(playing)player.play();
    else player.pause();
  },[playing]);
  return <div aria-hidden="true" inert data-report-remotion="true" style={{position:'absolute',width:1,height:1,overflow:'hidden',pointerEvents:'none'}}>
    <Player ref={playerRef} component={ReportSequence} inputProps={{onScene}} fps={30} durationInFrames={frames} compositionWidth={16} compositionHeight={16}
      autoPlay={playing} loop initiallyMuted numberOfSharedAudioTags={0} controls={false} clickToPlay={false} spaceKeyToPlayOrPause={false}
      style={{width:1,height:1}} />
  </div>;
}
