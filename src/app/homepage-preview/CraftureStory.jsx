import Link from 'next/link';
import story from './crafture-story.module.css';
import BlurFade from './BlurFade';

const steps=[
  ['Understand your search','Start with your experience, target roles, and where you stop hearing back.'],
  ['Find what’s holding you back','Check whether the problem is the roles you’re targeting, how you show your skills, or how you reach out.'],
  ['Choose what to change first','Update one part of your resume, narrow your search, or write a more relevant message.'],
];

export default function CraftureStory(){
  return <>
    <section id="why" className={story.section} aria-labelledby="crafture-approach">
      <div className={story.wrap}>
        <div className={story.lead}>
          <div><p className={story.label}>WHY CRAFTURE</p><h2 id="crafture-approach">Find the problem before you fix it.</h2></div>
          <div><p>Not getting interviews doesn’t always mean you need a new resume. You might be applying for the wrong roles, or your resume might not show the skills those roles ask for.</p><p>Crafture helps you tell the difference and choose what to work on first.</p><p>Crafture was built by people who’ve worked with job seekers and hiring teams.</p><Link className={story.textLink} href="/about">About Crafture <span aria-hidden="true">→</span></Link></div>
        </div>
        <ol className={story.steps}>{steps.map(([title,copy],i)=><li key={title}><BlurFade delay={i*.07}><span aria-hidden="true">0{i+1}</span><h3>{title}</h3><p>{copy}</p></BlurFade></li>)}</ol>
      </div>
    </section>
    <section className={story.practical} aria-labelledby="crafture-practical">
      <div className={story.wrap}>
        <p className={story.label}>WHAT YOU CAN WORK ON</p>
        <h2 id="crafture-practical">Make your next application more specific.</h2>
        <div className={story.examples}>
          <article><h3>Choose roles that fit your experience.</h3><p>Compare what the job actually asks you to do with projects you’ve done. A similar title doesn’t always mean the work is the same. If the gap is large, narrow the search before rewriting your resume.</p></article>
          <article><h3>Make your resume and LinkedIn agree.</h3><p>Show the same kind of work in both places. Put the most relevant project or responsibility near the top, so someone scanning your profile sees why it fits the role.</p></article>
          <article><h3>Give people a reason to reply.</h3><p>Use the role or team as your starting point. Explain why you’re reaching out and mention one relevant thing you’ve done, instead of sending the same message to everyone.</p></article>
        </div>
      </div>
    </section>
    <section className={story.audience} aria-labelledby="crafture-audience">
      <div className={story.wrap}>
        <p className={story.label}>WHO WE HELP</p><h2 id="crafture-audience">Searching for a job in the U.S.?</h2>
        <p>Start wherever you are, whether you’re applying for your first role or changing direction after years of experience.</p>
        <ul className={story.roles}><li>Looking for your first professional role</li><li>Switching roles or specialties</li><li>Returning to work after a break</li><li>Factoring work authorization into your search</li></ul>
      </div>
    </section>
  </>;
}
