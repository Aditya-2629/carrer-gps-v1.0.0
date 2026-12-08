import Image from 'next/image';
import Link from 'next/link';
import styles from './preview.module.css';
import faq from './faq.module.css';
import IntroShell from './IntroShell';
import BrandMotion from './BrandMotion';
import SearchComparison from './SearchComparison';
import PainBento from './PainBento';
import NavInteractions from './NavInteractions';
import CraftureStory from './CraftureStory';
import ProductDemo from './ProductDemo';
import CommunityReviews from './CommunityReviews';
import FaqHover from './FaqHover';

const products = {
  gps: '/product/career-gps',
  network: '/product/networker',
};

const questions = [
  ['What is Crafture?', 'Crafture makes tools for the U.S. job search. We also offer career services separately.'],
  ['How are Career GPS and Networker different?', 'Career GPS helps you figure out what to improve first in your job search. Networker helps you create LinkedIn outreach campaigns for hiring managers and HR teams. When you launch a campaign, it sends your outreach to the contacts you selected.'],
  ['Is the Career GPS report free?', 'Yes. Start with a Career GPS preview. After a call with our team, we’ll email the full report and a tailored, ATS-friendly resume, both free.'],
  ['Should I rewrite my resume first?', 'Check how the jobs you want line up with your experience. If the work fits, make that experience easy to find on your resume. If the roles ask for work you haven’t done, start by narrowing your search.'],
  ['Can I use Crafture if I’m changing careers?', 'Yes. Start with the roles you’re considering and look for skills and experience you can bring to them.'],
  ['Does Crafture guarantee interviews or job offers?', 'No. Crafture offers tools and guidance to help you decide what to improve. Hiring decisions are up to employers.'],
];

function Brand({ href = '#top' }) {
  return <Link href={href} className={styles.brand}><Image src="/assets/images/crafture-logo.png" alt="Crafture" width={152} height={51} priority /></Link>;
}

