import Image from 'next/image';
import Link from 'next/link';
import styles from './preview.module.css';
import WalkingIntro from './WalkingIntro';
import BrandMotion from './BrandMotion';
import { DraftCompanyStrip, ProductMotion } from './PreviewMotion';

export const metadata = {
  title: 'Crafture | Career Tools for the U.S. Job Search',
  description: 'Explore Crafture’s tools for U.S. job seekers. Use Career GPS to see what to improve, and Networker to organize and personalize LinkedIn outreach.',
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
  ['What is Crafture?', 'Crafture builds tools for people navigating the U.S. job search. Career services are available separately from the software.'],
  ['How are Career GPS and Networker different?', 'Career GPS helps you work out what to improve in your job search. Networker helps you organize and personalize your LinkedIn outreach.'],
  ['Is the Career GPS report free?', 'Yes. Start with a preview. After your conversation with the Crafture team, we’ll email your full report and a tailored, ATS-friendly résumé.'],
  ['Does Crafture guarantee interviews or job offers?', 'No. Crafture provides tools and guidance, not a guarantee of interviews or employment.'],
];

const guides = [
  { title: 'Show the skill in your résumé', category: 'Résumé & LinkedIn', text: 'Choose one skill from a target job description. Find a real project where you used it. In one bullet, say what you did, how you used the skill, and what changed. Include a number only if you can support it.' },
  { title: 'Find where your applications stall', category: 'U.S. Job Search', text: 'Separate applications, recruiter screens, and interviews in your tracker. Look for the first stage where progress drops off. Start by reviewing the applications or conversations at that stage, rather than changing everything at once.' },
  { title: 'Prepare one clear interview story', category: 'Interview Prep', text: 'Pick an example from real work. Explain the situation in one sentence, describe your responsibility, spend most of the answer on your actions, and close with the result.' },
];

function Brand({ href = '#top' }) {
  return <Link href={href} className={styles.brand}><Image src="/assets/images/crafture-logo.png" alt="Crafture" width={152} height={51} priority /></Link>;
}

function Report({ wide = false }) {
  return (
    <div className={wide ? styles.wideReport : styles.report}>
      <div className={styles.reportTop}><span className={styles.reportIcon} aria-hidden="true">◎</span><div><strong>Career GPS</strong><small>Job search overview</small></div><span className={styles.sample}>Sample preview</span></div>
      <div className={styles.pipeline} aria-label="Example job search stages">
        <span><i aria-hidden="true"></i>Apply</span><span className={styles.pipelineFocus}><i aria-hidden="true"></i>Recruiter screen</span><span><i aria-hidden="true"></i>Interview</span>
      </div>
      <div className={styles.reportFinding}><span>What to look at first</span><strong>Show where you used the skills your target roles ask for.</strong><small>Start with one relevant project in your résumé.</small></div>
    </div>
  );
}

