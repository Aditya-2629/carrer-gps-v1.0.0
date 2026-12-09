import Link from 'next/link';
import Image from 'next/image';
import IntroShell from './IntroShell';
import PunchMotion from './PunchMotion';
import Icon from './PunchIcon';
import { brief } from './punch-copy';
import s from './punch.module.css';

const icons=['resume','find','target','up','connect','prep','clock','grid'];
const nav=[['How It Works','#how-it-works'],['Products','#products'],['Reviews','#reviews'],['FAQ','#faq']];
const steps=[
 ['Choose a role you can make a case for.','Review the job’s requirements and highlight the experience you can show.','Data Analyst · Key requirement · SQL reporting'],
 ['Show the work behind your skills.','Turn a vague résumé bullet into a specific example of what you did and who it helped.','Before: “Worked on weekly reports.” After: “Automated weekly SQL reports so product managers could spot customer drop-offs.”'],
 ['Give the application a next step.','Use that same example in a short recruiter intro and set a date to follow up. If an interview is scheduled, use the job description to choose which examples to practice.','“Hi Alex, I’m interested in the Data Analyst role. I’ve automated weekly SQL reports for product teams and would love to learn how your team handles reporting.” · Draft · Follow up Friday'],
];
const painLinks=['/product/career-gps','/product/career-gps','/product/career-gps','/product/networker','/product/networker','#faq','/product/networker','#how-it-works'];
function Brand(){return <Link href="#top" className={s.brand} aria-label="Crafture home"><Image src="/assets/images/crafture-logo.png" alt="Crafture" width={136} height={43} priority /></Link>;}
export default function PunchHome(){
  return <div className={s.site} id="top"><IntroShell showSkip={false}>
    <a href="#homepage-main" className={s.skip}>Skip to content</a>
    <header className={s.header}><div className={s.navWrap}>
      <Brand/>
      <nav className={s.desktopNav} aria-label="Main navigation">{nav.map(([x,h])=><Link key={h} href={h}>{x}</Link>)}</nav>
      <Link className={s.navCta} href="#products">Explore Products <Icon type="up"/></Link>
      <details className={s.mobileNav}><summary>Menu</summary><nav aria-label="Mobile navigation">{nav.map(([x,h])=><Link key={h} href={h}>{x}</Link>)}</nav></details>
    </div></header>
    <main id="homepage-main" tabIndex={-1}>
      <section className={s.hero} id="hero" aria-labelledby="hero-title"><div className={s.wrap}>
        <div className={s.heroGrid}><div className={s.heroCopy}>
          <p className={s.eyebrow}><span aria-hidden="true"/> U.S. Job Search Platform</p>
          <h1 id="hero-title">Run your U.S. job search <em>in one place.</em></h1>
          <p className={s.lead}>Find roles that fit your experience, see what to improve in your résumé and LinkedIn, and manage recruiter outreach and follow-ups.</p>
          <div className={s.actions}><Link className={s.primary} href="#products">Explore Products <Icon type="up"/></Link><Link className={s.secondary} href="#how-it-works">See How It Works <Icon type="down"/></Link></div>
        </div><div className={s.heroVisual}><PunchMotion kind="hero"/></div></div>
        <div className={s.proof} aria-label="Crafture experience">
          <div><strong>8+</strong><span>years in U.S. recruiting and staffing</span></div>
          <div><strong>3,000+</strong><span>candidates placed across domains</span></div>
          <div><strong>90+</strong><span>live U.S. job descriptions analyzed by Career GPS</span></div>
        </div>
      </div></section>

      <section className={s.pain} aria-labelledby="pain-title"><div className={s.wrap}>
        <div className={s.sectionHead}><p className={s.eyebrow}>01 / Job search blockers</p><h2 id="pain-title">Where is your job search getting stuck?</h2><p>Find the part of your search that needs attention. Start there.</p></div>
        <div className={s.painGrid}>{brief.pain.map(({h,body},i)=><article className={s.painCard} key={h}>
          <div className={s.painMark} aria-hidden="true"><span><Icon type={icons[i]}/></span><span>{String(i+1).padStart(2,'0')}</span></div>
          <h3><Link href={painLinks[i]}>{h}</Link></h3><p>{body}</p>
        </article>)}</div>
        <div className={s.signal} data-tone="dark"><div><p className={s.eyebrow}>Example workflow</p><h3>Find the part of your search that needs attention.</h3></div><PunchMotion kind="pain"/></div>
      </div></section>

      <section className={s.workflow} id="how-it-works" aria-labelledby="workflow-title"><div className={s.wrap}>
        <div className={s.sectionHead}><p className={s.eyebrow}>02 / How it works</p><h2 id="workflow-title">See what changes in a single application.</h2><p>Start with a role you can make a case for. Use the same evidence in your résumé, recruiter intro and interview prep.</p></div>
        <div className={s.comparison} aria-label="Traditional job search compared with Crafture">{brief.comparison.map(({name,before,after},i)=><article key={name} className={s.compareRow}><h3><span>{String(i+1).padStart(2,'0')}</span>{name}</h3><div className={s.before}><span>Traditional job search</span><p>{before}</p></div><div className={s.after}><span>With Crafture</span><p>{after}</p></div></article>)}</div>
        <div className={s.walk}><div><p className={s.eyebrow}>Walkthrough / Data Analyst</p><ol>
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
        <div className={s.signal}><div><p className={s.eyebrow}>Example report</p><h3>Know what to fix this week.</h3></div><PunchMotion kind="proof"/></div>
        <div className={s.reviews} id="reviews"><h3>What job seekers say about Crafture.</h3><div>{brief.reviews.map(([quote,name,url])=><figure key={name}><blockquote>“{quote}”</blockquote><figcaption>{name} <a href={url}>View on Google <Icon type="up"/></a></figcaption></figure>)}</div></div>
      </div></section>

      <section className={s.faq} id="faq" aria-labelledby="faq-title"><div className={s.wrap}>
        <div className={s.sectionHead}><p className={s.eyebrow}>05 / FAQ</p><h2 id="faq-title">Questions about Crafture</h2></div>
        <div className={s.questions}>{brief.faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </div></section>

      <section className={s.close}><div className={s.wrap}><h2>Start with the part of your search that needs work.</h2><p>Find out what to fix with Career GPS, or explore Crafture Network for outreach and follow-ups.</p><Link href="#products" className={s.primary}>Explore Products <Icon type="up"/></Link></div></section>
    </main>
    <footer className={s.footer}><div className={s.wrap}><Brand/><nav aria-label="Footer"><Link href="/product/career-gps">Career GPS</Link><Link href="/product/networker">Crafture Network</Link>{nav.filter(([label])=>label!=='Products').map(([x,h])=><Link key={h} href={h}>{x}</Link>)}</nav></div></footer>
  </IntroShell></div>;
}