export default function CraftureHome() {
  return (
    <div className={styles.site} id="top">
      <IntroShell>
      <a className={styles.skip} href="#homepage-main">Skip to content</a>
      <header className={styles.header}><NavInteractions /><div className={styles.headerInner}>
        <Brand />
        <nav className={styles.desktopNav} aria-label="Main navigation">
          <details className={styles.dropdown}>
            <summary>Products <span aria-hidden="true">⌄</span></summary>
            <div>
              <Link href={products.gps}><Image src="/assets/images/crafture-gps-logo.jpg" width={38} height={38} alt="" /><span>Career GPS<small>See what to fix first</small></span></Link>
              <Link href={products.network}><Image src="/assets/images/crafture-network-logo.jpg" width={38} height={38} alt="" /><span>Networker<small>Run LinkedIn outreach campaigns</small></span></Link>
            </div>
          </details>
          <Link href="#why">How it works</Link>
          <Link href="#pricing">Free report</Link>
          <Link href="/about">About</Link>
        </nav>
        <Link className={styles.headerCta} href="#products">Explore the tools</Link>
        <details className={styles.mobileNav}><summary>Menu <span aria-hidden="true">☰</span></summary>
          <nav aria-label="Mobile navigation">
            <strong>Products</strong><Link href={products.gps}>Career GPS</Link><Link href={products.network}>Networker</Link>
            <strong>Crafture</strong><Link href="#why">How it works</Link><Link href="#pricing">Free report</Link><Link href="/about">About</Link>
          </nav>
        </details>
      </div></header>
      <main id="homepage-main" tabIndex={-1}>
        <section id="hero" className={styles.hero}><div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.heroKicker}>CAREER TOOLS FOR THE U.S. JOB SEARCH</p>
            <h1>A clearer plan for <em>your U.S. job search.</em></h1>
            <p className={styles.lead}>Crafture helps you find roles that fit your experience, decide what to improve first, and reach out with a plan.</p>
            <div className={styles.actions}><Link className={styles.primary} href="#products">Explore the tools</Link><Link className={styles.secondary} href="#beforeafter">See an example</Link></div>
          </div>
          <div className={styles.heroVisual}>
            <BrandMotion />
          </div>
        </div></section>

        <SearchComparison />

        <section id="products" className={styles.productsSection} aria-labelledby="products-heading">
          <div className={styles.wrap}>
            <div className={styles.sectionHead}>
              <p className={styles.productEyebrow}>THE TOOLS</p>
              <h2 id="products-heading">Pick a tool for your <span className={styles.displayAccent}>job search.</span></h2>
            </div>
            <div className={styles.productPair}>
              <article className={styles.gpsFeature}>
                <div className={styles.productCopy}>
                  <Image className={styles.productLogo} src="/assets/images/crafture-gps-logo.jpg" alt="" width={52} height={52} />
                  <h3>Career GPS</h3>
                  <p>Figure out what to fix first. See how your resume and LinkedIn profile line up with the roles you want, then get a plan for where to start.</p>
                  <Link href={products.gps} className={styles.cardAction}>Explore Career GPS</Link>
                </div>
                <ProductDemo product="gps" />
              </article>
              <article className={styles.networkFeature}>
                <div className={styles.productCopy}>
                  <Image className={styles.productLogo} src="/assets/images/crafture-network-logo.jpg" alt="" width={44} height={44} />
                  <h3>Networker</h3>
                  <p>Build a LinkedIn outreach campaign for hiring managers and HR teams. Choose your contacts, add your message, and launch the campaign to send it.</p>
                  <Link id="networker" href={products.network} className={styles.cardAction}>Explore Networker</Link>
                </div>
                <ProductDemo product="network" />
              </article>
            </div>
          </div>
        </section>

        <CraftureStory />
        <PainBento />

        <section id="pricing" className={styles.reportOffer} aria-labelledby="free-report-heading">
          <div className={styles.wrap}>
            <div className={styles.reportCopy}>
              <h2 id="free-report-heading">Get your free Career GPS report</h2>
              <p>Start with a Career GPS preview. After a call with Crafture, we’ll email you the full report and a tailored, ATS-friendly resume, both free.</p>
            </div>
            <div className={styles.reportSummary} aria-label="What’s included">
              <span><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M6 3h8l4 4v14H6V3Zm8 0v5h4M9 12h6m-6 4h6"/></svg> Full report</span>
              <span><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M5 4h14v16H5zM8 9h8m-8 4h8m-8 4h5"/></svg> Tailored résumé</span>
              <Link className={styles.primary} href={products.gps}>Explore Career GPS <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </section>

        <CommunityReviews />
        <section id="faq" className={faq.section} aria-labelledby="faq-heading">
          <div className={faq.wrap}>
            <h2 id="faq-heading">Common questions</h2>
            <FaqHover className={faq.list}>
              {questions.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}<span className={faq.sign} aria-hidden="true" /></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </FaqHover>
          </div>
        </section>

        <section className={styles.final}><div className={styles.wrap}><h2>Find your next step with Crafture.</h2><div className={styles.actions}><Link className={styles.primary} href="#products">Explore the tools</Link><Link className={styles.secondary} href="#pricing">See the free report offer</Link></div></div></section>
      </main>
      <footer className={styles.footer}><div className={styles.wrap}>
        <div className={styles.footerGrid}><div><Brand /><p>Tools for the U.S. job search.</p></div><div><strong>Products</strong><Link href={products.gps}>Career GPS</Link><Link href={products.network}>Networker</Link></div><div><strong>Company</strong><Link href="/about">About Crafture</Link><Link href="#faq">FAQ</Link><Link href="#why">Why Crafture</Link></div></div>
        <small>© {new Date().getFullYear()} Crafture.</small>
      </div></footer>
      </IntroShell>
    </div>
  );
}