export default function CraftureHomepagePreview() {
  return (
    <div className={styles.site} id="top">
      <a className={styles.skip} href="#homepage-main">Skip to content</a>
      <header className={styles.header}><div className={styles.headerInner}>
        <Brand />
        <nav className={styles.desktopNav} aria-label="Main navigation">
          <details className={styles.dropdown}><summary>Products <span aria-hidden="true">⌄</span></summary><div><Link href={products.gps}>Career GPS <small>Know what to improve</small></Link><Link href={products.network}>Networker <small>Organize your outreach</small></Link></div></details>
          <Link href="#services">Services</Link><Link href="#resources">Resources</Link><Link href="#why">Company</Link>
        </nav>
        <Link className={styles.headerCta} href={products.gps}>Explore Career GPS</Link>
        <details className={styles.mobileNav}><summary>Menu <span aria-hidden="true">☰</span></summary><nav aria-label="Mobile navigation"><strong>Products</strong><Link href={products.gps}>Career GPS</Link><Link href={products.network}>Networker</Link><Link href="#services">Services</Link><Link href="#resources">Resources</Link><Link href="#why">Company</Link></nav></details>
      </div></header>
      <main id="homepage-main">
        <section className={styles.hero}><div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>CRAFTURE</p>
            <h1>Tools for your <em>U.S. job search.</em></h1>
            <p className={styles.lead}>Find out why you’re not hearing back, improve your résumé and LinkedIn profile, and stay on top of recruiter outreach.</p>
            <div className={styles.actions}><Link className={styles.primary} href={products.gps}>Explore Career GPS</Link><Link className={styles.secondary} href="#products">See all products</Link></div>
          </div>
          <div className={styles.heroVisual}>
            <BrandMotion />
            <WalkingIntro />
          </div>
        </div></section>
        <DraftCompanyStrip />

        <section className={styles.section} id="comparison"><div className={styles.wrap}>
          <div className={styles.sectionHead}><p className={styles.eyebrow}>THE JOB SEARCH CAN GET STUCK</p><h2>Where are you getting stuck?</h2><p>Recognizing the problem helps you decide what to work on first.</p></div>
          <div className={styles.painGrid}>
            <article><h3>Applications go quiet</h3><ul><li>You apply but don’t get interviews.</li><li>Your résumé isn’t getting noticed.</li><li>Recruiters stop replying.</li><li>Your LinkedIn profile isn’t getting seen.</li></ul></article>
            <article><h3>You get close, then stall</h3><ul><li>Rejections arrive without feedback.</li><li>Interviews don’t turn into offers.</li><li>Your skills don’t match the roles you’re targeting.</li></ul></article>
            <article><h3>The next step isn’t clear</h3><ul><li>You aren’t sure which career direction to take.</li><li>You’re learning skills without a clear goal.</li><li>You keep applying to roles that aren’t a good fit.</li></ul></article>
          </div>
        </div></section>

        <section id="why" className={styles.sectionMuted}><div className={styles.split}>
          <div><p className={styles.eyebrow}>WHY CRAFTURE</p><h2>Useful feedback tells you what to change.</h2><p className={styles.lead}>A score is only a starting point. Crafture helps you connect a finding to something you can do before your next application.</p></div>
          <div className={styles.insight}><span className={styles.sample}>Sample insight</span><dl><dt>What we found</dt><dd>SQL appears in Skills, but there’s no example of how you used it.</dd><dt>What to do next</dt><dd>Add a bullet about a real project where SQL helped you answer a business question.</dd></dl></div>
        </div></section>

        <section id="products" className={styles.section}><div className={styles.wrap}>
          <div className={styles.sectionHead}><p className={styles.eyebrow}>EXPLORE CRAFTURE</p><h2>Find the right tool for your next move.</h2><p>Diagnose what’s holding up your search, or start a more personal conversation with the right people.</p></div>
          <div className={styles.productGrid}>
            <Link href={products.gps} className={styles.flagship}><div><Image className={styles.productLogo} src="/assets/images/crafture-gps-logo.jpg" alt="" width={52} height={52} /><p className={styles.eyebrow}>FLAGSHIP PRODUCT</p><h3>Career GPS</h3><p>See where your job search is stalling and get a plan for what to fix first.</p><span className={styles.cardAction}>Explore Career GPS</span></div><ProductMotion><Report wide /></ProductMotion></Link>
            <Link href={products.network} className={styles.networkCard}><div><Image className={styles.productLogo} src="/assets/images/crafture-network-logo.jpg" alt="" width={52} height={52} /><p className={styles.eyebrow}>OUTREACH TOOL</p><h3>Networker</h3><p>Organize LinkedIn outreach and personalize messages to hiring managers.</p><span className={styles.cardAction}>Explore Networker</span></div><ProductMotion variant="network"><div className={styles.messagePreview}><span className={styles.sample}>Sample preview</span><strong>Contact selected</strong><div className={styles.messageDraft}><strong>Personalized message draft</strong><p>Open with why you’re reaching out, then mention one relevant thing you’ve worked on.</p></div></div></ProductMotion></Link>
          </div>
          <aside id="services" className={styles.services}><p className={styles.eyebrow}>HUMAN SUPPORT</p><h3>Looking for hands-on career guidance?</h3><p>Career services are separate from Crafture’s software products.</p></aside>
        </div></section>

        <section id="pricing" className={styles.sectionMuted}><div className={styles.split}>
          <div><p className={styles.eyebrow}>GETTING STARTED</p><h2>See what’s included.</h2><p className={styles.lead}>Start with the product that fits your next move.</p></div>
          <div className={styles.offer}><span className={styles.sample}>Career GPS</span><h3>Your full report is free.</h3><p>Start with a preview. After your conversation with the Crafture team, we’ll email your full report and a tailored, ATS-friendly résumé.</p><Link className={styles.primary} href={products.gps}>Explore Career GPS</Link></div>
        </div></section>

        <section id="faq" className={styles.section}><div className={styles.split}><div><p className={styles.eyebrow}>FAQ</p><h2>Before you get started.</h2></div><div className={styles.faq}>{questions.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section>

        <section id="resources" className={styles.sectionMuted}><div className={styles.wrap}>
          <div className={styles.sectionHead}><p className={styles.eyebrow}>RESOURCES</p><h2>Three places to start.</h2></div>
          <div className={styles.resources}>{guides.map(({ title, category, text }) => <details key={title}><summary><span>{category}</span><strong>{title}</strong></summary><p>{text}</p></details>)}</div>
        </div></section>

        <section className={styles.final}><div className={styles.wrap}><p className={styles.eyebrow}>YOUR NEXT MOVE</p><h2>Find your next step with Crafture.</h2><div className={styles.actions}><Link className={styles.primary} href={products.gps}>Explore Career GPS</Link><Link className={styles.secondary} href="#products">See all products</Link></div></div></section>
      </main>
      <footer className={styles.footer}><div className={styles.wrap}>
        <div className={styles.footerGrid}><div><Brand /><p>Tools for a more focused U.S. job search.</p></div><div><strong>Products</strong><Link href={products.gps}>Career GPS</Link><Link href={products.network}>Networker</Link></div><div><strong>Resources</strong><Link href="#resources">Start here</Link><Link href="#faq">FAQ</Link></div><div><strong>Company</strong><Link href="#why">Why Crafture</Link><Link href="#services">Career services</Link></div></div>
        <small>© {new Date().getFullYear()} Crafture.</small>
      </div></footer>
    </div>
  );
}
