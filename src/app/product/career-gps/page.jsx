import { BrandHeader, BrandFooter, BriefBlock, BriefCards } from '../../../components/brief/BrandBrief';
import Link from 'next/link';
import Report from './Report';
import s from './career-gps.module.css';
import home from "../back-home.module.css";

const careerGpsWhatsAppNumber = '918401749316';
const whatsappDraft = (message) => 'https://wa.me/' + careerGpsWhatsAppNumber + '?text=' + encodeURIComponent(message);
const requestCta = 'Request Early Access';
const requestUrl = whatsappDraft('Hi Crafture team, I’d like early access to Career GPS. Could you share the assessment link and let me know how to get started?');
const demoRequestUrl = whatsappDraft('Hi Crafture team, I’d like to see a Career GPS demo. Could you let me know how to book one?');

export const metadata = {
  title: 'Career GPS | Find Your Job Search Bottleneck | Crafture',
  description: 'See where your job search in the USA is stalling, strengthen your resume and LinkedIn profile, and get a plan for what to fix first.',
  alternates: { canonical: '/product/career-gps' },
};

export default function CareerGpsPage() {
  return <div className={s.page+" brief-site"}>
    <BrandHeader action={requestUrl} actionText={requestCta}/><div className={s.shell}><Link href="/" className={home.back}><span aria-hidden="true">←</span> Back to home</Link></div>
    <main>
      <section className={s.hero+' '+s.shell} aria-labelledby="gps-title">
        <div>
          <p className={s.kicker}><span aria-hidden="true"/> CRAFTURE / CAREER GPS</p>
          <h1 id="gps-title">Find where your job search <em>gets stuck.</em></h1>
          <p className={s.lead}>Bring your resume, LinkedIn profile and last 90 days of job-search activity. Career GPS shows where you’re losing momentum and what to fix first.</p>
          <div className={s.actions}><a className={s.primary} data-brief-primary href={requestUrl}>{requestCta} <span aria-hidden="true">↗</span></a></div>
          <p className={s.note}>Request access on WhatsApp. The full report is available after a free call with Crafture.</p>
        </div>
        <div className="brief-hero-preview"><Report /></div>
      </section>
      <section className={s.shell+' '+s.signals} aria-label="What Career GPS checks">
        <article><span className={s.signalMark} aria-hidden="true">✓</span><div><b>Resume</b><p>Look for readability, relevant skills, and clearer evidence of your experience.</p></div></article>
        <article><span className={s.signalMark} aria-hidden="true">◎</span><div><b>Job-search activity</b><p>Bring your recent applications, recruiter screens, and interviews.</p></div></article>
        <article><span className={s.signalMark} aria-hidden="true">in</span><div><b>LinkedIn profile</b><p>See how your headline, About section, and resume tell the same story.</p></div></article>
      </section>
      <BriefBlock eyebrow="What Career GPS checks" title="More Than a Resume Review" tone="mint">
        <p className="brief-prose">Your resume is only one part of your job search. Career GPS also helps you examine your LinkedIn profile and recent job-search activity to understand where progress may be slowing down.</p>
        <p className="brief-prose">The goal is to look beyond individual documents and identify what deserves your attention first.</p>
      </BriefBlock>
      <section className={s.shell+' '+s.compare} aria-labelledby="compare-title">
        <div className={s.sectionTitle}><p className={s.kicker}>WHAT CHANGES</p><h2 data-product-section-title id="compare-title">Stop sending more of the same.</h2><p>One example: a candidate is getting recruiter calls but not reaching the technical round.</p></div>
        <div className={s.comparison}>
          <article className={s.before}><p className={s.kicker}>BEFORE</p><h3>More applications. Same unknown.</h3><ol className={s.compareSteps}><li><i aria-hidden="true">01</i><span>Send the same resume again.</span></li><li><i aria-hidden="true">02</i><span>List React without showing what you built or fixed.</span></li><li><i aria-hidden="true">03</i><span>Take another screen without a clear example ready.</span></li></ol></article>
          <article className={s.after}><p className={s.kicker}>WITH CAREER GPS</p><h3>One bottleneck. Three useful moves.</h3><ol className={s.compareSteps}><li><i aria-hidden="true">✓</i><span>Focus on the recruiter screen first.</span></li><li><i aria-hidden="true">✓</i><span>Show how you fixed the signup bug and tested it.</span></li><li><i aria-hidden="true">✓</i><span>Practice explaining that project in 60 seconds.</span></li></ol></article>
        </div>
      </section>
      <section className={s.detailSection} aria-labelledby="inside-title"><div className={s.shell+' '+s.detailLayout}>
        <div className={s.sectionTitle}><p className={s.kicker}>INSIDE THE REPORT</p><h2 data-product-section-title id="inside-title">A plan, not just a score.</h2><p>Explore one sample report. See how a market signal turns into a resume change, a clearer LinkedIn profile, or a task you can do this week.</p><div className={s.actions}><a className={s.secondary} href={demoRequestUrl}>Request a Career GPS Demo <span aria-hidden="true">↗</span></a></div><p className={s.note}>Opens WhatsApp with a draft request.</p></div>
        <Report detailed />
      </div></section>
      <BriefBlock eyebrow="Inside the report" title="What You’ll Find in Your Career GPS Report">
        <p className="brief-prose">Your report is designed to turn assessment findings into practical next steps. Depending on the information assessed, it may include:</p>
        <BriefCards items={[[ 'Assessment Overview','A summary of your current job-search situation.'],['Resume Insights','Areas where your experience and skills need clearer presentation.'],['LinkedIn Insights','Opportunities to improve your professional profile.'],['Job-Search Analysis','Understand where progress is slowing down.'],['Priority Areas','Identify what deserves attention first.'],['Action Plan','Practical recommendations to help you move forward.']]}/>
      </BriefBlock>
      <section className={s.process} aria-labelledby="process-title"><div className={s.shell}>
        <div className={s.sectionTitle}><p className={s.kicker}>HOW TO GET IT</p><h2 data-product-section-title id="process-title">How to Get Your Career GPS Report</h2></div>
        <BriefCards ordered items={[[ 'Request access and take the assessment','Ask for access on WhatsApp. Once you have it, add your resume, LinkedIn profile, and recent job-search activity.'],['Speak with Crafture','Connect with the team through a free call.'],['Get the full report','Review your Career GPS findings.'],['Get your tailored resume','Receive an ATS-friendly resume after the call.'],['Plan your next step','Review what to improve first.']]}/>
        <p className="brief-motto">Your assessment is the starting point. Your action plan is what comes next.</p>
      </div></section>
      <section className={s.shell+' '+s.close} id="get-started" aria-labelledby="start-title">
        <div><p className={s.kicker}>EARLY ACCESS</p><h2 data-product-section-title id="start-title">Get early access to Career GPS.</h2><p>Request early access on WhatsApp. Once you’ve completed the assessment, speak with the Crafture team to get your free report and tailored, ATS-friendly resume.</p><a className={s.primary} data-brief-primary href={requestUrl}>{requestCta} <span aria-hidden="true">↗</span></a></div>
        <div className={s.faq} aria-label="Career GPS frequently asked questions">
          <details><summary>Is the report free?</summary><p>Yes. Full report access follows a free call with the Crafture team.</p></details>
          <details><summary>What information should I prepare?</summary><p>Bring your current resume, LinkedIn profile, and what you know about your job-search activity over the last 90 days.</p></details>
          <details><summary>What do I get after the call?</summary><p>The full Career GPS report, including a job-search diagnosis and action plan, plus a tailored, ATS-friendly resume.</p></details>
          <details><summary>How long does the assessment take?</summary><p>The time depends on the information you provide. Follow any estimated completion time shown when you start.</p></details>
          <details><summary>Does Career GPS guarantee interviews or job offers?</summary><p>No. Career GPS provides assessment insights and recommendations. Hiring decisions remain with employers.</p></details>
          <details><summary>Is my information private?</summary><p>For details about how submitted information is collected and used, check any privacy notice shown before you submit your assessment, or ask the Crafture team.</p></details>
        </div>
      </section>
    </main>
    <BrandFooter/>
  </div>;
}
