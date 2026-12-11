import ui from './about.module.css';

function Mark({ kind }) {
  const marks = {
    inbox: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 12 5 1 1 2h6l1-2 5-1"/></>,
    phone: <path d="M7 3h3l1.5 4-2 2c1.2 2.3 3.1 4.2 5.5 5.5l2-2 4 1.5v3a3 3 0 0 1-3.2 3A17.8 17.8 0 0 1 4 6.2 3 3 0 0 1 7 3Z"/>,
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{marks[kind]}</svg>;
}

const paths = [
  { icon: 'inbox', label: 'Find your direction', action: 'Career GPS helps you see what to work on first.' },
  { icon: 'phone', label: 'Keep outreach organized', action: 'Crafture Network keeps messages, schedules, and follow-ups together.' },
];

export default function AboutStory() {
  return <figure className={ui.heroStory} aria-labelledby="about-story-caption">
    <figcaption id="about-story-caption"><span aria-hidden="true" /> Tools for your next career move.</figcaption>
    <ol className={ui.storyPaths}>
      {paths.map(({ icon, label, action }) => <li key={icon}>
        <div className={ui.storySignal}><Mark kind={icon}/><strong>{label}</strong></div>
        <div className={ui.storyNext}><span aria-hidden="true">↳</span><div>{action}</div></div>
      </li>)}
    </ol>
    <div className={ui.storyConclusion}><svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m4 10 4 4 8-8"/></svg><strong>Start a job hunt or plan your next switch.</strong></div>
  </figure>;
}
