import Link from 'next/link';
import story from './crafture-story.module.css';
import BlurFade from './BlurFade';

const steps = [
  ['Pick a job you want', 'Start with one role and see what it asks for.'],
  ['Check where you’re stuck', 'Look at where replies stop: applications, interviews, or outreach.'],
  ['Make one change', 'Try a clearer resume bullet or a more personal message.'],
];

export default function CraftureStory() {
  return (
    <>
      <section id="why" className={story.section} aria-labelledby="crafture-approach">
        <div className={story.wrap}>
          <div className={story.lead}>
            <div><p className={story.label}>HOW IT WORKS</p><h2 id="crafture-approach">Start with one job.</h2></div>
            <div>
              <p>Built by people who’ve worked with job seekers and hiring teams.</p>
              <Link className={story.textLink} href="/about">About Crafture <span aria-hidden="true">→</span></Link>
            </div>
          </div>
          <ol className={story.steps}>
            {steps.map(([title, copy], i) => (
              <li key={title}>
                <BlurFade delay={i * .07}>
                  <span aria-hidden="true">0{i + 1}</span><h3>{title}</h3><p>{copy}</p>
                </BlurFade>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className={story.audience} aria-labelledby="crafture-audience">
        <div className={story.wrap}>
          <h2 id="crafture-audience">Who it’s for</h2>
          <ul className={story.roles}>
            <li>First U.S. job</li>
            <li>Career change</li>
            <li>Back to work after a break</li>
            <li>Job search with work authorization limits</li>
          </ul>
        </div>
      </section>
    </>
  );
}
