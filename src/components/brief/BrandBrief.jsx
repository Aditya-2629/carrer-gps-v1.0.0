import Link from 'next/link';
import Image from 'next/image';
import { HomeReloadLink, PunchMobileMenu, ProductsMenu } from '../../app/homepage-preview/PunchInteractions';
import nav from '../../app/homepage-preview/punch.module.css';

export const assessmentCta = 'Start Your Career Assessment';
export const assessmentPath = '/product/career-gps#get-started';

export function BrandHeader({ homepage = false, action = assessmentPath, actionText = assessmentCta }) {
  const Brand = homepage ? HomeReloadLink : Link;
  const links = [['Products','#products'],['How It Works',homepage?'#how-it-works':'/#how-it-works'], ['About','/about']];
  return <header className={'brief-header '+nav.header}><div className={nav.navWrap}>
    <Brand href="/" className={nav.brand} aria-label="Crafture home"><Image src="/assets/images/crafture-logo-ui.webp" alt="Crafture" width={136} height={43} priority /></Brand>
    <nav className={nav.desktopNav} aria-label="Main navigation"><ProductsMenu/>{links.slice(1).map(([label,href])=><Link key={href} href={href}>{label}</Link>)}</nav>
    <Link className={'brief-button '+nav.navCta} href={action}>{actionText} <span aria-hidden="true">↗</span></Link>
    <PunchMobileMenu links={[...links,[actionText,action]]}/>
  </div></header>;
}
function FooterContactIcon({ type }) {
  return (
    <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      {type === 'location' ? <><path d="M19.5 10c0 5.2-7.5 10.5-7.5 10.5S4.5 15.2 4.5 10a7.5 7.5 0 0 1 15 0Z"/><circle cx="12" cy="10" r="2.5"/></> : <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>}
    </svg>
  );
}
export function BrandFooter(){
  const columns=[['Products',[['Career GPS','/product/career-gps'],['Crafture Network','/product/networker']]],['Company',[['About Crafture','/about'],['How It Works','/#how-it-works']]],['Support',[['Questions about Crafture','/#faq'],['Request Network access','/product/networker#get-network']]]];
  return <footer className="brief-footer"><div className="brief-footer-inner">
    <div className="brief-footer-brand"><Link href="/" aria-label="Crafture home"><Image src="/assets/images/crafture-logo-ui.webp" alt="Crafture" width={132} height={42}/></Link><strong>Your Career. Your Direction. Your GPS.</strong><p>Technology and practical tools to help you understand your career challenges and navigate your next move.</p><address className="brief-contact">
      <span><FooterContactIcon type="location"/>Location: Houston, Texas</span>
      <a href="mailto:hello@crafture.me"><FooterContactIcon type="email"/>hello@crafture.me</a>
    </address>
    <div className="brief-socials" role="group" aria-label="Crafture social profiles">
      <a href="https://www.instagram.com/crafture.me/" aria-label="Crafture on Instagram" title="Instagram">
        <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.6" r=".85" fill="currentColor" stroke="none"/></svg>
      </a>
      <a href="https://www.linkedin.com/company/crafture-me/" aria-label="Crafture on LinkedIn" title="LinkedIn">
        <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v5m4 0v-5m0 2.2a2 2 0 0 1 4 0V16"/><circle cx="8" cy="8" r=".85" fill="currentColor" stroke="none"/></svg>
      </a>
      <a href="mailto:hello@crafture.me" aria-label="Email Crafture" title="Email Crafture">
        <FooterContactIcon type="email"/>
      </a>
    </div></div>
    {columns.map(([title,items])=><nav key={title} aria-label={title}><h2>{title}</h2>{items.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}</nav>)}
  </div></footer>;
}
export function BriefBlock({ id, eyebrow, title, children, tone, className='' }){
  return <section id={id} className={'brief-block '+className} data-tone={tone}><div className="brief-block-inner">
    <div className="brief-block-heading">{eyebrow&&<p className="brief-eyebrow">{eyebrow}</p>}{title&&<h2>{title}</h2>}</div>{children}
  </div></section>;
}
const marks = {
  note:<><path d="M6 3h8l4 4v14H6V3z"/><path d="M14 3v5h4M9 12h6m-6 4h6"/></>,
  find:<><circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5"/></>,
  guide:<><path d="M12 3v18m-6 0h12M5 6h12l3 3-3 3H5z"/></>,
  act:<><path d="M4 17c4-1 6-4 8-8 2-3 4-4 8-5-1 4-2 6-5 8-4 2-7 4-8 8l-3-3z"/><path d="M14 10h.01"/></>,
};
export function RouteFlow(){
  const steps=[['Understand the situation','Start with your experience, target roles, and job-search activity.'],['Identify bottlenecks','Find the point where progress starts to slow down.'],['Prioritize what matters','Focus on the change that fits your situation.'],['Take action','Choose a practical next step you can follow through on.']];
  return <ol className="brief-route">{steps.map(([name,desc],i)=><li key={name}><span className="brief-route-icon"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{marks[['note','find','guide','act'][i]]}</svg></span><div><span className="brief-step-index">0{i+1}</span><h3>{name}</h3><p>{desc}</p></div></li>)}</ol>;
}
export function BriefCards({items, ordered=false}){
  const Tag=ordered?'ol':'ul';
  return <Tag className="brief-cards">{items.map(([title,body],i)=><li key={title}>{ordered&&<span className="brief-step-index">0{i+1}</span>}<h3>{title}</h3>{body&&<p>{body}</p>}</li>)}</Tag>;
}
