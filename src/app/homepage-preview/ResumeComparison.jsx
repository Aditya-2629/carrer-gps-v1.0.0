import Link from 'next/link';
import CaseFileMotion from './CaseFileMotion';
import ui from './resume-comparison.module.css';

export default function ResumeComparison() {
  return (
    <section className={ui.section} aria-labelledby="resume-comparison">
      <div className={ui.wrap}>
        <header className={ui.intro}>
          <p className={ui.eyebrow}>Example: Inventory analyst</p>
          <h2 id="resume-comparison">What should you fix first?</h2>
          <p>No replies yet? Compare one job posting with one project you’ve done.</p>
        </header>
        <CaseFileMotion className={ui.caseFile}>
          <li className={ui.step}>
            <h3><span aria-hidden="true">01</span> The job posting</h3>
            <div className={ui.evidence}>
              <p className={ui.label}>What they need</p>
              <blockquote>“<mark>Reconcile inventory weekly</mark> and look into stock errors.”</blockquote>
            </div>
          </li>
          <li className={ui.step}>
            <h3><span aria-hidden="true">02</span> The resume today</h3>
            <div className={ui.evidence}>
              <p className={ui.label}>Before · Near the bottom</p>
              <p className={ui.placeholder}>Projects</p>
              <blockquote>“Helped with a <mark>warehouse inventory project</mark>.”</blockquote>
            </div>
          </li>
          <li className={ui.step}>
            <h3><span aria-hidden="true">03</span> The first change</h3>
            <div className={ui.evidence}>
              <p className={ui.label}>After · Near the top</p>
              <blockquote>“<mark>Reconciled inventory weekly</mark> and checked why stock counts didn’t match our records.”</blockquote>
            </div>
            <p>Move this project up before you apply again.</p>
          </li>
        </CaseFileMotion>
        <div className={ui.footer}>
          <p id="pricing">After a call with Crafture, we’ll email your free report and a resume tailored to the jobs you want.</p>
          <Link className={ui.primary} href="/product/career-gps">Explore Career GPS <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  );
}
