'use client';

import {useEffect,useRef,useState} from 'react';
import story from './crafture-story.module.css';

export default function AudienceReveal({children}){
  const list=useRef(null);
  const [motion,setMotion]=useState(false);
  useEffect(()=>{
    const allow=window.matchMedia('(min-width: 761px) and (prefers-reduced-motion: no-preference)');
    if(!allow.matches||!window.IntersectionObserver)return;
    const observer=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting||!allow.matches)return;
      setMotion(true);
      observer.disconnect();
    },{threshold:.25});
    if(list.current)observer.observe(list.current);
    return ()=>observer.disconnect();
  },[]);
  return <ul ref={list} className={story.audienceList} data-audience-motion={motion} role="list">{children}</ul>;
}
