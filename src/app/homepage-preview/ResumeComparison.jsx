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
          <p>Applying for inventory analyst roles and hearing little back? Before rewriting your whole resume, compare one job posting with a project you’ve already done.</p>
        </header>
        <CaseFileMotion className={ui.caseFile}>
          <li className={ui.step}>
            <h3><span aria-hidden="true">01</span> The job posting</h3>
            <div className={ui.evidence}>
              <p className={ui.label}>What they need</p>
              <blockquote>“<mark>Reconcile inventory weekly</mark> and investigate stock discrepancies.”</blockquote>
            </div>
            <p>Check whether you’ve done that work, even if you’ve never held the job title.</p>
          </li>
          <li className={ui.step}>
            <h3><span aria-hidden="true">02</span> The resume today</h3>
            <div className={ui.evidence}>
              <p className={ui.label}>Before · Near the bottom</p>
              <p className={ui.placeholder}>Projects</p>
              <blockquote>“Helped with a <mark>warehouse inventory project</mark>.”</blockquote>
            </div>
            <p>You did reconcile inventory each week, but this bullet leaves that out.</p>
          </li>
          <li className={ui.step}>
            <h3><span aria-hidden="true">03</span> The first change</h3>
            <div className={ui.evidence}>
              <p className={ui.label}>After · Near the top</p>
              <blockquote>“<mark>Reconciled inventory weekly</mark> and checked why stock counts didn’t match our records.”</blockquote>
            </div>
            <p>Move the project higher on your resume before you apply again. Describe the work accurately and use the details you can stand behind.</p>
          </li>
        </CaseFileMotion>
        <div className={ui.footer}>
          <p id="pricing">Start with a Career GPS preview. After a call with Crafture, we’ll email you the full report and a tailored, ATS-friendly resume, both free.</p>
          <Link className={ui.primary} href="/product/career-gps">Explore Career GPS <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  );
}
