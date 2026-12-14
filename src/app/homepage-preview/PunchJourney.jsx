import Icon from './PunchIcon';
import s from './punch.module.css';
const tiles=[
  {kind:'target',before:'More applications',beforeLabel:'No stage diagnosis',after:'Screens → technical rounds',afterLabel:'Bottleneck found'},
  {kind:'resume',before:'SQL in the skills list',beforeLabel:'No evidence in work',after:'Weekly SQL reporting project',afterLabel:'Evidence found'},
  {kind:'spark',before:'“Worked on weekly reports.”',beforeLabel:'Generic resume bullet',after:'Automated weekly SQL reports',afterLabel:'STAR rewrite'},
];
export default function JourneyStage({movement=[1,1,1]}){
  return <div className={s.journey} data-demo="journey">
    <header className={s.journeyBar}><span>From diagnosis to a better application</span></header>
    <div className={s.journeyGrid}>
      <h3 className={s.journeyBeforeTitle}>Traditional job search</h3><span aria-hidden="true"/><h3 className={s.journeyAfterTitle}>With Crafture</h3>
      {tiles.flatMap(({kind,before,beforeLabel,after,afterLabel},i)=>{
        const q=movement[i], moving=q>0&&q<1, arrival=Math.max(0,(q-.22)/.78);
        return [
          <div key={kind+'before'} className={s.journeyBefore} data-kind={kind}><span className={s.journeyIcon}><Icon type={kind}/></span><div><small>{beforeLabel}</small><strong>{before}</strong></div></div>,
          <div key={kind+'path'} className={s.journeyPath} aria-hidden="true"><span style={{transform:'scaleX('+q+')'}}/><i data-moving={moving} style={{left:q*100+'%'}}/><Icon type="right"/></div>,
          <div key={kind+'after'} className={s.journeyAfter} data-motion-cue={i} data-ready={q>=.95} style={{transform:'translate3d('+(18*(1-arrival))+'px,'+(5*(1-arrival))+'px,0)',opacity:.56+.44*arrival,clipPath:arrival<1?'inset(0 '+(50*(1-arrival))+'% 0 0 round 8px)':undefined}}><span className={s.journeyIcon}><Icon type={kind}/></span><div><small>{afterLabel}</small><strong>{after}</strong></div></div>,
        ];
      })}
    </div>
  </div>;
}
