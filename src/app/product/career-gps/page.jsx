import Link from 'next/link';
import Image from 'next/image';
import careerLogo from '../../../../public/assets/images/crafture-gps-logo.jpg';
import Report from './Report';
import s from './career-gps.module.css';

const assessment = process.env.NEXT_PUBLIC_APP_URL || 'https://carrer-gps-asess.onrender.com';

export const metadata = {
  title: 'Career GPS | Find Your Job Search Bottleneck | Crafture',
  description: 'See where your U.S. job search is stalling, strengthen your resume and LinkedIn profile, and get a plan for what to fix first.',
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};

export default function CareerGpsPage() {
  return <div className={s.page}>
    <header className={s.shell}><nav className={s.nav} aria-label="Career GPS navigation">
      <Link className={s.brand} href="#gps-title" aria-label="Career GPS, top of page"><Image src={careerLogo} alt="" className={s.productLogo}/><span className={s.brandName}>Career GPS</span></Link>
      <a className={s.navLink} href="#report">Sample report</a>
      <a className={s.navAction} href="#get-started">Get started <span aria-hidden="true">↗</span></a>
    </nav></header>
    <main>
      <section className={s.hero+' '+s.shell} aria-labelledby="gps-title">
        <div>
          <p className={s.kicker}><span aria-hidden="true"/> CRAFTURE / CAREER GPS</p>
          <h1 id="gps-title">Find where your job search <em>gets stuck.</em></h1>
          <p className={s.lead}>Bring your resume, LinkedIn profile and last 90 days of job-search activity. Career GPS shows where you’re losing momentum and what to fix first.</p>
          <div className={s.actions}><a className={s.primary} href="#get-started">Get your free report <span aria-hidden="true">↗</span></a><a className={s.secondary} href="#report">Explore the sample <span aria-hidden="true">↓</span></a></div>
          <p className={s.note}>Full report access follows a free call with Crafture.</p>
        </div>
        <Report />
      </section>
      <section className={s.shell+' '+s.deliverables} aria-labelledby="inside-title">
        <div className={s.sectionTitle}><p className={s.kicker}>WHAT YOU GET</p><h2 id="inside-title">A plan, not just a score.</h2><p>Three parts of the report, one clear next step.</p></div>
        <div className={s.deliverableGrid}>
          <article className={s.deliverable}><p className={s.kicker}>01 / OVERVIEW</p><h3>Know what to fix this week.</h3><p>See your top priority and a 30-, 60-, and 90-day roadmap.</p>
            <div className={s.sampleCard}><span>THIS WEEK · EXAMPLE</span><b>Practice one strong project story</b><ol className={s.roadmap} aria-label="Example job-search roadmap"><li><b>30 days</b>Test your pitch</li><li><b>60 days</b>Build skill evidence</li><li><b>90 days</b>Review progress</li></ol></div>
          </article>
          <article className={s.deliverable}><p className={s.kicker}>02 / RESUME LAB</p><h3>Show proof, not just skills.</h3><p>See what’s missing and how a STAR rewrite makes your real work clearer.</p>
            <div className={s.sampleCard}><span>BEFORE · EXAMPLE</span><p>Helped with weekly reporting.</p><span>AFTER · STAR REWRITE</span><p><mark>Reconciled order data with SQL</mark> and flagged discrepancies before the weekly operations review.</p></div>
          </article>
          <article className={s.deliverable}><p className={s.kicker}>03 / LINKEDIN STUDIO</p><h3>Make your target role clear.</h3><p>Get headline and About suggestions grounded in your experience.</p>
            <div className={s.sampleCard}><span>HEADLINE · EXAMPLE</span><b>Data Analyst | SQL and Operations Reporting</b><span>ABOUT · OPENING</span><p>I use SQL to turn order data into weekly reports that help teams spot discrepancies.</p></div>
          </article>
        </div>
      </section>
      <section className={s.process} aria-labelledby="process-title"><div className={s.shell}>
        <div className={s.sectionTitle}><p className={s.kicker}>HOW TO GET IT</p><h2 id="process-title">From assessment to action.</h2></div>
        <ol className={s.steps}>
          <li><span>01 / INPUT</span><h3>Share your job search</h3><p>Add your resume, LinkedIn profile and recent application activity.</p></li>
          <li><span>02 / ASSESSMENT</span><h3>See what’s holding you back</h3><p>Complete the assessment to see where your job search stalls and what your application is missing.</p></li>
          <li><span>03 / FREE CALL</span><h3>Get your full report</h3><p>Speak with the Crafture team for full report access and a tailored, ATS-friendly resume.</p></li>
        </ol>
      </div></section>
      <section className={s.shell+' '+s.close} id="get-started" aria-labelledby="start-title">
        <div><p className={s.kicker}>YOUR NEXT MOVE</p><h2 id="start-title">Get a clear next step.</h2><p>Start the assessment, then speak with the Crafture team to get your full free report and a tailored, ATS-friendly resume.</p><a className={s.primary} href={assessment}>Start assessment <span aria-hidden="true">↗</span></a></div>
        <div className={s.faq} aria-label="Career GPS frequently asked questions">
          <details><summary>Is the report free?</summary><p>Yes. Full report access follows a free call with the Crafture team.</p></details>
          <details><summary>What do I need to start?</summary><p>Bring your current resume, LinkedIn profile, and what you know about your job-search activity over the last 90 days.</p></details>
          <details><summary>What do I get after the call?</summary><p>The full Career GPS report, including a job-search diagnosis and action plan, plus a tailored, ATS-friendly resume.</p></details>
        </div>
      </section>
    </main>
    <footer className={s.shell+' '+s.footer}><Link href="/homepage-preview#products">← Explore all Crafture products</Link><span>Crafture / Career GPS</span></footer>
  </div>;
}
