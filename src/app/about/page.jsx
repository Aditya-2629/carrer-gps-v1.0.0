import Link from 'next/link';
import Image from 'next/image';
import ui from './about.module.css';

export const metadata = {
  title: 'About Crafture | Career Tools for Job Seekers in the USA',
  description: 'Learn why Crafture starts by finding what is holding your job search back, and how its tools help you decide what to do next.',
  robots: { index: false, follow: false },
};

const steps = [
  ['Understand your situation', 'Start with your experience, skills, goals, and the practical constraints that affect your search.'],
  ['Find where progress stops', 'Look at what happens between applying, hearing back, and interviewing. Separate what you know from what you still need to check.'],
  ['Decide what to work on first', 'Focus on the change most relevant to your situation. That might be a different target role, a stronger example of your work, or better interview preparation.'],
  ['Make a plan you can use', 'Turn that priority into concrete steps. Review what changes and adjust the plan as you learn more.'],
];

export default function AboutCrafture() {
  return <div className={ui.site}>
    <header className={ui.nav}><div className={ui.wrap}>
      <Link href="/homepage-preview"><Image src="/assets/images/crafture-logo.png" alt="Crafture" width={138} height={46} priority /></Link>
      <Link href="/homepage-preview">Back to home</Link>
    </div></header>
    <main>
      <section className={ui.hero}><div className={ui.wrap}>
        <p className={ui.label}>ABOUT CRAFTURE</p>
        <h1>A clearer way to navigate your career.</h1>
        <p>Crafture builds software for people looking for work in the USA. Our tools help you understand where your search is stalling, decide what to improve, and follow through with the right people.</p>
      </div></section>
      <section className={ui.section+' '+ui.story}><div className={ui.wrap}>
        <p className={ui.label}>OUR STORY</p>
        <h2>Why we start with the problem.</h2>
        <p>We started by helping people navigate the tech job market in the USA. In recruiting and career development, we saw candidates rewrite their résumés, take new courses, and send more applications without knowing why they weren’t getting further.</p>
        <p>A candidate who rarely hears back may need to rethink which roles they target or how they present their experience. Someone who gets recruiter calls but doesn’t reach the next round may need a better way to explain their work. The same advice won’t help both.</p>
        <p>That distinction shaped Crafture. We build tools that help people understand their situation before they spend more time or money on a solution.</p>
      </div></section>
      <section className={ui.tinted}><div className={ui.wrap}>
        <p className={ui.label}>OUR APPROACH</p>
        <h2>Find what’s getting in the way.</h2>
        <ol className={ui.principles}>{steps.map(([title, copy]) => <li key={title}><strong>{title}</strong><p>{copy}</p></li>)}</ol>
      </div></section>
      <section className={ui.section}><div className={ui.wrap}>
        <p className={ui.label}>WHO WE BUILD FOR</p>
        <h2>Different circumstances call for different plans.</h2>
        <p>We build for people starting their careers, experienced professionals looking for their next role, and people changing fields or returning to work. For international candidates, work authorization and employer requirements can also affect which roles make sense to pursue.</p>
        <p className={ui.note}>Crafture provides career guidance, not immigration or legal advice.</p>
      </div></section>
      <section className={ui.tinted}><div className={ui.wrap}>
        <p className={ui.label}>MISSION AND VISION</p>
        <h2>Make career decisions easier to act on.</h2>
        <div className={ui.cards}>
          <article><h3>Our mission</h3><p>Make personalized career guidance easier to access. We combine practical software and human guidance to help people understand their challenges and choose a next step they can take on their own.</p></article>
          <article><h3>Our vision</h3><p>Build a trusted career platform people can use around the world, from finding a first role to making a career change. Our focus today is the job search in the USA.</p></article>
        </div>
      </div></section>
      <section className={ui.section}><div className={ui.wrap}>
        <p className={ui.label}>OUR PRODUCTS</p>
        <h2>Start where you need help.</h2>
        <div className={ui.cards}>
          <article><div className={ui.productTitle}><Image src="/assets/images/crafture-gps-logo.jpg" alt="" width={52} height={52} /><h3>Career GPS</h3></div><p>Use your résumé, LinkedIn profile, and recent job-search activity to see where progress slows and get a plan for what to improve first.</p><Link className={ui.cta} href="/product/career-gps">Explore Career GPS</Link></article>
          <article><div className={ui.productTitle}><Image src="/assets/images/crafture-network-logo.jpg" alt="" width={52} height={52} /><h3>Crafture Network</h3></div><p>Organize personalized outreach to recruiters and hiring managers on LinkedIn and Gmail. Keep messages, schedules, and follow-ups in one campaign.</p><Link className={ui.cta} href="/product/networker">Explore Crafture Network</Link></article>
        </div>
      </div></section>
    </main>
  </div>;
}
