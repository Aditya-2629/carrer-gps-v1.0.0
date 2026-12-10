'use client';
import {useEffect,useRef,useState} from 'react';
import dynamic from 'next/dynamic';
import s from './network.module.css';

function Poster(){
 return <div className={s.filmPoster} data-hero-poster>
   <p>CRAFTURE NETWORK · SAMPLE CAMPAIGN</p>
   <strong>From LinkedIn search to a campaign.</strong>
   <ol><li>Import LinkedIn profiles</li><li>Start from a saved list</li><li>See what’s next in Queue</li></ol>
 </div>;
}
const Motion=dynamic(()=>import('./NetworkHeroPlayer'),{ssr:false,loading:Poster});

export default function NetworkHeroFilm(){
 const frame=useRef(null);
 const [eligible,setEligible]=useState(false),[reduced,setReduced]=useState(true),[visible,setVisible]=useState(false),[activePage,setActivePage]=useState(true);
 useEffect(()=>{
  const mq=matchMedia('(prefers-reduced-motion: reduce)');
  const sync=()=>setReduced(mq.matches);
  const onPage=()=>setActivePage(!document.hidden);
  sync();onPage();mq.addEventListener('change',sync);document.addEventListener('visibilitychange',onPage);
  if(typeof IntersectionObserver==='undefined'){setEligible(true);setVisible(true);return()=>{mq.removeEventListener('change',sync);document.removeEventListener('visibilitychange',onPage);};}
  const seen=new IntersectionObserver(([entry])=>{const inView=entry.intersectionRatio>=.25;setVisible(inView);if(inView)setEligible(true);},{threshold:.25});
  if(frame.current)seen.observe(frame.current);
  return()=>{seen.disconnect();mq.removeEventListener('change',sync);document.removeEventListener('visibilitychange',onPage);};
 },[]);
 return <figure ref={frame} id="campaign" className={s.heroFilm} aria-label="Animated Crafture Network example: import LinkedIn profiles, build a campaign from a saved list and review the queue">
  {eligible&&!reduced?<Motion playing={visible&&activePage}/>:<Poster/>}
  <figcaption className={s.filmCaption}>Sample workflow · LinkedIn + Gmail</figcaption>
 </figure>;
}
