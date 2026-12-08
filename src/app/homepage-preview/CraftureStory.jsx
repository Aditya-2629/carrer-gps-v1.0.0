import Link from 'next/link';
import AudienceReveal from './AudienceReveal';
import AudienceArt from './AudienceArt';
import ApplicationMotion from './ApplicationMotion';
import story from './crafture-story.module.css';
import presentation from './preview.module.css';

const approach = [
  {
    label: 'Your experience',
    title: <>You’ve <mark>checked stock counts</mark> in a warehouse</>,
    evidence: 'Use work you can point to as your starting point.',
    guidance: 'Pick a role, compare its responsibilities with your experience, and note where replies stop.',
  },
  {
    label: 'Compare the work',
    title: <>Two jobs say <mark>Operations Coordinator</mark></>,
    evidence: 'One tracks stock discrepancies. The other schedules field crews.',
    guidance: 'A familiar title can hide a different job. Compare the work each posting actually asks for.',
  },
  {
    label: 'Choose your next move',
    title: <>Start with the <mark>inventory-focused role</mark></>,
    evidence: 'Your stock-count experience gives you something specific to show.',
    guidance: 'If the work fits but your experience is hard to spot, surface it. If replies stall in outreach, try a more specific message.',
  },
];

const application = [
  {
    label: 'Job posting',
    title: 'Choose a role that fits',
    guidance: 'Compare responsibilities with projects you’ve done. Similar titles can mean different work, so narrow your search if the responsibilities don’t fit.',
  },
  {
    label: 'Resume and LinkedIn',
    title: 'Show the same work in both places',
    guidance: 'Feature the relevant project or responsibility near the top of both, so a recruiter can see the connection quickly.',
  },
  {
    label: 'Recruiter outreach',
    title: 'Give the message a reason',
    guidance: 'Name the role or team, explain why you’re reaching out, and mention one relevant thing you’ve done.',
  },
];

const audiences = [
  [
    "Students",
    "Pick a class project, coursework, or internship that matches one responsibility in a job posting."
  ],
  [
    "Recent grads",
    "For your first U.S. role, put a relevant project or internship near the top of your resume."
  ],
  [
    "Early-career professionals",
    "Use a specific example from work to show what you can already do, especially when switching roles."
  ]
];

const otherSituations = [
  ['Changing roles or specialties', 'Compare one target job posting with work you’ve already done. Lead with a task you’ve handled that the new role also asks for.'],
  ['Returning to work after a break', 'Pick one project from before your break that’s relevant to your target role. Put it near the top of your resume so it’s easy to find.'],
  ['Factoring in work authorization', 'Check each posting for work authorization or sponsorship language before tailoring your application. If it’s unclear, ask the recruiter.'],
];

export default function CraftureStory() {
  return (
    <>
      <section className={story.audience} aria-labelledby="crafture-audience">
        <div className={story.wrap}>
          <header className={story.lead}>
            <h2 id="crafture-audience">Who it’s for</h2>
            <p>Start with the experience you have, wherever you are in your U.S. job search.</p>
          </header>
          <AudienceReveal>
            {audiences.map(([title, guidance],index) => (
              <li key={title} className={story.audienceCard}>
                <h3 className={story.audienceHeading}>{title}</h3>
                <div className={story.audienceBody}>
                  <div className={story.audienceArt}><AudienceArt variant={index}/></div>
                  <div>
                    <p className={story.audiencePrompt}>{['Show a project','Land your first U.S. role','Show what you’ve done at work'][index]}</p>
                    <p className={story.guidance}>{guidance}</p>
                  </div>
                </div>
              </li>
            ))}
          </AudienceReveal>
          <p className={story.notesLabel}>Also useful if you’re…</p>
          <ul className={story.audienceNotes} role="list" aria-label="Other job search situations">
            {otherSituations.map(([title,guidance])=>(
              <li key={title}><strong>{title}:</strong> {guidance}</li>
            ))}
          </ul>
        </div>
      </section>
      <section id="why" className={story.section} aria-labelledby="crafture-approach">
        <div className={story.wrap}>
          <header className={story.lead}>
            <p className={story.label}>WHY CRAFTURE</p>
            <h2 id="crafture-approach">Start with work that fits <span className={presentation.displayAccent}>your experience.</span></h2>
            <p>When applications go quiet, check the role, the evidence in your résumé, and what you say when you reach out.</p>
          </header>
          <ol className={story.checklist} aria-label="Crafture’s job search approach">
            <li><span>01</span><div><strong>Check the role</strong><p>Compare the work, not just the title.</p></div></li>
            <li><span>02</span><div><strong>Find your evidence</strong><p>Show where you’ve done similar work.</p></div></li>
            <li><span>03</span><div><strong>Choose a next step</strong><p>Fix what’s unclear before you apply again.</p></div></li>
          </ol>
          <details className={story.detailPanel}>
            <summary>See the role-selection example <span aria-hidden="true">+</span></summary>
            <ol className={story.exampleText}>
              {approach.map(({label,title,evidence,guidance})=><li key={label}><strong>{title}</strong><p>{evidence} {guidance}</p></li>)}
            </ol>
          </details>
          <div className={story.trust}>
            <p>Crafture was built by people who’ve worked with job seekers and hiring teams.</p>
            <Link className={story.textLink} href="/about">About Crafture <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
      <section className={story.practical} aria-labelledby="crafture-practical">
        <div className={story.wrap}>
          <h2 id="crafture-practical">Make your next application more specific.</h2>
          <ApplicationMotion />
          <details className={story.detailPanel}>
            <summary>Read the application tips <span aria-hidden="true">+</span></summary>
          <ol className={story.applicationGuidance}>
            {application.map(({ label, title, guidance }) => (
              <li key={label} className={story.beat}>
                <p className={story.beatLabel}>{label}</p>
                <h3>{title}</h3>
                <p className={story.guidance}>{guidance}</p>
              </li>
            ))}
          </ol>
          </details>
        </div>
      </section>
    </>
  );
}
