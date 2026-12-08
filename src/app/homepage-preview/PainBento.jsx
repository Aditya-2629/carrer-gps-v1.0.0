import styles from './pain-bento.module.css';

const groups = [
  {
    label:'Applications',
    title:'Applying but not hearing back?',
    symptoms:['You apply but don’t get interviews.','Your resume isn’t getting noticed.','Recruiters stop replying.','Your LinkedIn profile isn’t getting seen.'],
    icon:'inbox',
  },
  {
    label:'Interviews',
    title:'Getting interviews, but no offers?',
    symptoms:['Rejections come without feedback.','Interviews don’t turn into offers.','Your skills don’t match the roles you’re targeting.'],
    icon:'chat',
  },
  {
    label:'Career direction',
    title:'Not sure what to do next?',
    symptoms:['You aren’t sure which direction to take.','You’re learning skills without a clear goal.','You keep applying to roles that aren’t a good fit.'],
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

function ApplicationsIllustration(){
  return <div aria-hidden="true" className={styles.art}>
    <svg viewBox="0 0 435 190" width="435" height="190" fill="none">
      <path d="M23 164H412" stroke="#e1eacb" strokeDasharray="4 6"/>
      <g transform="translate(105 27) rotate(-11 70 60)">
        <rect width="139" height="121" rx="10" fill="#f2f7e5" stroke="#a2b584" strokeWidth="1.5"/>
        <path d="M18 30H92M18 46H114M18 62H106M18 78H77" stroke="#a2b584" strokeWidth="5" strokeLinecap="round"/>
      </g>
      <g className={styles.envelope}>
        <path d="M172 62l70-35a12 12 0 0 1 11 0l71 35v85a10 10 0 0 1-10 10H182a10 10 0 0 1-10-10V62Z" fill="#dafaac" stroke="#315443" strokeWidth="2"/>
        <path d="m175 66 72 51 74-51M175 150l50-44m96 44-51-44" stroke="#315443" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
      <circle cx="330" cy="60" r="18" fill="#f6c271" stroke="#315443" strokeWidth="1.5"/>
      <path d="M330 51v10l6 4" stroke="#315443" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </div>;
}

export default function PainBento(){
  return <section id="comparison" className={styles.section} aria-labelledby="job-search-problems">
    <div className={styles.wrap}>
      <header className={styles.intro}>
        <p>COMMON JOB SEARCH PROBLEMS</p>
        <h2 id="job-search-problems">Where is your job search getting stuck?</h2>
        <div>It can happen before the first interview, after it, or before you even know which roles to apply for.</div>
      </header>
      <div className={styles.grid}>
        {groups.map(group=><article key={group.icon} className={styles.tile} data-kind={group.icon}>
          <div className={styles.label}><span><Symbol name={group.icon}/></span>{group.label}</div>
          <h3>{group.title}</h3>
          <ul>{group.symptoms.map(symptom=><li key={symptom}>{symptom}</li>)}</ul>
          {group.icon==='inbox' && <ApplicationsIllustration/>}
        </article>)}
      </div>
    </div>
  </section>;
}
