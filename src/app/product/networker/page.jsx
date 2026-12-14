import { BrandHeader, BrandFooter, BriefBlock, BriefCards } from '../../../components/brief/BrandBrief';
import Link from 'next/link';
import NetworkHeroFilm from './NetworkHeroFilm';
import WorkflowMotion from './WorkflowMotion';
import SettingsDemo from './SettingsDemo';
import NetworkScenePanel from './NetworkScenePanel';
import s from './network.module.css';
import home from "../back-home.module.css";

export const metadata = {
 title:'Crafture Network | LinkedIn & Email Outreach for Job Seekers',
 description:'Build personal outreach for hiring managers and recruiters in a Chrome extension. Organize LinkedIn and Gmail steps, schedules, and follow-ups in one campaign.',
 alternates: { canonical: '/product/networker' },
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
 return <div className={s.site+" brief-site"}>
  <BrandHeader action={requestUrl || "#get-network"} actionText="Request access"/><div className={s.frame}><Link href="/" className={home.back}><span aria-hidden="true">←</span> Back to home</Link></div>
  <main>
   <section className={s.frame+' '+s.hero} aria-labelledby="network-title">
    <div><p className={s.kicker}><i aria-hidden="true"/> CRAFTURE NETWORK</p><h1 id="network-title">Your Outreach. Your Schedule. <em>One Organized Workflow.</em></h1><p className={s.lead}>Job searching isn’t just about applying. Building relevant professional connections and following up also matter.</p><p className={s.lead}>Crafture Network helps you organize LinkedIn and Gmail outreach, personalize messages, schedule campaign actions, and manage follow-ups from one workspace.</p><div className={s.actions}><a href={requestUrl || "#get-network"} className={s.primary} data-brief-primary>Request access ↗</a></div></div>
    <NetworkHeroFilm/>
   </section>
   <section className={s.frame+' '+s.strip} aria-label="Included with Crafture Network"><div><b>LinkedIn + Gmail</b><p>Two channels, one flow.</p></div><div><b>Personalized templates</b><p>Reuse the structure, not the same message.</p></div><div><b>Scheduling controls</b><p>Decide when campaign actions are queued.</p></div></section>
   <section className={s.workflow}><div className={s.frame}><p className={s.kicker}>FROM LINKEDIN PROFILE TO CAMPAIGN</p><h2 data-product-section-title>Keep the conversation in context.</h2><WorkflowMotion/></div></section>
   <BriefBlock eyebrow="From LinkedIn profile to follow-up" title="How Crafture Network Works">
     <BriefCards ordered items={[[ 'Import Contacts','Bring relevant LinkedIn profiles into your campaign list.'],['Create a Campaign','Organize contacts around your target roles.'],['Personalize Messages','Prepare relevant LinkedIn and Gmail messages.'],['Set Your Schedule','Configure working days, hours, time zone, and daily limits.'],['Manage Your Queue','Review upcoming actions and pending steps.'],['Follow Up','Keep track of conversations and next steps.']]}/>
     <p className="brief-motto">One organized workflow for more intentional professional outreach.</p>
   </BriefBlock>
   <section className={s.frame+' '+s.afterLaunch} aria-labelledby="after-launch-title">
    <div><p className={s.kicker}>AFTER YOU LAUNCH</p><h2 data-product-section-title id="after-launch-title">See what’s next without guessing.</h2><p className={s.lead}>Use Queue to see what’s scheduled or waiting. Open Import history to see which LinkedIn searches you brought in.</p></div>
    <NetworkScenePanel kind="queue"/>
   </section>
   <section className={s.frame+' '+s.afterLaunch} aria-labelledby="reply-title">
    <div><p className={s.kicker}>MESSAGES &amp; REPLY PLAYBOOK</p><h2 data-product-section-title id="reply-title">A useful reply, ready to edit.</h2><p className={s.lead}>Save templates for common questions. Use a reply draft as a starting point, then check it before you send.</p></div>
    <NetworkScenePanel kind="replies"/>
   </section>
   <section className={s.frame+' '+s.settings} id="controls"><div><p className={s.kicker}>SETTINGS &amp; INTEGRATIONS</p><h2 data-product-section-title>Stay in Control of Your Campaigns</h2><p className={s.lead}>Your outreach should follow your preferences. Set working days and hours, configure daily limits, review queued actions, and manage your connected integrations. Pause the campaign if your plans change.</p><p className="brief-assessment-note">Always review the available controls before launching your outreach.</p><SettingsDemo/></div><div className={s.settingsGrid}>{settings.map(([mark,title,copy])=><article key={title}><span aria-hidden="true">{mark}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
   <section className={s.frame+' '+s.privacy} aria-labelledby="network-data-title">
    <div><p className={s.kicker}>WHERE YOUR DATA LIVES</p><h2 data-product-section-title id="network-data-title">Your Data and Privacy</h2><p className={s.lead}>Crafture Network stores campaign information in your browser by default. Before connecting an optional integration, check what information it accesses and how it is used.</p><NetworkScenePanel kind="privacy"/></div>
    <ul className={s.dataRows}>
      <li><span aria-hidden="true">01</span><div><h3>Saved in your browser</h3><p>Campaigns, lists and message templates are stored in the extension by default.</p></div></li>
      <li><span aria-hidden="true">02</span><div><h3>Runs through your accounts</h3><p>Already signed in to LinkedIn in Chrome? Crafture Network uses that session. Gmail steps use the email account you connect. Both channels need an internet connection.</p></div></li>
      <li><span aria-hidden="true">03</span><div><h3>Integrations are optional</h3><p>If you connect Drive backup, Telegram or an AI provider, those services receive the data needed for the feature you use.</p></div></li>
    </ul>
   </section>
   <section className={s.end} id="get-network"><div className={s.frame+' '+s.endGrid}><div><p className={s.kicker}>REQUEST ACCESS</p><h2 data-product-section-title>Build your first outreach campaign.</h2><p className={s.lead}>Request access to Crafture Network on WhatsApp. The message opens ready to send, and we’ll share extension access after we receive it.</p>{requestUrl?<a href={requestUrl} data-brief-primary className={s.primary}>Request access on WhatsApp ↗</a>:<button type="button" className={s.primary} disabled>Request access on WhatsApp ↗</button>}</div><div><details><summary>How do I get access?</summary><p>Use the WhatsApp button to open the prefilled request, then tap Send. The Crafture team will share access with you directly.</p></details><details><summary>Do I need to sign in to LinkedIn again?</summary><p>No. Sign in to LinkedIn as usual in Chrome. Crafture Network runs as a Chrome extension and uses your existing LinkedIn session.</p></details><details><summary>Where is my campaign data stored?</summary><p>Campaigns, lists and templates are saved in your browser by default. If you connect Drive backup, Telegram or an AI provider, the chosen service receives data needed for that feature.</p></details><details><summary>How do I import LinkedIn profiles?</summary><p>With the extension installed, open a supported LinkedIn people-results page and choose Import to Crafture. Profiles found on the page can be added to your campaign list.</p></details><details><summary>Can I use a saved list in a new campaign?</summary><p>Yes. Choose Saved Lists in the campaign wizard, select an imported list, then add the LinkedIn or Gmail steps you want.</p></details><details><summary>Can I review my scheduled actions?</summary><p>Open Queue to see upcoming actions and steps waiting for acceptance. Check working days, time zone and daily limits in Settings.</p></details><details><summary>Can I use LinkedIn and Gmail separately?</summary><p>Yes. Set up LinkedIn-only or Gmail-only campaigns, or include both in a single sequence.</p></details><details><summary>Can I pause a campaign?</summary><p>Yes. Use the available campaign controls to pause it.</p></details><details><summary>What happens if I disconnect an integration?</summary><p>Features that rely on that service may stop working. Review the integration settings or ask Crafture about connected services and stored data.</p></details><details><summary>Are LinkedIn or Gmail official partners?</summary><p>No. They are separate services. Review the relevant platform rules before using outreach tools.</p></details></div></div></section>
  </main>
  <BrandFooter/>
 </div>;
}
