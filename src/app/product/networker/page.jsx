import Link from 'next/link';
import Image from 'next/image';
import logo from '../../../../public/assets/images/crafture-network-logo.jpg';
import NetworkHeroFilm from './NetworkHeroFilm';
import WorkflowMotion from './WorkflowMotion';
import SettingsDemo from './SettingsDemo';
import NetworkScenePanel from './NetworkScenePanel';
import s from './network.module.css';
import home from "../back-home.module.css";

export const metadata = {
 title:'Crafture Network | LinkedIn & Email Outreach for Job Seekers',
 description:'Build personal outreach for hiring managers and recruiters in a Chrome extension. Organize LinkedIn and Gmail steps, schedules, and follow-ups in one campaign.',
 robots:{index:false,follow:false},
 alternates:{canonical:null},
};
const whatsappNumber='918401749316';
const requestText='Hey Crafture team, I’d like to try Crafture Network. Could you share access to the Chrome extension?';
const requestUrl=/^[1-9]\d{7,14}$/.test(whatsappNumber)
 ? 'https://wa.me/'+whatsappNumber+'?text='+encodeURIComponent(requestText)
 : null;
const settings=[
 ['◷','Set your schedule','Choose working days, hours, time zone and daily limits. Check what’s due in the queue.'],
 ['✉','Connect Gmail','Choose a Gmail account for email steps alongside your LinkedIn outreach.'],
 ['↗','Use Telegram','Connect the optional Telegram assistant for campaign updates and quick access on mobile.'],
 ['✦','Connect an AI provider','Use the optional writing assistant for personal openers and reply drafts.'],
 ['↧','Back up your work','Make a local backup or connect Google Drive for cloud backups.'],
];
export default function NetworkerPage(){
 return <div className={s.site}>
  <header className={s.frame}><nav className={s.nav} aria-label="Product navigation"><Link href="/homepage-preview" className={s.brand} aria-label="Crafture homepage"><Image src={logo} className={s.logo} alt=""/>Crafture Network</Link><a className={s.primary} href={requestUrl || '#get-network'}>Request access ↗</a></nav>
      <Link href="/homepage-preview" className={home.back}><span aria-hidden="true">←</span> Back to home</Link>
    </header>
  <main>
   <section className={s.frame+' '+s.hero} aria-labelledby="network-title">
    <div><p className={s.kicker}><i aria-hidden="true"/> CRAFTURE NETWORK</p><h1 id="network-title">Make the right connection. <em>Follow through.</em></h1><p className={s.lead}>Reach hiring managers and recruiters with a personal note. Organize LinkedIn and Gmail outreach, follow-ups, and your schedule in one campaign.</p><div className={s.actions}><a href="#campaign" className={s.primary}>See a campaign ↘</a><a href="#controls" className={s.secondary}>Explore controls</a></div></div>
    <NetworkHeroFilm/>
   </section>
   <section className={s.frame+' '+s.strip} aria-label="Included with Crafture Network"><div><b>LinkedIn + Gmail</b><p>Two channels, one flow.</p></div><div><b>Personalized templates</b><p>Reuse the structure, not the same message.</p></div><div><b>Scheduling controls</b><p>Decide when campaign actions are queued.</p></div></section>
   <section className={s.workflow}><div className={s.frame}><p className={s.kicker}>FROM LINKEDIN PROFILE TO CAMPAIGN</p><h2>Keep the conversation in context.</h2><WorkflowMotion/></div></section>
   <section className={s.frame+' '+s.afterLaunch} aria-labelledby="after-launch-title">
    <div><p className={s.kicker}>AFTER YOU LAUNCH</p><h2 id="after-launch-title">See what’s next without guessing.</h2><p className={s.lead}>Use Queue to see what’s scheduled or waiting. Open Import history to see which LinkedIn searches you brought in.</p></div>
    <NetworkScenePanel kind="queue"/>
   </section>
   <section className={s.frame+' '+s.afterLaunch} aria-labelledby="reply-title">
    <div><p className={s.kicker}>MESSAGES &amp; REPLY PLAYBOOK</p><h2 id="reply-title">A useful reply, ready to edit.</h2><p className={s.lead}>Save templates for common questions. Use a reply draft as a starting point, then check it before you send.</p></div>
    <NetworkScenePanel kind="replies"/>
   </section>
   <section className={s.frame+' '+s.settings} id="controls"><div><p className={s.kicker}>SETTINGS &amp; INTEGRATIONS</p><h2>Your schedule, your setup.</h2><p className={s.lead}>Choose when a campaign runs and which accounts it uses. Pause the campaign if your plans change.</p><SettingsDemo/></div><div className={s.settingsGrid}>{settings.map(([mark,title,copy])=><article key={title}><span aria-hidden="true">{mark}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
   <section className={s.frame+' '+s.privacy} aria-labelledby="network-data-title">
    <div><p className={s.kicker}>WHERE YOUR DATA LIVES</p><h2 id="network-data-title">Local by default.</h2><p className={s.lead}>Your campaign workspace lives in the browser extension. There’s no separate LinkedIn sign-in inside Crafture Network.</p><NetworkScenePanel kind="privacy"/></div>
    <ul className={s.dataRows}>
      <li><span aria-hidden="true">01</span><div><h3>Saved in your browser</h3><p>Campaigns, lists and message templates are stored in the extension by default.</p></div></li>
      <li><span aria-hidden="true">02</span><div><h3>Runs through your accounts</h3><p>Already signed in to LinkedIn in Chrome? Crafture Network uses that session. Gmail steps use the email account you connect. Both channels need an internet connection.</p></div></li>
      <li><span aria-hidden="true">03</span><div><h3>Integrations are optional</h3><p>If you connect Drive backup, Telegram or an AI provider, those services receive the data needed for the feature you use.</p></div></li>
    </ul>
   </section>
   <section className={s.end} id="get-network"><div className={s.frame+' '+s.endGrid}><div><p className={s.kicker}>REQUEST ACCESS</p><h2>Build your first outreach campaign.</h2><p className={s.lead}>Request access to Crafture Network on WhatsApp. The message opens ready to send, and we’ll share extension access after we receive it.</p>{requestUrl?<a href={requestUrl} className={s.primary}>Request access on WhatsApp ↗</a>:<button type="button" className={s.primary} disabled>Request access on WhatsApp ↗</button>}</div><div><details><summary>How do I get access?</summary><p>Use the WhatsApp button to open the prefilled request, then tap Send. The Crafture team will share access with you directly.</p></details><details><summary>Do I need to sign in to LinkedIn again?</summary><p>No. Sign in to LinkedIn as usual in Chrome. Crafture Network runs as a Chrome extension and uses your existing LinkedIn session.</p></details><details><summary>Where is my campaign data stored?</summary><p>Campaigns, lists and templates are saved in your browser by default. If you connect Drive backup, Telegram or an AI provider, the chosen service receives data needed for that feature.</p></details><details><summary>How do I import LinkedIn profiles?</summary><p>With the extension installed, open a supported LinkedIn people-results page and choose Import to Crafture. Profiles found on the page can be added to your campaign list.</p></details><details><summary>Can I use a saved list in a new campaign?</summary><p>Yes. Choose Saved Lists in the campaign wizard, select an imported list, then add the LinkedIn or Gmail steps you want.</p></details><details><summary>How do I see what’s scheduled?</summary><p>Open Queue to see upcoming actions and steps waiting for acceptance. Check working days, time zone and daily limits in Settings.</p></details><details><summary>Can I run a campaign on just one channel?</summary><p>Yes. Set up LinkedIn-only or Gmail-only campaigns, or include both in a single sequence.</p></details></div></div></section>
  </main>
  <footer className={s.frame+' '+s.footer}><Link href="/homepage-preview#products">← Explore all Crafture products</Link><span>Crafture Network</span></footer>
 </div>;
}
