import Link from 'next/link';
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
      <Link className={s.brand} href="/homepage-preview">Crafture<span> / Career GPS</span></Link>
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
      <section className={s.process} aria-labelledby="process-title"><div className={s.shell}>
        <div className={s.sectionTitle}><p className={s.kicker}>HOW IT WORKS</p><h2 id="process-title">From scattered signals to a plan.</h2></div>
        <ol className={s.steps}>
          <li><span>01 / INPUT</span><h3>Share your job search</h3><p>Add your resume, LinkedIn profile and recent application activity.</p></li>
          <li><span>02 / DIAGNOSIS</span><h3>See what’s holding you back</h3><p>Spot where progress stalls and where target roles ask for evidence you haven’t shown.</p></li>
          <li><span>03 / NEXT STEP</span><h3>Know what to change first</h3><p>Start with a priority for this week, then use the longer-term plan to keep going.</p></li>
        </ol>
      </div></section>
      <section className={s.shell+' '+s.close} id="get-started" aria-labelledby="start-title">
        <div><p className={s.kicker}>YOUR NEXT MOVE</p><h2 id="start-title">Get a clear next step.</h2><p>Start the assessment, then speak with the Crafture team to get your full free report and a tailored, ATS-friendly resume.</p><a className={s.primary} href={assessment}>Start assessment <span aria-hidden="true">↗</span></a></div>
        <details><summary>What’s in the report?</summary><p>A job-search diagnosis and action plan, a Resume Lab review, and LinkedIn headline and About suggestions.</p></details>
      </section>
    </main>
    <footer className={s.shell+' '+s.footer}><Link href="/homepage-preview#products">← Explore all Crafture products</Link><span>Crafture / Career GPS</span></footer>
  </div>;
}
