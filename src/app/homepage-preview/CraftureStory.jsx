import Link from 'next/link';
import AudienceReveal from './AudienceReveal';
import ApplicationMotion from './ApplicationMotion';
import StorySequence from './StorySequence';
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
            <p>Crafture is for people looking for work in the U.S. Start with the experience you have today, whether you’re applying for your first professional role or changing direction after years in the workforce.</p>
          </header>
          <AudienceReveal>
            {audiences.map(([title, guidance]) => (
              <li key={title} className={story.audienceCard}>
                <h3 className={story.audienceHeading}>{title}</h3>
                <p className={story.guidance}><strong>First step:</strong> {guidance}</p>
              </li>
            ))}
          </AudienceReveal>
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
            <p>When applications go quiet, check whether the roles fit your experience and where you stop hearing back. Crafture helps you decide where to focus first, from the roles you target to how you show your skills and reach out.</p>
          </header>
          <StorySequence label="Role selection example">
            {approach.map(({ label, title, evidence, guidance }) => (
              <article key={label} className={story.beat}>
                <p className={story.beatLabel}>{label}</p>
                <div className={story.sample}>
                  <h3>{title}</h3>
                  <p>{evidence}</p>
                </div>
                <p className={story.guidance}>{guidance}</p>
              </article>
            ))}
          </StorySequence>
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
          <ol className={story.applicationGuidance}>
            {application.map(({ label, title, guidance }) => (
              <li key={label} className={story.beat}>
                <p className={story.beatLabel}>{label}</p>
                <h3>{title}</h3>
                <p className={story.guidance}>{guidance}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
