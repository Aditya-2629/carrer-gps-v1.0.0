import { BrandHeader, BrandFooter, BriefBlock, RouteFlow, assessmentCta, assessmentPath } from '../../components/brief/BrandBrief';
import Link from 'next/link';
import Image from 'next/image';
import IntroShell from './IntroShell';
import PunchMotion from './PunchMotion';
import ScrollReveal from './ScrollReveal';
import ReviewCarousel from './ReviewCarousel';
import Report from '../product/career-gps/Report';
import { DirectedReport } from './DemoDirection';
import story from './crafture-story.module.css';
import { PrepLink } from './PunchInteractions';
import Icon from './PunchIcon';
import { brief } from './punch-copy';
import s from './punch.module.css';

const icons=['resume','find','target','up','connect','prep','clock','grid'];
const steps=[
 ['Find the stage where progress stops.','Career GPS uses your 90-day numbers to show where applications, recruiter screens, and interviews stop converting.','In this example, 25 recruiter screens didn’t turn into a technical round.'],
 ['Check your skills against your work.','Compare your resume and LinkedIn with the skills jobs in the USA ask for. Find what’s listed without a supporting example.','Data Analyst example: SQL is listed, but the resume doesn’t show the weekly reporting project.'],
 ['Rewrite one bullet around real evidence.','Use STAR to show the work and who it helped. Keep market keywords only if the experience supports them.','Before: “Worked on weekly reports.” After: “Automated weekly SQL reports so product managers could spot customer drop-offs.”'],
];
const painLinks=['/product/career-gps','/product/career-gps','/product/career-gps','/product/networker','/product/networker','#interview-prep','/product/networker','#how-it-works'];
export default function PunchHome(){
  return <div className={s.site+" brief-site"} id="top"><IntroShell showSkip={false}>
    <a href="#homepage-main" className={s.skip}>Skip to content</a>
    <BrandHeader homepage />
    <main id="homepage-main" tabIndex={-1}>
      <ScrollReveal />
      <section className={s.hero} id="hero" aria-labelledby="hero-title"><div className={s.wrap}>
        <div className={s.heroGrid+" "+story.heroGrid}><div className={s.heroCopy} data-scroll-hero>
          <p className={s.eyebrow}><span aria-hidden="true"/> Career platform for the USA</p>
          <h1 id="hero-title"><span className={s.heroCareer}>Your Career.</span>{' '}<span className={s.heroDirection}>Your Direction.</span>{' '}<em className={s.heroGps}>Your GPS<span className={s.heroPinStack}><svg className={s.heroPin} aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/></svg><span>.</span></span></em></h1>
          <p className={s.lead}>Understand what’s holding your job search back and identify the right next step.</p>
          <p className="brief-prose">Not every job-search problem needs another resume, course, or tool. Sometimes, you need to understand what’s actually holding you back.</p>
          <p className="brief-prose">Crafture helps you identify potential gaps, understand your priorities, and find a clearer direction for your career journey.</p>
          <div className={s.actions}><Link className={s.primary} data-brief-primary href={assessmentPath}>{assessmentCta} <Icon type="up"/></Link><Link className={s.secondary} href="#how-it-works">See How It Works <Icon type="down"/></Link></div>
        </div><div className={s.heroVisual+" brief-hero-preview"}><Report /></div></div>
      </div></section>

      <section className={s.pain} aria-labelledby="pain-title"><div className={s.wrap}>
        <div className={s.sectionHead} data-scroll-reveal><p className={s.eyebrow}>01 / Job search blockers</p><h2 id="pain-title">Where is your job search getting stuck?</h2><p>Spot the blocker before you send another application.</p></div>
        <div className={s.painGrid}>{brief.pain.map(({h,body},i)=><article className={s.painCard} key={h} data-scroll-reveal>
          <div className={s.painMark} aria-hidden="true"><span><Icon type={icons[i]}/></span><span>{String(i+1).padStart(2,'0')}</span></div>
          <h3>{i===5?<PrepLink className={s.painLink}>{h}<span className={s.painLinkArrow}> <Icon type="up"/></span></PrepLink>:<Link href={painLinks[i]} className={s.painLink} aria-label={`${h} — ${i<3?'Explore Career GPS':i===7?'See how it works':'Explore Crafture Network'}`}>{h}<span className={s.painLinkArrow}> <Icon type="up"/></span></Link>}</h3><p>{body}</p>
        </article>)}</div>
        <div className={s.signal} data-tone="dark"><div><h3>From job-search activity to one next step.</h3></div><PunchMotion kind="pain"/></div>
      </div></section>

      <BriefBlock id="diagnosis" eyebrow="The Crafture philosophy" title="Diagnosis Before Prescription" tone="mint">
        <RouteFlow/>
        <div className="brief-callout"><h3 className="brief-subheading">Different Problems. Different Solutions.</h3><p className="brief-prose">Not everyone faces the same career challenges.</p><p className="brief-prose">Some struggle to get interviews. Others struggle to convert interviews into offers. Some may be targeting the wrong roles or presenting their experience incorrectly.</p><p className="brief-prose">That’s why we believe in understanding the problem before recommending what to do next.</p></div>
      </BriefBlock>
      <BriefBlock id="who-we-help" eyebrow="Who we help" title="Built for Different Career Journeys">
        <p className="brief-prose">Crafture supports individuals navigating the USA job market, including:</p>
        <ul className="brief-pills">{['OPT and STEM OPT professionals','H-1B professionals','H-4 EAD professionals','Recent graduates and early-career professionals','Experienced IT professionals','Career changers and professionals returning to work'].map(x=><li key={x}>{x}</li>)}</ul>
        <p className="brief-prose">Different circumstances. Different challenges. A more relevant approach.</p><p className="brief-assessment-note">Crafture provides career tools, not immigration or legal advice.</p>
      </BriefBlock>
      <section className={s.workflow} id="how-it-works" aria-labelledby="workflow-title"><div className={s.wrap}>
        <div className={s.sectionHead} data-scroll-reveal><p className={s.eyebrow}>02 / How it works</p><h2 id="workflow-title">Find what’s holding you back. Know what to fix.</h2></div>
        <PunchMotion kind="compare" />
        <div className={s.walk}><div><p className={s.eyebrow}>Walkthrough with Crafture</p><ol>
          {steps.map(([name,tip,example])=><li key={name} data-scroll-reveal><h3>{name}</h3><p>{tip}</p><details><summary>See the example text</summary><p>{example}</p></details></li>)}
        </ol></div><PunchMotion kind="journey"/></div>
      </div></section>

      <section className={s.products} id="products" aria-labelledby="products-title"><div className={s.wrap}>
        <div className={s.sectionHead} data-scroll-reveal><p className={s.eyebrow}>03 / Explore Crafture’s products</p><h2 id="products-title">Two tools for different parts of your search.</h2></div>
        <div className={s.productGrid}>{brief.products.map(({name,lead,copy,link},i)=><article className={s.product} key={name} data-product={i?'network':'gps'} data-scroll-reveal>
          <div className={s.productTitle}><Image src={i?'/assets/images/crafture-network-logo.jpg':'/assets/images/crafture-gps-logo.jpg'} alt="" width={48} height={48}/><h3>{name}</h3></div>
          <p>{i?"Organize LinkedIn and Gmail outreach to recruiters and hiring managers, including your schedule and follow-ups.":"Use a career assessment and report to understand your job-search gaps and decide what to fix first."}</p>
          <PunchMotion kind={i?'network':'gps'}/>
          <Link href={link} className={s.productCta}>Explore {name} <Icon type="up"/></Link>
        </article>)}</div>
      </div></section>

      <section className={s.why} aria-labelledby="why-title"><div className={s.wrap}>
        <div className={s.sectionHead} data-scroll-reveal><p className={s.eyebrow}>04 / Why Crafture</p><h2 id="why-title">You Don’t Need Every Solution. You Need the Right One.</h2></div>
        <div className={s.whyGrid}>{brief.why.map(({name,lead,copy},i)=><article key={name} data-scroll-reveal><span className={s.whyIcon} aria-hidden="true">{<Icon type={['resume','right','spark'][i]}/>}</span><h3>{lead}</h3><p>{copy}</p></article>)}</div>
        <div className={s.signal}><div><h3>What a report recommendation looks like.</h3></div><DirectedReport><figure className={story.reportVisual} aria-label="Sample Career GPS report"><figcaption><Icon type="resume"/> Career GPS report</figcaption><div data-motion-cue="0"><small>JOB REQUIREMENT</small><b>API troubleshooting</b></div><div data-motion-cue="1"><small>RESUME FINDING</small><b>Debugging listed without an example</b></div><div data-motion-cue="2"><small>THIS WEEK’S ACTION</small><b>Show one issue you diagnosed and fixed.</b></div></figure></DirectedReport></div>
        <div className="brief-callout"><p className="brief-prose">Some people need resume improvements. Others need interview preparation, networking guidance, or a better job-search strategy. And some may simply need clarity about what to do next.</p><p className="brief-prose">Crafture helps you understand your situation so you can focus on what actually deserves your attention.</p><strong>Less guessing. Better direction. More purposeful action.</strong></div>
      </div></section>

      <BriefBlock id="reviews" title="Hear from our community" tone="mint">
        <ReviewCarousel reviews={brief.reviews.map(({quote,name})=>({quote,name}))} />
      </BriefBlock>

      <section className={s.faq} id="faq" aria-labelledby="faq-title"><div className={s.wrap}>
        <div className={s.sectionHead} data-scroll-reveal><p className={s.eyebrow}>05 / FAQ</p><h2 id="faq-title">Questions about Crafture</h2></div>
        <div className={s.questions}>{brief.faqs.map(([q,a])=><details key={q} data-scroll-reveal><summary><span data-scroll-line>{q}</span></summary><p>{a}</p></details>)}
          <details data-scroll-reveal><summary><span data-scroll-line>Does everyone need to purchase Crafture’s services?</span></summary><p>No. Crafture helps you understand your job-search challenges and decide what to focus on. Depending on your situation, you may need a particular tool, guidance, or simply a clearer understanding of your next steps.</p></details><details id="interview-prep" data-scroll-reveal><summary><span data-scroll-line>How do I prepare for a specific interview?</span></summary><p>Pick two skills the job description emphasizes. For each one, practice a short story about what you did and what changed. If the role has a technical round, practice one task that uses those skills.</p></details>
        </div>
      </div></section>

      <section className={s.close}><div className={s.wrap} data-scroll-reveal><h2>Start with the part of your search that needs work.</h2><p>Find out what to fix with Career GPS, or explore Crafture Network for outreach and follow-ups.</p><Link href={assessmentPath} className={s.primary} data-brief-primary>{assessmentCta} <Icon type="up"/></Link></div></section>
    </main>
    <BrandFooter/>
  </IntroShell></div>;
}
