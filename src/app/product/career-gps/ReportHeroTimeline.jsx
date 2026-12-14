'use client';

import { useEffect, useRef } from 'react';
import { Player } from '@remotion/player';
import { useCurrentFrame } from 'remotion';

function HeroReportBeats({ onScene }) {
  const frame = useCurrentFrame();
  const phase = frame < 14 ? 0 : frame < 29 ? 1 : frame < 47 ? 2 : frame < 84 ? 3 : 4;
  useEffect(() => { onScene(phase); }, [phase, onScene]);
  return null;
}

export default function ReportHeroTimeline({ playing, onScene }) {
  const player = useRef(null);
  useEffect(() => {
    if (playing) player.current?.play();
    else player.current?.pause();
  }, [playing]);
  return (
    <div aria-hidden="true" inert style={{ position:'absolute', width:1, height:1, overflow:'hidden', pointerEvents:'none' }}>
      <Player ref={player} component={HeroReportBeats} inputProps={{ onScene }} fps={30}
        durationInFrames={96} compositionWidth={16} compositionHeight={16}
        autoPlay={playing} initiallyMuted numberOfSharedAudioTags={0} controls={false}
        clickToPlay={false} spaceKeyToPlayOrPause={false}
        style={{ width:1, height:1 }} />
    </div>
  );
}
