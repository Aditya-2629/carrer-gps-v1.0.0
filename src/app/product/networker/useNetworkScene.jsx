'use client';
import {useEffect,useRef,useState} from 'react';
import dynamic from 'next/dynamic';
const NetTimeline=dynamic(()=>import('./NetworkTimeline'),{ssr:false});
const STILL={beat:0,cue:false,commit:true,hit:false};
export function useNetworkScene(count,manual=false){
 const ref=useRef(null);
 const [moving,setMoving]=useState(false),[scene,setScene]=useState(STILL);
 useEffect(()=>{
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');let visible=false;
  const sync=()=>setMoving(visible&&!reduced.matches&&!document.hidden);
  const ob=new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync();},{threshold:.28});
  if(ref.current)ob.observe(ref.current);document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync);
  return()=>{ob.disconnect();document.removeEventListener('visibilitychange',sync);reduced.removeEventListener('change',sync);};
 },[]);
 const playing=moving&&!manual;
 return {ref,playing,scene:playing?scene:STILL,timeline:playing?<NetTimeline count={count} onScene={setScene}/>:null};
}
