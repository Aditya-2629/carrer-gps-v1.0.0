'use client';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import s from './demo-direction.module.css';

const between=(frame,a,b)=>{const t=Math.max(0,Math.min(1,(frame-a)/(b-a)));return 1-(1-t)**3;};
const initial={x:67,y:60,w:20,h:12};
const CLICK=16;

export function DemoDirection({children,index=0,local=0,length=60,enabled=true,camera=true}){
 const root=useRef(null), contents=useRef(null);
 const [anchor,setAnchor]=useState(initial);
 useLayoutEffect(()=>{
  const box=root.current,inner=contents.current;
  if(!enabled||!box||!inner)return;
  const target=inner.querySelector('[data-motion-cue="'+index+'"]');
  const measure=()=>{
   if(!target?.isConnected)return;
   const o=box.getBoundingClientRect(),v=target.getBoundingClientRect();
   if(!o.width||!o.height||!v.width)return;
   setAnchor({x:(v.x-o.x+v.width*.70)/o.width*100,y:(v.y-o.y+v.height*.58)/o.height*100,w:v.width/o.width*100,h:v.height/o.height*100});
  };
  measure();
  const ob=new ResizeObserver(measure);ob.observe(box);if(target)ob.observe(target);
  return()=>ob.disconnect();
 },[enabled,index]);
 const approach=between(local,2,CLICK),exit=between(local,CLICK+7,CLICK+19);
 const zoom=between(local,CLICK,CLICK+8)*(1-between(local,Math.max(29,length-10),length-1));
 const pulse=Math.max(0,1-(local-CLICK)/13);
 const pulseIn=local>=CLICK&&local<CLICK+13;
 const cursorVisible=enabled&&local>=1&&local<CLICK+19;
 return <div ref={root} className={s.director} data-directed={enabled?'true':'false'} data-director-index={index} data-demo-click={enabled&&local>=CLICK&&local<CLICK+8}>
  <div ref={contents} className={s.content} style={enabled&&camera?{transformOrigin:anchor.x+'% '+anchor.y+'%',transform:'scale('+(1+zoom*.105)+')'}:undefined}>{children}</div>
  {enabled&&<div className={s.pointerAnchor} style={{left:anchor.x+'%',top:anchor.y+'%'}} aria-hidden="true">
   {pulseIn&&<i className={s.pulse} style={{opacity:pulse,transform:'scale('+(1+(1-pulse)*2.5)+')'}}/>}
   {cursorVisible&&<svg data-director-cursor width="28" height="32" viewBox="0 0 29 33" style={{opacity:local<CLICK?Math.min(1,local/4):1-exit,transform:'translate('+((1-approach)*76+exit*34)+'px, '+(-(1-approach)*60+exit*25)+'px) scale('+((local===CLICK||local===CLICK+1) ? .8 : 1)+')'}}><path d="M2 1l24 17-11 2-5 11z" fill="#ccf968" stroke="#193824" strokeWidth="2.2" strokeLinejoin="round"/></svg>}
  </div>}
 </div>;
}

export function DirectedReport({children}){
 const host=useRef(null), [on,setOn]=useState(false), [frame,setFrame]=useState(0);
 useEffect(()=>{
  const query=matchMedia('(prefers-reduced-motion: reduce)');let visible=false;
  const sync=()=>setOn(visible&&!query.matches);
  const ob=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();},{threshold:.45});
  if(host.current)ob.observe(host.current);
  query.addEventListener('change',sync);
  return()=>{ob.disconnect();query.removeEventListener('change',sync);};
 },[]);
 useEffect(()=>{
  if(!on)return;
  let id,start=performance.now(),last=-1;
  const tick=(now)=>{
   const next=Math.floor((now-start)*.032)%168;
   if(next!==last){last=next;setFrame(next);}
   id=requestAnimationFrame(tick);
  };
  id=requestAnimationFrame(tick);return()=>cancelAnimationFrame(id);
 },[on]);
 return <div ref={host} data-directed-report><DemoDirection enabled={on} camera={false} index={Math.floor(frame/56)} local={frame%56} length={56}>{children}</DemoDirection></div>;
}
