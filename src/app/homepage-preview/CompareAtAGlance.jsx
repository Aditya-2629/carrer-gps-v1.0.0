import Icon from './PunchIcon';
import s from './punch.module.css';

const facts=[
 {icon:'target',title:'Where am I stuck?',before:'More applications, no clear answer',after:'Bottleneck: recruiter screen'},
 {icon:'find',title:'Which skills need proof?',before:'SQL listed, but no example',after:'SQL backed by a real project'},
 {icon:'resume',title:'What should I change?',before:'Generic resume bullet',after:'Action + measurable outcome'}
];

export default function CompareAtAGlance({motion=[0,0,0], animated=false, active=-1}){
 return <div className={s.glance} data-demo="compare" aria-label="Three Crafture before-and-after examples">
   {facts.map(({icon,title,before,after},i)=>{
     const reveal=animated&&i===active?motion[i]:1;
     const travel=1-reveal;
     const direction=i===1?-1:1;
     return <article key={title} className={s.glanceCard} data-glance-card={i} data-swipe={animated&&i===active} style={animated&&i===active?{'--compare-swipe':reveal*100+'%','--compare-trail':Math.sin(reveal*Math.PI)}:undefined}>
    <header><Icon type={icon}/><h3>{title}</h3></header>
    <div className={s.glancePair}>
      <div className={s.glanceBefore} style={travel?{transform:'translateX('+(-16*travel*direction)+'px)',opacity:1-.28*travel}:undefined}><small>Before</small><strong>{before}</strong></div>
      <div className={s.glanceCue} aria-hidden="true"><span style={{transform:'translateX('+13*motion[i]*direction+'px)',background:motion[i]>.3?'#c5efa1':undefined}}><Icon type="right"/></span></div>
      <div className={s.glanceAfter} data-motion-cue={i} data-lit={motion[i]>.35} style={travel?{transform:'translateX('+(25*travel*direction)+'px)',clipPath:direction>0?'inset(0 '+(82*travel)+'% 0 0 round 7px)':'inset(0 0 0 '+(82*travel)+'% round 7px)',opacity:1-.6*travel}:undefined}><small>With Crafture</small><strong>{after}</strong></div>
    </div>
   </article>})}
 </div>;
}
