import Icon from './PunchIcon';
import s from './punch.module.css';

const facts=[
 {icon:'target',title:'Where am I stuck?',before:'More applications, no clear answer',after:'25 screens → 0 technical rounds',note:'The 90-day funnel finds the stall.'},
 {icon:'find',title:'Which skills need proof?',before:'SQL listed, but no example',after:'Weekly SQL reporting project',note:'Show where you used the skill.'},
 {icon:'resume',title:'What should I change?',before:'“Worked on weekly reports.”',after:'“Automated weekly SQL reports.”',note:'Helped product teams spot drop-offs.'}
];

export default function CompareAtAGlance({motion=[0,0,0]}){
 return <div className={s.glance} data-demo="compare" aria-label="Three Career GPS before-and-after examples">
   {facts.map(({icon,title,before,after,note},i)=><article key={title} className={s.glanceCard} data-glance-card={i}>
    <header><Icon type={icon}/><h3>{title}</h3></header>
    <div className={s.glancePair}>
      <div className={s.glanceBefore}><small>Before</small><strong>{before}</strong></div>
      <div className={s.glanceCue} aria-hidden="true"><span style={{transform:'translateX('+4*motion[i]+'px)',background:motion[i]>.3?'#c5efa1':undefined}}><Icon type="right"/></span></div>
      <div className={s.glanceAfter} data-lit={motion[i]>.35}><small>With Career GPS</small><strong>{after}</strong></div>
    </div>
    <p>{note}</p>
   </article>)}
 </div>;
}
