import Icon from './PunchIcon';
import s from './punch.module.css';

const facts=[
 {icon:'target',title:'Where am I stuck?',before:'More applications, no clear answer',after:'Bottleneck: recruiter screen'},
 {icon:'find',title:'Which skills need proof?',before:'SQL listed, but no example',after:'SQL backed by a real project'},
 {icon:'resume',title:'What should I change?',before:'Generic resume bullet',after:'Action + measurable outcome'}
];

export default function CompareAtAGlance({motion=[0,0,0]}){
 return <div className={s.glance} data-demo="compare" aria-label="Three Crafture before-and-after examples">
   {facts.map(({icon,title,before,after},i)=><article key={title} className={s.glanceCard} data-glance-card={i}>
    <header><Icon type={icon}/><h3>{title}</h3></header>
    <div className={s.glancePair}>
      <div className={s.glanceBefore}><small>Before</small><strong>{before}</strong></div>
      <div className={s.glanceCue} aria-hidden="true"><span style={{transform:'translateX('+4*motion[i]+'px)',background:motion[i]>.3?'#c5efa1':undefined}}><Icon type="right"/></span></div>
      <div className={s.glanceAfter} data-motion-cue={i} data-lit={motion[i]>.35}><small>With Crafture</small><strong>{after}</strong></div>
    </div>
   </article>)}
 </div>;
}
