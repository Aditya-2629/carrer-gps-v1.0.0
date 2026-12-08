import Link from 'next/link';
import ui from './resume-comparison.module.css';

export default function ResumeComparison(){
  return <section className={ui.section} aria-labelledby="resume-comparison">
    <div className={ui.wrap}>
      <div className={ui.intro}>
        <p>HOW CRAFTURE HELPS</p>
        <h2 id="resume-comparison">See what changes before you apply again.</h2>
        <div>In this example, a Data Analyst posting asks for SQL. The candidate already has that experience, but their résumé doesn’t show where they used it.</div>
      </div>
      <div className={ui.comparison}>
        <article className={ui.before}>
          <div className={ui.tag}><b aria-hidden="true">−</b> Before</div>
          <h3>The skill is listed.</h3>
          <blockquote>“Skills: Excel, <mark>SQL</mark>, data analysis.”</blockquote>
          <p>A recruiter can see the keyword, but not how it helped you do the job.</p>
        </article>
        <article className={ui.after}>
          <div className={ui.tag}><b aria-hidden="true">+</b> After</div>
          <h3>There’s proof behind it.</h3>
          <blockquote>“Used <mark>SQL to automate weekly sales reporting.</mark>”</blockquote>
          <p>The bullet connects the skill to real work. No need to add a number you can’t back up.</p>
        </article>
      </div>
      <div className={ui.next}><strong>What changed:</strong> The résumé now shows how the candidate used a skill the role asks for. <Link href="/product/career-gps">Explore Career GPS</Link></div>
    </div>
  </section>;
}
