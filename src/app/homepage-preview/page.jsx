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
import ProductDemo from './ProductDemo';

export const metadata = {
  title: 'Crafture | Career Tools for the U.S. Job Search',
  description: 'Crafture builds tools for the U.S. job search. Use Career GPS to see what to improve and Networker to organize contacts and draft LinkedIn outreach.',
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
  ['How are Career GPS and Networker different?', 'Career GPS helps you figure out what to improve first in your job search. Networker helps you organize contacts and draft personal LinkedIn messages. You review and send the messages yourself.'],
  ['Is the Career GPS report free?', 'Yes. Start with a Career GPS preview. After a call with our team, we’ll email the full report and a tailored, ATS-friendly resume, both free.'],
  ['Should I rewrite my resume first?', 'Check how the jobs you want line up with your experience. If the work fits, make that experience easy to find on your resume. If the roles ask for work you haven’t done, start by narrowing your search.'],
  ['Can I use Crafture if I’m changing careers?', 'Yes. Start with the roles you’re considering and look for skills and experience you can bring to them.'],
  ['Does Crafture guarantee interviews or job offers?', 'No. Crafture offers tools and guidance to help you decide what to improve. Hiring decisions are up to employers.'],
];

function Brand({ href = '#top' }) {
  return <Link href={href} className={styles.brand}><Image src="/assets/images/crafture-logo.png" alt="Crafture" width={152} height={51} priority /></Link>;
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
            <p className={styles.lead}>Crafture helps you see where your search is getting stuck and what to change before you apply again. Start with the roles you’re targeting, your resume, your LinkedIn profile, or how you reach out to recruiters.</p>
            <div className={styles.actions}><Link className={styles.primary} href={products.gps}>Explore Career GPS</Link><Link className={styles.secondary} href="#products">See all products</Link></div>
          </div>
          <div className={styles.heroVisual}>
            <BrandMotion />
          </div>
        </div></section>

        <PainBento />

        <ResumeComparison />
        <CraftureStory />

        <section id="products" className={styles.productsSection} aria-labelledby="products-heading">
          <div className={styles.wrap}>
            <div className={styles.sectionHead}>
              <h2 id="products-heading">Pick a tool for your job search.</h2>
              <p>See what’s slowing down your search or start a more personal conversation with someone connected to the role.</p>
            </div>
            <div className={styles.productPair}>
              <article className={styles.gpsFeature}>
                <div className={styles.productCopy}>
                  <Image className={styles.productLogo} src="/assets/images/crafture-gps-logo.jpg" alt="" width={52} height={52} />
                  <h3>Career GPS</h3>
                  <p>See how your resume and LinkedIn profile line up with the jobs you want. Career GPS helps you spot where your search is stalling and gives you a plan for what to fix first.</p>
                  <Link href={products.gps} className={styles.cardAction}>Explore Career GPS</Link>
                </div>
                <ProductDemo product="gps" />
              </article>
              <article className={styles.networkFeature}>
                <div className={styles.productCopy}>
                  <Image className={styles.productLogo} src="/assets/images/crafture-network-logo.jpg" alt="" width={44} height={44} />
                  <h3>Networker</h3>
                  <p>Organize contacts and draft LinkedIn messages that connect your experience to the role. Review and send each message yourself.</p>
                  <Link href={products.network} className={styles.cardAction}>Explore Networker</Link>
                </div>
                <ProductDemo product="network" />
              </article>
            </div>
            <aside id="services" className={styles.servicesRow} aria-labelledby="services-heading">
              <h3 id="services-heading">Career services</h3>
              <p>Work directly with Crafture for hands-on career guidance, available separately from the tools.</p>
            </aside>
          </div>
        </section>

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

        <section className={styles.final}><div className={styles.wrap}><h2>Find your next step with Crafture.</h2><div className={styles.actions}><Link className={styles.primary} href={products.gps}>Explore Career GPS</Link><Link className={styles.secondary} href="#products">See all products</Link></div></div></section>
      </main>
      <footer className={styles.footer}><div className={styles.wrap}>
        <div className={styles.footerGrid}><div><Brand /><p>Tools for the U.S. job search.</p></div><div><strong>Products</strong><Link href={products.gps}>Career GPS</Link><Link href={products.network}>Networker</Link></div><div><strong>Company</strong><Link href="/about">About Crafture</Link><Link href="#faq">FAQ</Link><Link href="#why">Why Crafture</Link><Link href="#services">Career services</Link></div></div>
        <small>© {new Date().getFullYear()} Crafture.</small>
      </div></footer>
      </div>
    </div>
  );
}
