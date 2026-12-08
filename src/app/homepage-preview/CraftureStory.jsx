import Link from 'next/link';
import story from './crafture-story.module.css';
import BlurFade from './BlurFade';

const steps = [
  ['Understand your search', 'Pick a role you want. Compare what it asks for with your experience, then note where you stop hearing back.'],
  ['Find what’s holding you back', 'Look at where replies stop across applications, interviews, and outreach. Check whether the gap is in the roles you target, how you show your skills, or how you reach out.'],
  ['Choose what to change first', 'Narrow your search, rewrite one resume bullet, or draft a more relevant message based on what you found.'],
];

export default function CraftureStory() {
  return (
    <>
      <section id="why" className={story.section} aria-labelledby="crafture-approach">
        <div className={story.wrap}>
          <header className={story.lead}>
            <p className={story.label}>WHY CRAFTURE</p>
            <h2 id="crafture-approach">Find the gap before you rewrite your resume.</h2>
            <p>When applications go quiet, check two things first. Do the roles fit the work you’ve done? Can someone scanning your resume see the skills those roles ask for? Crafture helps you tell where the gap is so you can spend your time on the change that makes sense.</p>
            <p>Crafture was built by people who’ve worked with job seekers and hiring teams.</p>
            <Link className={story.textLink} href="/about">About Crafture <span aria-hidden="true">→</span></Link>
          </header>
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
      <section className={story.practical} aria-labelledby="crafture-practical">
        <div className={story.wrap}>
          <h2 id="crafture-practical">Make your next application more specific.</h2>
          <div className={story.examples}>
            <article>
              <h3>Choose roles that fit your experience.</h3>
              <p>Compare the responsibilities in the job posting with projects you’ve done. Two jobs can have the same title and ask for different work. If there’s a big gap, narrow your search to roles where your experience carries over.</p>
            </article>
            <article>
              <h3>Make your resume and LinkedIn profile tell the same story.</h3>
              <p>Feature the same kind of work in both places. Put a relevant project or responsibility near the top so a recruiter can see how your experience fits at a glance.</p>
            </article>
            <article>
              <h3>Give people a reason to reply.</h3>
              <p>When you reach out to a recruiter or hiring manager, mention the role or team, say why you’re reaching out, and share one example of related work. Use that detail to make each message specific to the person receiving it.</p>
            </article>
          </div>
        </div>
      </section>
      <section className={story.audience} aria-labelledby="crafture-audience">
        <div className={story.wrap}>
          <h2 id="crafture-audience">Who it’s for</h2>
          <p>Crafture is for people looking for work in the U.S. Start with the experience you have today, whether you’re applying for your first professional role or changing direction after years in the workforce.</p>
          <ul className={story.roles}>
            <li>Looking for your first professional role in the U.S.</li>
            <li>Switching roles or specialties</li>
            <li>Returning to work after a break</li>
            <li>Factoring work authorization into your search</li>
          </ul>
        </div>
      </section>
    </>
  );
}
