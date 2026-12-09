import Link from 'next/link';
import Image from 'next/image';
import IntroShell from './IntroShell';
import PunchMotion from './PunchMotion';
import CraftureStory from './CraftureStory';
import { DirectedReport } from './DemoDirection';
import story from './crafture-story.module.css';
import PunchReviewCarousel from './PunchReviewCarousel';
import PunchSocials from './PunchSocials';
import social from './social-footer.module.css';
import { PunchMobileMenu, PrepLink } from './PunchInteractions';
import Icon from './PunchIcon';
import { brief } from './punch-copy';
import s from './punch.module.css';

const icons=['resume','find','target','up','connect','prep','clock','grid'];
const nav=[['How It Works','#how-it-works'],['Products','#products'],['Reviews','#reviews'],['FAQ','#faq']];
const steps=[
 ['Find the stage where progress stops.','Career GPS uses your 90-day numbers to show where applications, recruiter screens, and interviews stop converting.','In this example, 25 recruiter screens didn’t turn into a technical round.'],
 ['Check your skills against your work.','Compare your resume and LinkedIn with the skills U.S. jobs ask for. Find what’s listed without a supporting example.','Data Analyst example: SQL is listed, but the resume doesn’t show the weekly reporting project.'],
 ['Rewrite one bullet around real evidence.','Use STAR to show the work and who it helped. Keep market keywords only if the experience supports them.','Before: “Worked on weekly reports.” After: “Automated weekly SQL reports so product managers could spot customer drop-offs.”'],
];
const painLinks=['/product/career-gps','/product/career-gps','/product/career-gps','/product/networker','/product/networker','#interview-prep','/product/networker','#how-it-works'];
function Brand(){return <Link href="#top" className={s.brand} aria-label="Crafture home"><Image src="/assets/images/crafture-logo.png" alt="Crafture" width={136} height={43} priority /></Link>;}
export default function PunchHome(){
  return <div className={s.site} id="top"><IntroShell showSkip={false}>
    <a href="#homepage-main" className={s.skip}>Skip to content</a>
    <header className={s.header}><div className={s.navWrap}>
      <Brand/>
      <nav className={s.desktopNav} aria-label="Main navigation">{nav.map(([x,h])=><Link key={h} href={h}>{x}</Link>)}</nav>
      <Link className={s.navCta} href="#products">Explore Products <Icon type="up"/></Link>
      <PunchMobileMenu links={nav}/>
    </div></header>
    <main id="homepage-main" tabIndex={-1}>
      <section className={s.hero} id="hero" aria-labelledby="hero-title"><div className={s.wrap}>
        <div className={s.heroGrid+" "+story.heroGrid}><div className={s.heroCopy}>
          <p className={s.eyebrow}><span aria-hidden="true"/> U.S. Job Search Platform</p>
          <h1 id="hero-title">A <span className={s.heroWordGap}>clearer U.S.</span> job search. <em>From role to outreach.</em></h1>
          <p className={s.lead}>Find roles worth applying to, see what to fix, and reach the right hiring teams. Built from real U.S. recruiting experience.</p>
          <div className={s.actions}><Link className={s.primary} href="#products">Explore Products <Icon type="up"/></Link><Link className={s.secondary} href="#how-it-works">See How It Works <Icon type="down"/></Link></div>
        </div><div className={s.heroVisual}><CraftureStory/></div></div>
        <div className={s.proof} aria-label="Crafture experience">
          <div><strong>8+</strong><span>years in U.S. recruiting and staffing</span></div>
          <div><strong>3,000+</strong><span>candidates placed across domains</span></div>
          <div><strong>90+</strong><span>live U.S. job descriptions analyzed by Career GPS</span></div>
        </div>
      </div></section>

      <section className={s.pain} aria-labelledby="pain-title"><div className={s.wrap}>
        <div className={s.sectionHead}><p className={s.eyebrow}>01 / Job search blockers</p><h2 id="pain-title">Where is your job search getting stuck?</h2><p>Spot the blocker before you send another application.</p></div>
        <div className={s.painGrid}>{brief.pain.map(({h,body},i)=><article className={s.painCard} key={h}>
          <div className={s.painMark} aria-hidden="true"><span><Icon type={icons[i]}/></span><span>{String(i+1).padStart(2,'0')}</span></div>
          <h3>{i===5?<PrepLink>{h}</PrepLink>:<Link href={painLinks[i]} aria-label={`${h} — ${i<3?'Explore Career GPS':i===7?'See how it works':'Explore Crafture Network'}`}>{h}</Link>}</h3><p>{body}</p>
        </article>)}</div>
        <div className={s.signal} data-tone="dark"><div><p className={s.eyebrow}>Example workflow</p><h3>From job-search activity to one next step.</h3></div><PunchMotion kind="pain"/></div>
      </div></section>

      <section className={s.workflow} id="how-it-works" aria-labelledby="workflow-title"><div className={s.wrap}>
        <div className={s.sectionHead}><p className={s.eyebrow}>02 / How it works</p><h2 id="workflow-title">See what changes when you know where you’re stuck.</h2></div>
        <PunchMotion kind="compare" />
        <div className={s.walk}><div><p className={s.eyebrow}>Walkthrough with Crafture</p><ol>
          {steps.map(([name,tip,example])=><li key={name}><h3>{name}</h3><p>{tip}</p><details><summary>See the example text</summary><p>{example}</p></details></li>)}
        </ol></div><PunchMotion kind="journey"/></div>
      </div></section>

      <section className={s.products} id="products" aria-labelledby="products-title"><div className={s.wrap}>
        <div className={s.sectionHead}><p className={s.eyebrow}>03 / Explore Crafture’s products</p><h2 id="products-title">Two tools for different parts of your search.</h2></div>
        <div className={s.productGrid}>{brief.products.map(({name,lead,copy,link},i)=><article className={s.product} key={name} data-product={i?'network':'gps'}>
          <div className={s.productTitle}><Image src={i?'/assets/images/crafture-network-logo.jpg':'/assets/images/crafture-gps-logo.jpg'} alt="" width={48} height={48}/><h3>{name}</h3></div>
          <p><strong>{lead}</strong> {copy}</p>
          <PunchMotion kind={i?'network':'gps'}/>
          <Link href={link} className={s.productCta}>Explore {name} <Icon type="up"/></Link>
        </article>)}</div>
      </div></section>

      <section className={s.why} aria-labelledby="why-title"><div className={s.wrap}>
        <div className={s.sectionHead}><p className={s.eyebrow}>04 / Why Crafture</p><h2 id="why-title">Built around how U.S. recruiters hire.</h2></div>
        <div className={s.whyGrid}>{brief.why.map(({name,lead,copy},i)=><article key={name}><span className={s.whyIcon} aria-hidden="true">{<Icon type={['resume','right','spark'][i]}/>}</span><h3>{lead}</h3><p>{copy}</p></article>)}</div>
        <div className={s.signal}><div><p className={s.eyebrow}>Example report</p><h3>What a report recommendation looks like.</h3></div><DirectedReport><figure className={story.reportVisual} aria-label="Sample Career GPS report"><figcaption><Icon type="resume"/> Career GPS · Sample report</figcaption><div data-motion-cue="0"><small>JOB REQUIREMENT</small><b>API troubleshooting</b></div><div data-motion-cue="1"><small>RESUME FINDING</small><b>Debugging listed without an example</b></div><div data-motion-cue="2"><small>THIS WEEK’S ACTION</small><b>Show one issue you diagnosed and fixed.</b></div></figure></DirectedReport></div>
        <PunchReviewCarousel/>
      </div></section>

      <section className={s.faq} id="faq" aria-labelledby="faq-title"><div className={s.wrap}>
        <div className={s.sectionHead}><p className={s.eyebrow}>05 / FAQ</p><h2 id="faq-title">Questions about Crafture</h2></div>
        <div className={s.questions}>{brief.faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          <details id="interview-prep"><summary>How do I prepare for a specific interview?</summary><p>Pick two skills the job description emphasizes. For each one, practice a short story about what you did and what changed. If the role has a technical round, practice one task that uses those skills.</p></details>
        </div>
      </div></section>

      <section className={s.close}><div className={s.wrap}><h2>Start with the part of your search that needs work.</h2><p>Find out what to fix with Career GPS, or explore Crafture Network for outreach and follow-ups.</p><Link href="#products" className={s.primary}>Explore Products <Icon type="up"/></Link></div></section>
    </main>
    <footer className={s.footer}><div className={s.wrap+" "+social.layout}><Brand/><nav aria-label="Footer"><Link href="/product/career-gps">Career GPS</Link><Link href="/product/networker">Crafture Network</Link>{nav.filter(([label])=>label!=='Products').map(([x,h])=><Link key={h} href={h}>{x}</Link>)}</nav><PunchSocials/></div></footer>
  </IntroShell></div>;
}
