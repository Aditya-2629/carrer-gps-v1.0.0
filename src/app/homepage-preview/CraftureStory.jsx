import Link from 'next/link';
import StorySequence from './StorySequence';
import story from './crafture-story.module.css';

const approach = [
  {
    label: 'Role requirements',
    title: <>Prepare weekly reports in <mark>SQL</mark></>,
    evidence: 'A Data Analyst posting asks for this work.',
    guidance: 'Compare the role with work you’ve done and note where replies stop.',
  },
  {
    label: 'Resume evidence',
    title: <>“<mark>Helped with sales reports</mark>”</>,
    evidence: 'The work is there. The bullet leaves out how you used SQL.',
    guidance: 'Check whether roles, resume evidence, or outreach could explain where your search stalls.',
  },
  {
    label: 'First fix',
    title: <>“<mark>Used SQL</mark> to automate weekly sales reports”</>,
    evidence: 'Name the work and the skill in the same bullet.',
    guidance: 'If the work fits, show it more clearly. If the role or message is the gap, start there.',
  },
];

const application = [
  {
    label: 'Job posting',
    title: 'Choose a role that fits',
    evidence: <>Support Specialist · <mark>Triage incoming support tickets</mark>.</>,
    guidance: 'Compare responsibilities with projects you’ve done. Similar titles can mean different work, so narrow your search if the responsibilities don’t fit.',
  },
  {
    label: 'Resume and LinkedIn',
    title: 'Show the same work in both places',
    evidence: <>“<mark>Triaged customer support tickets</mark> and routed urgent issues.”</>,
    guidance: 'Feature the relevant project or responsibility near the top of both, so a recruiter can see the connection quickly.',
  },
  {
    label: 'Recruiter outreach',
    title: 'Give the message a reason',
    evidence: <>“Hi Jordan, I saw your Support Specialist opening. I’ve <mark>triaged support tickets</mark> and would love to learn how your team handles urgent requests.”</>,
    guidance: 'Name the role or team, explain why you’re reaching out, and mention one relevant thing you’ve done.',
  },
];

const audiences = [
  ['first', 'First professional role in the U.S.', 'Use coursework, projects, or internships to show what you can do.'],
  ['switch', 'Changing roles or specialties', 'Identify the work and skills you can bring into a new role.'],
  ['return', 'Returning to work after a break', 'Bring the experience most relevant to your next role into view.'],
  ['work', 'Factoring in work authorization', 'Focus your search on roles that fit your work authorization needs.'],
];

export default function CraftureStory() {
  return (
    <>
      <section id="why" className={story.section} aria-labelledby="crafture-approach">
        <div className={story.wrap}>
          <header className={story.lead}>
            <p className={story.label}>WHY CRAFTURE</p>
            <h2 id="crafture-approach">Find the gap before you rewrite your resume.</h2>
            <p>When applications go quiet, check whether the roles fit your experience and whether your resume makes that experience easy to find. Crafture helps you decide what to fix first.</p>
          </header>
          <StorySequence label="Resume comparison example">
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
          <StorySequence label="Application walkthrough" interval={4200}>
            {application.map(({ label, title, evidence, guidance }) => (
              <article key={label} className={story.beat}>
                <p className={story.beatLabel}>{label}</p>
                <h3>{title}</h3>
                <blockquote className={story.sample}>{evidence}</blockquote>
                <p className={story.guidance}>{guidance}</p>
              </article>
            ))}
          </StorySequence>
        </div>
      </section>
      <section className={story.audience} aria-labelledby="crafture-audience">
        <div className={story.wrap}>
          <header className={story.lead}>
            <h2 id="crafture-audience">Who it’s for</h2>
            <p>Crafture is for people looking for work in the U.S. Start with the experience you have today, whether you’re applying for your first professional role or changing direction after years in the workforce.</p>
          </header>
          <StorySequence label="Audience examples" interval={2900}>
            {audiences.map(([kind, title, guidance]) => (
              <article key={kind} className={story.audienceCard}>
                <div className={story.route} data-route={kind} aria-hidden="true">
                  <i /><i /><i />
                </div>
                <h3>{title}</h3>
                <p className={story.guidance}>{guidance}</p>
              </article>
            ))}
          </StorySequence>
        </div>
      </section>
    </>
  );
}
