'use client';
import { useEffect, useRef } from 'react';
import { Player } from '@remotion/player';

function Clock() { return null; }

// The report stays live HTML. This Remotion timeline directs its actual tabs.
const cues = [{at:105,tab:1},{at:249,tab:2},{at:387,tab:0}];
const frames = 465;

export default function ReportTimeline({playing,onScene}) {
  const playerRef = useRef(null);
  const last = useRef('');
  useEffect(() => {
    const player=playerRef.current;
    if(!player)return;
    function update({detail:{frame}}) {
      let active = 0, cursor = -1, click = false;
      for(const {at,tab} of cues) {
        if(frame >= at)active=tab;
        if(frame >= at-21 && frame < at+12)cursor=tab;
        if(frame >= at && frame < at+12)click=true;
      }
      const key=active+'/'+cursor+'/'+click;
      if(last.current!==key){last.current=key;onScene({active,cursor,click});}
    }
    player.addEventListener('frameupdate',update);
    return ()=>{player.removeEventListener('frameupdate',update);player.pause();};
  },[onScene]);
  useEffect(() => {
    const player=playerRef.current;
    if(!player)return;
    if(playing)player.play();
    else player.pause();
  },[playing]);
  return <div aria-hidden="true" inert data-report-remotion="true" style={{position:'absolute',width:1,height:1,overflow:'hidden',pointerEvents:'none'}}>
    <Player ref={playerRef} component={Clock} fps={30} durationInFrames={frames} compositionWidth={16} compositionHeight={16}
      loop controls={false} clickToPlay={false} spaceKeyToPlayOrPause={false} style={{width:1,height:1}} />
  </div>;
}
