import styles from './pain-bento.module.css';

const groups = [
  {
    label:'Applications',
    title:'No interviews yet',
    symptoms:['Applications don’t lead to interviews','Resume goes unnoticed','Recruiters stop replying','Few LinkedIn profile views'],
    icon:'inbox',
  },
  {
    label:'Interviews',
    title:'No offers yet',
    symptoms:['Rejected without feedback','Interviews don’t lead to offers','Your skills don’t match the roles you’re targeting'],
    icon:'chat',
  },
  {
    label:'Career direction',
    title:'Not sure where to start',
    symptoms:['Not sure which roles to pursue','Learning skills without a goal','Applying to jobs that don’t fit'],
    icon:'compass',
  },
];

function Symbol({name}) {
  return <svg viewBox="0 0 28 28" width="27" height="27" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {name==='inbox' && <><rect x="3" y="6" width="22" height="16" rx="3"/><path d="m5 8 9 7 9-7"/></>}
    {name==='chat' && <><path d="M24 14a10 10 0 0 1-10 10H5l2-5a10 10 0 1 1 17-5Z"/><path d="M10 14h8"/></>}
    {name==='compass' && <><circle cx="14" cy="14" r="10"/><path d="m18 10-2 6-6 2 2-6 6-2Z"/></>}
  </svg>;
}

export default function PainBento(){
  return <section id="comparison" className={styles.section} aria-labelledby="job-search-problems">
    <div className={styles.wrap}>
      <header className={styles.intro}>
        <h2 id="job-search-problems">Where are you getting stuck?</h2>
        <p>You might be trying to land a first interview, figure out why interviews stall, or decide which roles to pursue.</p>
      </header>
      <div className={styles.grid}>
        {groups.map(group=><article key={group.icon} className={styles.tile} data-kind={group.icon}>
          <div className={styles.label}><span><Symbol name={group.icon}/></span>{group.label}</div>
          <h3>{group.title}</h3>
          <ul>{group.symptoms.map(symptom=><li key={symptom}>{symptom}</li>)}</ul>
        </article>)}
      </div>
    </div>
  </section>;
}
