'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { brief } from './punch-copy';
import Icon from './PunchIcon';
import s from './punch.module.css';
import motion from './review-loop.module.css';

export default function PunchReviewCarousel(){
  const region=useRef(null), track=useRef(null), current=useRef(0), quietUntil=useRef(0);
  const [active,setActive]=useState(0),[perView,setPerView]=useState(1),[reduced,setReduced]=useState(true);
  const [visible,setVisible]=useState(false),[hover,setHover]=useState(false),[focus,setFocus]=useState(false);
  const continuous=perView===2&&!reduced;
  const last=continuous?brief.reviews.length-1:brief.reviews.length-perView;
  useEffect(()=>{
    const m=matchMedia('(max-width: 720px)'), r=matchMedia('(prefers-reduced-motion: reduce)');
    const sync=()=>{setPerView(m.matches?1:2);setReduced(r.matches);}; sync();
    m.addEventListener('change',sync);r.addEventListener('change',sync);
    const ob=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.2});
    if(region.current)ob?.observe(region.current);
    return()=>{m.removeEventListener('change',sync);r.removeEventListener('change',sync);ob?.disconnect();};
  },[]);
  const go=useCallback((index,manual=true)=>{
    const node=track.current;if(!node)return;
    if(manual)quietUntil.current=Date.now()+8500;
    const to=((index%(last+1))+last+1)%(last+1);
    const next=node.children[to], first=node.children[0];
    if(next&&first)node.scrollTo({left:next.offsetLeft-first.offsetLeft,behavior:reduced?'instant':'smooth'});
    current.current=to;setActive(to);
  },[last,reduced]);
  useEffect(()=>{
    if(!continuous||!visible||hover||focus)return;
    const node=track.current;if(!node)return;
    let frame=0, previous=0, position=node.scrollLeft, held=true;
    const tick=(now)=>{
      const first=node.children[0], repeat=node.children[brief.reviews.length];
      const period=first&&repeat?repeat.offsetLeft-first.offsetLeft:0;
      const allowed=!document.hidden&&Date.now()>=quietUntil.current&&period>0;
      if(!allowed||held)position=node.scrollLeft;
      if(allowed&&previous){
        position=(position+Math.min(42,now-previous)*.026)%period;
        node.scrollLeft=position;
      }
      held=!allowed;previous=now;frame=requestAnimationFrame(tick);
    };
    frame=requestAnimationFrame(tick);
    return()=>cancelAnimationFrame(frame);
  },[visible,continuous,hover,focus]);
  const syncScroll=()=>{
    const node=track.current;if(!node||!node.children.length)return;
    const left=node.children[0].offsetLeft;
    let nearest=0, delta=Infinity;
    const edge=continuous?last+1:last;
    for(let i=0;i<=edge;i++){
      const distance=Math.abs(node.children[i].offsetLeft-left-node.scrollLeft);
      if(distance<delta){delta=distance;nearest=i;}
    }
    const next=nearest%brief.reviews.length;setActive(next);current.current=next;
  };
  return <section ref={region} className={s.reviewCarousel} id="reviews" aria-labelledby="reviews-title" aria-roledescription="carousel"
    onPointerEnter={e=>{if(e.pointerType==='mouse')setHover(true);}}
    onPointerLeave={()=>setHover(false)}
    onFocusCapture={()=>setFocus(true)}
    onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocus(false);}}>
    <div className={s.reviewHead}>
      <div><p className={s.eyebrow}>Google reviews</p><h3 id="reviews-title">What job seekers say about Crafture.</h3></div>
      <div className={s.reviewArrows}>
        <button type="button" aria-label="Previous reviews" onClick={()=>go(current.current-1)}><Icon type="right"/></button>
        <button type="button" aria-label="Next reviews" onClick={()=>go(current.current+1)}><Icon type="right"/></button>
      </div>
    </div>
    <div className={s.reviewTrack+" "+(continuous?motion.continuous:"")} ref={track} onScroll={syncScroll} onPointerDown={()=>{quietUntil.current=Date.now()+8500;}}>
      {(continuous?[...brief.reviews,...brief.reviews]:brief.reviews).map(({quote,name,initials,stars},i)=><figure className={s.reviewCard} key={name+i} aria-hidden={i>=brief.reviews.length?true:undefined}>
        <div className={s.reviewStars} aria-label={stars+' out of 5 stars'}>{Array.from({length:stars},(_,i)=><svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" key={i}><path fill="currentColor" d="m10 1.6 2.45 4.97 5.49.8-3.97 3.87.94 5.47L10 14.13l-4.91 2.58.94-5.47-3.97-3.87 5.49-.8z"/></svg>)}</div>
        <blockquote>{quote}</blockquote>
        <figcaption><span className={s.reviewAuthor}><span className={s.reviewAvatar} aria-hidden="true" data-initial={i}>{initials}</span>{name}</span></figcaption>
      </figure>)}
    </div>
    <div className={s.reviewDots} aria-label="Carousel positions">
      {Array.from({length:last+1},(_,i)=><button key={i} type="button" aria-label={'Show review '+(i+1)} aria-current={active===i?'true':undefined} onClick={()=>go(i)}/>)}
    </div>
  </section>;
}
