'use client';

// Adapted from Magic UI Blur Fade (MIT); see docs/third-party-notices/magic-ui.txt.
// Source: https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/blur-fade.tsx
import {useRef} from 'react';
import {motion,useInView,useReducedMotion} from 'framer-motion';

export default function BlurFade({children,delay=0}){
  const ref=useRef(null);
  const seen=useInView(ref,{once:true,margin:'-32px'});
  const reduced=useReducedMotion();
  return <motion.div ref={ref} initial={false}
    animate={seen&&!reduced ? {opacity:[.82,1],y:[5,0],filter:['blur(1.5px)','blur(0px)']} : {opacity:1,y:0,filter:'blur(0px)'}}
    transition={seen&&!reduced ? {delay,duration:.32,ease:'easeOut'} : {duration:0}}>
    {children}
  </motion.div>;
}
