import Link from 'next/link';
import story from './crafture-story.module.css';
import BlurFade from './BlurFade';

const steps=[
  ['Understand your search','Start with your experience, target roles, and where you stop hearing back.'],
  ['Find what’s holding you back','Check whether the problem is the roles you’re targeting, how you show your skills, or how you reach out.'],
  ['Choose what to change first','Update one part of your résumé, narrow your search, or write a more relevant message.'],
];

export default function CraftureStory(){
  return <>
    <section id="why" className={story.section} aria-labelledby="crafture-approach">
      <div className={story.wrap}>
        <div className={story.lead}>
          <div><p className={story.label}>WHY CRAFTURE</p><h2 id="crafture-approach">Find the problem before you fix it.</h2></div>
          <div><p>Not getting interviews doesn’t always mean you need a new résumé. You might be applying for the wrong roles, or your résumé might not show the skills those roles ask for.</p><p>Crafture helps you tell the difference and choose what to work on first.</p><Link className={story.textLink} href="/about">About Crafture <span aria-hidden="true">→</span></Link></div>
        </div>
        <ol className={story.steps}>{steps.map(([title,copy],i)=><li key={title}><BlurFade delay={i*.07}><span aria-hidden="true">0{i+1}</span><h3>{title}</h3><p>{copy}</p></BlurFade></li>)}</ol>
      </div>
    </section>
    <section className={story.audience} aria-labelledby="crafture-audience">
      <div className={story.wrap}>
        <p className={story.label}>WHO WE HELP</p><h2 id="crafture-audience">Searching for a job in the U.S.?</h2>
        <p>Start wherever you are, whether you’re applying for your first role or changing direction after years of experience.</p>
        <ul className={story.roles}><li>Early in your career</li><li>Switching roles or specialties</li><li>Returning to work after a break</li><li>Applying with work authorization constraints</li></ul>
      </div>
    </section>
  </>;
}
