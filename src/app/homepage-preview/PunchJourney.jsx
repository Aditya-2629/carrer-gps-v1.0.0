import Icon from './PunchIcon';
import s from './punch.module.css';
const tiles=[
  {kind:'target',before:'Three open job tabs',beforeLabel:'Unsorted roles',after:'Data Analyst',afterLabel:'Shortlisted · SQL reporting'},
  {kind:'resume',before:'“Worked on weekly reports.”',beforeLabel:'Generic résumé bullet',after:'Automated weekly SQL reports',afterLabel:'Relevant experience'},
  {kind:'clock',before:'Spreadsheet entry',beforeLabel:'No follow-up date',after:'Follow up Friday',afterLabel:'Recruiter intro · Draft'},
];
export default function JourneyStage({movement=[1,1,1]}){
  return <div className={s.journey} data-demo="journey">
    <header className={s.journeyBar}><span>One application, three decisions</span><span>Example workflow</span></header>
    <div className={s.journeyGrid}>
      <h3 className={s.journeyBeforeTitle}>Traditional job search</h3><span aria-hidden="true"/><h3 className={s.journeyAfterTitle}>With Crafture</h3>
      {tiles.flatMap(({kind,before,beforeLabel,after,afterLabel},i)=>{
        const q=movement[i], moving=q>0&&q<1;
        return [
          <div key={kind+'before'} className={s.journeyBefore} data-kind={kind}><span className={s.journeyIcon}><Icon type={kind}/></span><div><small>{beforeLabel}</small><strong>{before}</strong></div></div>,
          <div key={kind+'path'} className={s.journeyPath} aria-hidden="true"><span style={{transform:'scaleX('+q+')'}}/><i data-moving={moving} style={{left:q*100+'%'}}/><Icon type="right"/></div>,
          <div key={kind+'after'} className={s.journeyAfter} data-ready={q>=.95} style={{transform:'translate3d('+(-16*(1-q))+'px,'+(7*(1-q))+'px,0)',opacity:.32+q*.68}}><span className={s.journeyIcon}><Icon type={kind}/></span><div><small>{afterLabel}</small><strong>{after}</strong></div></div>,
        ];
      })}
    </div>
  </div>;
}
