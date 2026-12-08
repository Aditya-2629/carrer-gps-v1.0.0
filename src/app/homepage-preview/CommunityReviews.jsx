'use client';

import {useCallback,useEffect,useRef,useState} from 'react';
import styles from './community-reviews.module.css';

const reviews=[
  {
    "quote": "Very good service and excellent support. I really like the weekly discussions with the Crafture team. I’ve had a great experience with Crafture so far.",
    "author": "Hari Duraidhayalu"
  },
  {
    "quote": "I had a positive experience with Crafture. The support, communication, and career guidance were all really good. Definitely recommend their service!",
    "author": "Manasa Gayathri Jagarlamudi"
  },
  {
    "quote": "Very good service and excellent support. They helped me understand what I was missing in my job search and gave me clear guidance to improve.",
    "author": "Rudrani V"
  },
  {
    "quote": "I’ve had a great experience with Crafture so far. The weekly detailed discussions make a big difference because I always know what I should focus on next in my job search.",
    "author": "Alekya"
  },
  {
    "quote": "Really happy with Crafture’s service. They helped me improve my resume and guided me throughout my job search. Very supportive and professional team.",
    "author": "Swapnil Jadhav"
  }
];

export default function CommunityReviews(){
  const container=useRef(null);
  const track=useRef(null);
  const activeRef=useRef(0);
  const finalRef=useRef(2);
  const reducedRef=useRef(true);
  const [active,setActive]=useState(0);
  const [last,setLast]=useState(2);
  const move=useCallback((next)=>{
    const list=track.current;
    const limit=finalRef.current;
    const index=(next+limit+1)%(limit+1);
    const target=list?.children[index];
    if(!target)return;
    list.scrollTo({left:target.offsetLeft,behavior:reducedRef.current||next>limit||next<0?'instant':'smooth'});
  },[]);
  const sync=useCallback(()=>{
    const list=track.current;
    if(!list)return;
    let closest=0;
    let distance=Infinity;
    for(let i=0;i<=finalRef.current;i++){
      const child=list.children[i];
      if(!child)continue;
      const x=Math.min(child.offsetLeft,list.scrollWidth-list.clientWidth);
      const delta=Math.abs(list.scrollLeft-x);
      if(delta<distance){closest=i;distance=delta}
    }
    activeRef.current=closest;
    setActive(closest);
  },[]);
  useEffect(()=>{
    const list=track.current;
    const root=container.current;
    if(!list||!root)return;
    let visible=false;
    let hovered=false;
    let touchedUntil=0;
    const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
    const readMotion=()=>{reducedRef.current=reduce.matches};
    const resize=()=>{
      const columns=parseInt(getComputedStyle(list).getPropertyValue('--columns'),10)||1;
      finalRef.current=Math.max(0,reviews.length-columns);
      setLast(finalRef.current);
      sync();
    };
    const hoverOn=(event)=>{if(event.pointerType==='mouse')hovered=true};
    const hoverOff=()=>{hovered=false};
    const defer=()=>{touchedUntil=Date.now()+5500};
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting},{threshold:.3});
    const size=new ResizeObserver(resize);
    observer.observe(root);
    size.observe(list);
    readMotion();
    resize();
    reduce.addEventListener('change',readMotion);
    root.addEventListener('pointerenter',hoverOn);
    root.addEventListener('pointerleave',hoverOff);
    root.addEventListener('pointerdown',defer);
    const timer=window.setInterval(()=>{
      if(visible&&!document.hidden&&!hovered&&!root.contains(document.activeElement)&&!reducedRef.current&&!navigator.connection?.saveData&&Date.now()>touchedUntil){
        move(activeRef.current+1);
      }
    },5500);
    return ()=>{
      window.clearInterval(timer);
      size.disconnect();
      observer.disconnect();
      reduce.removeEventListener('change',readMotion);
      root.removeEventListener('pointerenter',hoverOn);
      root.removeEventListener('pointerleave',hoverOff);
      root.removeEventListener('pointerdown',defer);
    };
  },[move,sync]);

  return (
    <section id="community" className={styles.section} aria-labelledby="crafture-community">
      <div className={styles.wrap}>
        <header className={styles.heading}>
          <h2 id="crafture-community">Hear from our community</h2>
          <p>What job seekers have shared about working with Crafture.</p>
        </header>
        <div className={styles.slider} ref={container} role="group" aria-roledescription="carousel" aria-label="Crafture community reviews">
          <button className={styles.prev} type="button" aria-label="Previous reviews" aria-controls="community-track" onClick={()=>move(activeRef.current-1)}>‹</button>
          <ul className={styles.track} id="community-track" ref={track} onScroll={sync} aria-label="Reviews">
            {reviews.map(({quote,author})=>(
              <li className={styles.card} key={author}>
                <blockquote>{quote}</blockquote>
                <div className={styles.byline}>
                  <span aria-hidden="true">{author.split(' ').slice(0,2).map(part=>part[0]).join('').toUpperCase()}</span>
                  <strong>{author}</strong>
                </div>
              </li>
            ))}
          </ul>
          <button className={styles.next} type="button" aria-label="Next reviews" aria-controls="community-track" onClick={()=>move(activeRef.current+1)}>›</button>
          <div className={styles.dots} role="group" aria-label="Choose reviews to show">
            {Array.from({length:last+1},(_,index)=><button type="button" key={index} onClick={()=>move(index)}
              aria-label={'Start at review '+(index+1)} aria-current={active===index?'true':undefined} aria-controls="community-track"/>)}
          </div>
        </div>
      </div>
    </section>
  );
}
