import Link from 'next/link';
import CaseFileMotion from './CaseFileMotion';
import ui from './resume-comparison.module.css';

export default function ResumeComparison() {
  return (
    <section className={ui.section} aria-labelledby="resume-comparison">
      <div className={ui.wrap}>
        <header className={ui.intro}>
          <p className={ui.eyebrow}>A job search example</p>
          <h2 id="resume-comparison">What should you fix first?</h2>
          <p>You’re applying for inventory analyst roles but not hearing back. Before rewriting your whole resume, compare one job posting with a project you’ve already done.</p>
        </header>
        <CaseFileMotion className={ui.caseFile}>
          <li className={ui.step}>
            <h3><span aria-hidden="true">01</span> What the job asks for</h3>
            <div className={ui.evidence}>
              <p className={ui.label}>Inventory Analyst · Job posting</p>
              <blockquote>“<mark>Reconcile inventory weekly</mark> and investigate discrepancies.”</blockquote>
            </div>
            <p>Check whether you’ve done the work, not just whether you’ve held the title.</p>
          </li>
          <li className={ui.step}>
            <h3><span aria-hidden="true">02</span> What your resume hides</h3>
            <div className={ui.evidence}>
              <p className={ui.label}>Before · Near the bottom</p>
              <p className={ui.placeholder}>Projects</p>
              <blockquote>“Helped with a <mark>warehouse inventory project</mark>.”</blockquote>
            </div>
            <p>You did weekly reconciliations, but that line doesn’t say so.</p>
          </li>
          <li className={ui.step}>
            <h3><span aria-hidden="true">03</span> What to change first</h3>
            <div className={ui.evidence}>
              <p className={ui.label}>After · Near the top</p>
              <blockquote>“<mark>Reconciled inventory weekly</mark> and investigated discrepancies between stock counts and system records.”</blockquote>
            </div>
            <p>Move that project up before you apply again. Keep the bullet true to what you did.</p>
          </li>
        </CaseFileMotion>
        <div className={ui.footer}>
          <p id="pricing">Start with a Career GPS preview. After a call with Crafture, we’ll email you the full report and a tailored, ATS-friendly resume for free.</p>
          <Link className={ui.primary} href="/product/career-gps">Explore Career GPS <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  );
}
