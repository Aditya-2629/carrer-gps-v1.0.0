import Image from 'next/image';
import Link from 'next/link';
import styles from './preview.module.css';
import faq from './faq.module.css';
import WalkingIntro from './WalkingIntro';
import BrandMotion from './BrandMotion';
import PainBento from './PainBento';
import NavInteractions from './NavInteractions';
import CraftureStory from './CraftureStory';
import ResumeComparison from './ResumeComparison';
import { ProductMotion } from './PreviewMotion';

export const metadata = {
  title: 'Crafture | Career Tools for the U.S. Job Search',
  description: 'Crafture helps U.S. job seekers improve their resume and LinkedIn profile, and write more personal messages.',
  robots: { index: false, follow: false },
  alternates: { canonical: null },
  openGraph: {
    title: 'Crafture | Career Tools for the U.S. Job Search',
    description: 'Explore Career GPS and Networker from Crafture.',
    images: [],
  },
};

const products = {
  gps: '/product/career-gps',
  network: '/product/networker',
};

const questions = [
  ['What is Crafture?', 'Crafture makes tools for the U.S. job search. We also offer career services separately.'],
  ['How are Career GPS and Networker different?', 'Career GPS helps you figure out what to change. Networker helps you track contacts and draft LinkedIn messages.'],
  ['Is the Career GPS report free?', 'Yes. After a call with our team, we’ll email you the full report and a free resume tailored to the roles you want.'],
  ['Should I rewrite my resume first?', 'Not always. Check if the jobs you want match your experience. If they do, make that experience easy to find on your resume.'],
  ['Can I use Crafture if I’m changing careers?', 'Yes. Start with a role you want and look for skills you already have that apply.'],
  ['Does Crafture guarantee interviews or job offers?', 'No. The tools help you decide what to improve. Hiring decisions are up to employers.'],
];

function Brand({ href = '#top' }) {
  return <Link href={href} className={styles.brand}><Image src="/assets/images/crafture-logo.png" alt="Crafture" width={152} height={51} priority /></Link>;
}

function Report({ wide = false }) {
  return (
    <div className={wide ? styles.wideReport : styles.report}>
      <div className={styles.reportTop}><span className={styles.reportIcon} aria-hidden="true">◎</span><div><strong>Career GPS</strong><small>Example report</small></div></div>
      <div className={styles.pipeline} aria-label="Example job search stages">
        <span><i aria-hidden="true"></i>Apply</span><span className={styles.pipelineFocus}><i aria-hidden="true"></i>Recruiter screen</span><span><i aria-hidden="true"></i>Interview</span>
      </div>
      <div className={styles.reportFinding}><span>First thing to fix</span><strong>Put your most relevant project near the top.</strong></div>
    </div>
  );
}

export default function CraftureHomepagePreview() {
  return (
    <div className={styles.site} id="top">
      <WalkingIntro />
      <div data-crafture-home-content>
      <a className={styles.skip} href="#homepage-main">Skip to content</a>
      <header className={styles.header}><NavInteractions /><div className={styles.headerInner}>
        <Brand />
        <nav className={styles.desktopNav} aria-label="Main navigation">
          <details className={styles.dropdown}>
            <summary>Products <span aria-hidden="true">⌄</span></summary>
            <div>
              <Link href={products.gps}><Image src="/assets/images/crafture-gps-logo.jpg" width={38} height={38} alt="" /><span>Career GPS<small>See what to fix first</small></span></Link>
              <Link href={products.network}><Image src="/assets/images/crafture-network-logo.jpg" width={38} height={38} alt="" /><span>Networker<small>Draft LinkedIn messages</small></span></Link>
            </div>
          </details>
          <Link href="#why">How it works</Link>
          <Link href="#pricing">Free report</Link>
          <Link href="/about">About</Link>
        </nav>
        <Link className={styles.headerCta} href={products.gps}>Explore Career GPS</Link>
        <details className={styles.mobileNav}><summary>Menu <span aria-hidden="true">☰</span></summary>
          <nav aria-label="Mobile navigation">
            <strong>Products</strong><Link href={products.gps}>Career GPS</Link><Link href={products.network}>Networker</Link>
            <strong>Crafture</strong><Link href="#why">How it works</Link><Link href="#pricing">Free report</Link><Link href="/about">About</Link>
          </nav>
        </details>
      </div></header>
      <main id="homepage-main">
        <section className={styles.hero}><div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <h1>Find what to fix in <em>your U.S. job search.</em></h1>
            <p className={styles.lead}>See where you’re getting stuck and what to change before you apply again.</p>
            <div className={styles.actions}><Link className={styles.primary} href={products.gps}>Explore Career GPS</Link><Link className={styles.secondary} href="#products">See all products</Link></div>
          </div>
          <div className={styles.heroVisual}>
            <BrandMotion />
          </div>
        </div></section>

        <PainBento />

        <ResumeComparison />
        <CraftureStory />

        <section id="products" className={styles.section}><div className={styles.wrap}>
          <div className={styles.sectionHead}><h2>Pick a tool for your job search.</h2></div>
          <div className={styles.productGrid}>
            <Link href={products.gps} className={styles.flagship}><div><Image className={styles.productLogo} src="/assets/images/crafture-gps-logo.jpg" alt="" width={52} height={52} /><h3>Career GPS</h3><p>See how your resume and LinkedIn profile match the jobs you want.</p><span className={styles.cardAction}>Explore Career GPS</span></div><ProductMotion><Report wide /></ProductMotion></Link>
            <Link href={products.network} className={styles.networkCard}><div><Image className={styles.productLogo} src="/assets/images/crafture-network-logo.jpg" alt="" width={52} height={52} /><h3>Networker</h3><p>Keep track of contacts and write more personal LinkedIn messages.</p><span className={styles.cardAction}>Explore Networker</span></div><ProductMotion variant="network"><div className={styles.messagePreview}><strong>Example LinkedIn draft</strong><div className={styles.messageDraft}><p>Hi Taylor, I saw your team is hiring an inventory analyst. I’ve done weekly stock checks and would love to hear more about the role.</p></div></div></ProductMotion></Link>
          </div>
          <aside id="services" className={styles.services}><h3>Prefer to work with a person?</h3><p>Crafture also offers career services.</p></aside>
        </div></section>

        <section id="faq" className={faq.section} aria-labelledby="faq-heading">
          <div className={faq.wrap}>
            <h2 id="faq-heading">Common questions</h2>
            <div className={faq.list}>
              {questions.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}<span className={faq.sign} aria-hidden="true" /></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.final}><div className={styles.wrap}><h2>Start with one change.</h2><div className={styles.actions}><Link className={styles.primary} href={products.gps}>Explore Career GPS</Link><Link className={styles.secondary} href="#products">See all products</Link></div></div></section>
      </main>
      <footer className={styles.footer}><div className={styles.wrap}>
        <div className={styles.footerGrid}><div><Brand /><p>Tools for the U.S. job search.</p></div><div><strong>Products</strong><Link href={products.gps}>Career GPS</Link><Link href={products.network}>Networker</Link></div><div><strong>Company</strong><Link href="/about">About Crafture</Link><Link href="#faq">FAQ</Link><Link href="#why">Why Crafture</Link><Link href="#services">Career services</Link></div></div>
        <small>© {new Date().getFullYear()} Crafture.</small>
      </div></footer>
      </div>
    </div>
  );
}
