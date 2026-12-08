'use client';
import {useEffect,useRef} from 'react';

export default function NavInteractions(){
  const marker=useRef(null);
  useEffect(()=>{
    const header=marker.current?.closest('header');
    if(!header)return;
    const close=(menu,focus=false)=>{
      menu.open=false;
      if(focus)menu.querySelector('summary')?.focus();
    };
    const handleKey=(e)=>{
      if(e.key!=='Escape')return;
      const menu=e.target.closest('details[open]');
      if(menu&&header.contains(menu)){e.preventDefault();close(menu,true)}
    };
    const handleLink=(e)=>{
      const link=e.target.closest('a');
      const menu=link?.closest('details[open]');
      if(menu&&header.contains(menu))close(menu);
    };
    const handleOutside=(e)=>{
      for(const menu of header.querySelectorAll('details[open]'))if(!menu.contains(e.target))close(menu);
    };
    header.addEventListener('keydown',handleKey);
    header.addEventListener('click',handleLink);
    document.addEventListener('pointerdown',handleOutside);
    return ()=>{header.removeEventListener('keydown',handleKey);header.removeEventListener('click',handleLink);document.removeEventListener('pointerdown',handleOutside)};
  },[]);
  return <span ref={marker} hidden/>;
}
