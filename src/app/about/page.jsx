import Link from 'next/link';
import Image from 'next/image';
import ui from './about.module.css';

export const metadata={
  title:'About Crafture | Career Tools for the U.S. Job Search',
  description:'Meet the Crafture founders and learn why the team starts with what’s holding your job search back.',
  robots:{index:false,follow:false},
};

const principles=[
  ['Understand the person','Start with experience, goals, and practical constraints.'],
  ['Find the real problem','Look at what keeps happening, not just what’s easiest to change.'],
  ['Set priorities','Focus on the change that matters most right now.'],
  ['Build a plan','Turn the findings into steps you can act on.'],
  ['Adjust as you go','Revisit those steps when the search or your goals change.'],
];

export default function AboutCrafture(){
  return <div className={ui.site}>
    <header className={ui.nav}><div className={ui.wrap}>
      <Link href="/homepage-preview"><Image src="/assets/images/crafture-logo.png" alt="Crafture" width={138} height={46} priority/></Link>
      <Link href="/homepage-preview">Back to home</Link>
    </div></header>
    <main>
      <section className={ui.hero}><div className={ui.wrap}>
        <p className={ui.label}>ABOUT CRAFTURE</p><h1>Career advice should start with <em>your situation.</em></h1>
        <p>Crafture builds tools for the U.S. job search. We help you work out what’s holding you back, then choose what to do next.</p>
      </div></section>
      <section className={ui.section}><div className={ui.wrap}>
        <p className={ui.label}>OUR STORY</p><h2>More advice didn’t mean more clarity.</h2>
        <p>While working in recruiting and career development, Yash and Vidhi Trivedi saw the same pattern: people rewrote their résumés, took new courses, and sent more applications without knowing why their search had stalled.</p>
        <p>A résumé rewrite might help one person. Someone else might need to target different roles or show stronger examples of their work. Crafture grew out of that distinction.</p>
        <p>Working with candidates, recruiters, and staffing teams also showed them how much can change with the market. A search that worked last year may not work today, especially when an industry slows down or employer requirements change.</p>
      </div></section>
      <section className={ui.tinted}><div className={ui.wrap}>
        <p className={ui.label}>OUR APPROACH</p><h2>From finding the problem to choosing a next step.</h2>
        <ol className={ui.principles}>{principles.map(([heading,copy])=><li key={heading}><strong>{heading}</strong><p>{copy}</p></li>)}</ol>
      </div></section>
      <section className={ui.section}><div className={ui.wrap}>
        <p className={ui.label}>WHO WE HELP</p><h2>Different job searches need different plans.</h2>
        <p>We work with early-career and experienced professionals, people changing roles, and people returning to work. For U.S. job seekers on OPT, STEM OPT, H-1B or H-4 EAD, employment and sponsorship considerations can also shape which roles make sense to pursue.</p>
        <p className={ui.note}>Crafture offers career planning guidance, not immigration or legal advice.</p>
      </div></section>
      <section className={ui.tinted}><div className={ui.wrap}>
        <p className={ui.label}>MEET THE FOUNDERS</p><h2>Two perspectives on the job search.</h2>
        <div className={ui.founders}><article><h3>Yash Trivedi</h3><strong>Co-Founder &amp; COO</strong><p>Yash brings experience in recruiting, candidate placement, and business operations. He leads strategy and operations.</p></article><article><h3>Vidhi Trivedi</h3><strong>Founder &amp; CEO</strong><p>Vidhi leads Crafture’s direction and career guidance. Her work with candidates shapes what the team builds.</p></article></div>
      </div></section>
      <section className={ui.section}><div className={ui.wrap}>
        <p className={ui.label}>WHERE WE’RE GOING</p><h2>Make the next decision easier.</h2>
        <p>We want people to understand their job search well enough to act on it. Career GPS is our first practical step: it helps you assess where you stand and what to work on first.</p>
        <p>Over time, the goal is to bring tools and human guidance together without making people depend on either. You should be able to understand why a recommendation makes sense and use it on your own.</p>
        <Link className={ui.cta} href="/product/career-gps">Explore Career GPS</Link>
      </div></section>
    </main>
  </div>;
}
