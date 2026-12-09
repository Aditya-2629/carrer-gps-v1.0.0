'use client';
import {Player} from '@remotion/player';
import {useEffect,useRef} from 'react';
import {Promo} from './NetworkHeroComposition';
export default function NetworkHeroPlayer({playing}){
 const ref=useRef(null);
 useEffect(()=>{if(playing)ref.current?.play();else ref.current?.pause();},[playing]);
 return <div aria-hidden="true" inert data-network-hero-remotion="true"><Player ref={ref} component={Promo} durationInFrames={816} fps={24} compositionWidth={1280} compositionHeight={720} autoPlay={playing} loop initiallyMuted numberOfSharedAudioTags={0} controls={false} clickToPlay={false} spaceKeyToPlayOrPause={false} style={{width:'100%',maxWidth:'100%',aspectRatio:'16 / 9',display:'block'}}/></div>;
}
