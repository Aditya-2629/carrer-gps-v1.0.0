'use client';

import { useEffect, useRef } from 'react';
import { Player } from '@remotion/player';
import { useCurrentFrame } from 'remotion';

function HeroReportBeats({ onScene }) {
  const frame = useCurrentFrame();
  const phase = frame < 14 ? 0 : frame < 29 ? 1 : frame < 47 ? 2 : frame < 84 ? 3 : 4;
  let active = 0, cursor = -1, click = false;
  for (const [at, target] of [[168, 1], [264, 2], [360, 0]]) {
    if (frame >= at) active = target;
    if (frame >= at - 23 && frame < at + 12) cursor = target;
    if (frame >= at && frame < at + 12) click = true;
  }
  const finished = frame >= 373;
  useEffect(() => {
    onScene({ phase, active, cursor, click, finished });
  }, [phase, active, cursor, click, finished, onScene]);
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
        durationInFrames={378} compositionWidth={16} compositionHeight={16}
        autoPlay={playing} initiallyMuted numberOfSharedAudioTags={0} controls={false}
        clickToPlay={false} spaceKeyToPlayOrPause={false}
        style={{ width:1, height:1 }} />
    </div>
  );
}
