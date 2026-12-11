import { BrandHeader, BrandFooter, BriefBlock, BriefCards, RouteFlow } from '../../components/brief/BrandBrief';
import Link from 'next/link';
import Image from 'next/image';
import ui from './about.module.css';
import AboutStory from './AboutStory';
import AboutStoryMotion from './AboutStoryMotion';

export const metadata = {
  title: 'About Crafture | Career Tools for Job Seekers in the USA',
  description: 'Learn why Crafture starts by finding what is holding your job search back, and how its tools help you decide what to do next.',
  alternates: { canonical: '/about' },
};

export default function AboutCrafture() {
  return <div className={ui.site+" brief-site"}>
    <BrandHeader/><div className={ui.wrap+" brief-back"}><Link href="/">← Back to home</Link></div>
    <main>
      <section className={ui.hero}><div className={ui.wrap+" "+ui.heroLayout}><div className={ui.heroText}>
        <p className={ui.label}>ABOUT CRAFTURE</p>
        <h1>A clearer way to <em>navigate your career.</em></h1>
        <p>Crafture builds software for people looking for work in the USA. Our tools help you understand where your search is stalling, decide what to improve, and follow through with the right people.</p>
      </div><AboutStoryMotion><AboutStory/></AboutStoryMotion></div></section>
      <section className={ui.section+' '+ui.story}><div className={ui.wrap}>
        <p className={ui.label}>OUR STORY</p>
        <h2>More Solutions Don’t Always Mean Better Results.</h2>
        <p>The job-search ecosystem offers countless courses, tools, consultants, and resources. But finding the right solution for your situation isn’t always easy.</p>
        <p>A candidate who rarely hears back may need to rethink which roles they target or how they present their experience. Someone who gets recruiter calls but doesn’t reach the next round may need a better way to explain their work. The same advice won’t help both.</p>
        <p>Crafture brings technology and practical career tools together to help individuals identify potential challenges, understand their priorities, and decide what to do next.</p>
      </div></section>
      <section className={ui.tinted}><div className={ui.wrap}>
        <p className={ui.label}>OUR APPROACH</p>
        <h2>Diagnosis Before Prescription.</h2><p>Before deciding what needs to change, understand where the problem exists. Your career situation, experience, skills, goals, and job-search challenges are different from someone else’s.</p>
        <RouteFlow/><p className="brief-motto">Understand first. Decide better. Move forward with direction.</p>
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
      <BriefBlock eyebrow="How we work" title="Our Values">
        <BriefCards items={[[ 'Personalization','Every career journey is different.'],['Clarity','Make complex career decisions easier to understand.'],['Transparency','Set realistic expectations.'],['Practicality','Focus on useful actions, not unnecessary complexity.'],['Technology','Make career tools more accessible and easier to use.']]}/>
      </BriefBlock>
      <section className={ui.section}><div className={ui.wrap}>
        <p className={ui.label}>OUR PRODUCTS</p>
        <h2>How Our Products Work Together</h2>
        <p>Understand your direction with Career GPS. Support your networking efforts with Crafture Network.</p><div className={ui.cards+" brief-ecosystem"}>
          <article><div className={ui.productTitle}><Image src="/assets/images/crafture-gps-logo.jpg" alt="" width={52} height={52} /><h3>Career GPS</h3></div><p>Use your résumé, LinkedIn profile, and recent job-search activity to see where progress slows and get a plan for what to improve first.</p><Link className={ui.cta} href="/product/career-gps">Explore Career GPS</Link></article>
          <article><div className={ui.productTitle}><Image src="/assets/images/crafture-network-logo.jpg" alt="" width={52} height={52} /><h3>Crafture Network</h3></div><p>Organize personalized outreach to recruiters and hiring managers on LinkedIn and Gmail. Keep messages, schedules, and follow-ups in one campaign.</p><Link className={ui.cta} href="/product/networker">Explore Crafture Network</Link></article>
        </div>
      </div></section>
    </main><BrandFooter/>
  </div>;
}
