import Link from 'next/link';
import ui from './crafture-proof.module.css';

const deliverables = [
  ['A report that shows where to start', 'See where your search is getting stuck: before recruiters respond, after interviews, or when the roles you target don’t match your experience. The report explains which issue to tackle first.'],
  ['A resume tailored to your target roles', 'Get an ATS-friendly resume that makes relevant projects and responsibilities easier to find. The goal is to show work you’ve actually done, not add skills or numbers you can’t support.'],
  ['A plan you can act on this week', 'Start with a short list of priorities. That might mean narrowing your target roles, updating your LinkedIn headline, or adding one concrete example to your resume.'],
];

export function WhatYouGet(){
  return <section id="pricing" className={ui.offerSection} aria-labelledby="career-gps-deliverables">
    <div className={ui.wrap}>
      <div className={ui.offerIntro}>
        <p className={ui.eyebrow}>What you get with Career GPS</p>
        <h2 id="career-gps-deliverables">Know what to work on before you apply again.</h2>
        <p>Start with a preview. Book a call with Crafture and, after the conversation, we’ll email you the full report for free and a tailored ATS-friendly resume.</p>
      </div>
      <div className={ui.deliverableGrid}>
        {deliverables.map(([title,copy],index)=><article className={ui.deliverable} key={title}>
          <span className={ui.icon} aria-hidden="true">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              {index===0 && <><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 8h8m-8 4h8m-8 4h5"/></>}
              {index===1 && <><path d="M5 3h10l4 4v14H5zM15 3v4h4M8 11h8m-8 4h8"/></>}
              {index===2 && <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4m8-4v4m-8 7 2 2 5-5"/></>}
            </svg>
          </span>
          <h3>{title}</h3><p>{copy}</p>
        </article>)}
      </div>
      <Link className={ui.primary} href="/product/career-gps">Explore Career GPS</Link>
    </div>
  </section>;
}

export function BuiltFromHiring(){
  return <section className={ui.trustSection} aria-labelledby="built-from-hiring">
    <div className={ui.trustGrid}>
      <div>
        <p className={ui.eyebrow}>The people behind Crafture</p>
        <h2 id="built-from-hiring">Built by people who’ve worked on both sides of hiring.</h2>
        <p>Yash and Vidhi Trivedi worked with candidates, recruiters, and staffing teams. They saw how often people were told to rewrite a resume or take another course before anyone understood what was holding them back. That’s what Crafture was built to change.</p>
        <Link className={ui.textLink} href="/about">Meet the founders</Link>
      </div>
      <dl className={ui.founders}>
        <div><dt>Vidhi Trivedi</dt><dd>Founder &amp; CEO. Leads career guidance and brings the problems candidates face into what Crafture builds.</dd></div>
        <div><dt>Yash Trivedi</dt><dd>Co-Founder &amp; COO. Brings experience in recruiting, candidate placement, and business operations.</dd></div>
      </dl>
    </div>
  </section>;
}
