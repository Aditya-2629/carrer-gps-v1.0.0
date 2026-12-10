import Link from 'next/link';
import Image from 'next/image';
import careerLogo from '../../../../public/assets/images/crafture-gps-logo.jpg';
import Report from './Report';
import s from './career-gps.module.css';
import home from "../back-home.module.css";

const assessment = process.env.NEXT_PUBLIC_APP_URL || 'https://carrer-gps-asess.onrender.com';

export const metadata = {
  title: 'Career GPS | Find Your Job Search Bottleneck | Crafture',
  description: 'See where your job search in the USA is stalling, strengthen your resume and LinkedIn profile, and get a plan for what to fix first.',
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};

export default function CareerGpsPage() {
  return <div className={s.page}>
    <header className={s.shell}><nav className={s.nav} aria-label="Career GPS navigation">
      <Link className={s.brand} href="/homepage-preview" aria-label="Crafture homepage"><Image src={careerLogo} alt="" className={s.productLogo}/><span className={s.brandName}>Career GPS</span></Link>
      <a className={s.navAction} href="#get-started">Get started <span aria-hidden="true">↗</span></a>
    </nav>
      <Link href="/homepage-preview" className={home.back}><span aria-hidden="true">←</span> Back to home</Link>
    </header>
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
      <section className={s.shell+' '+s.signals} aria-label="What Career GPS checks">
        <article><span className={s.signalMark} aria-hidden="true">✓</span><div><b>100+ resume checks</b><p>From ATS readability to relevant skills and the evidence behind them.</p></div></article>
        <article><span className={s.signalMark} aria-hidden="true">◎</span><div><b>Real job descriptions from the USA</b><p>Compare your experience with what employers ask for. Market scans can cover 90+ postings; coverage varies by role.</p></div></article>
        <article><span className={s.signalMark} aria-hidden="true">in</span><div><b>A separate LinkedIn review</b><p>See how your headline, About section, and resume tell the same story.</p></div></article>
      </section>
      <section className={s.shell+' '+s.compare} aria-labelledby="compare-title">
        <div className={s.sectionTitle}><p className={s.kicker}>WHAT CHANGES</p><h2 id="compare-title">Stop sending more of the same.</h2><p>One example: a candidate is getting recruiter calls but not reaching the technical round.</p></div>
        <div className={s.comparison}>
          <article className={s.before}><p className={s.kicker}>BEFORE</p><h3>More applications. Same unknown.</h3><ol className={s.compareSteps}><li><i aria-hidden="true">01</i><span>Send the same resume again.</span></li><li><i aria-hidden="true">02</i><span>List React without showing what you built or fixed.</span></li><li><i aria-hidden="true">03</i><span>Take another screen without a clear example ready.</span></li></ol></article>
          <article className={s.after}><p className={s.kicker}>WITH CAREER GPS</p><h3>One bottleneck. Three useful moves.</h3><ol className={s.compareSteps}><li><i aria-hidden="true">✓</i><span>Focus on the recruiter screen first.</span></li><li><i aria-hidden="true">✓</i><span>Show how you fixed the signup bug and tested it.</span></li><li><i aria-hidden="true">✓</i><span>Practice explaining that project in 60 seconds.</span></li></ol></article>
        </div>
      </section>
      <section className={s.detailSection} aria-labelledby="inside-title"><div className={s.shell+' '+s.detailLayout}>
        <div className={s.sectionTitle}><p className={s.kicker}>INSIDE THE REPORT</p><h2 id="inside-title">A plan, not just a score.</h2><p>Explore one sample report. See how a market signal turns into a resume change, a clearer LinkedIn profile, or a task you can do this week.</p></div>
        <Report detailed />
      </div></section>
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
