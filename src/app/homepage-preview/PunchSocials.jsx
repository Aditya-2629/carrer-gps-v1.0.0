'use client';
import s from './social-footer.module.css';

const marks = [
 ['LinkedIn', <><rect x="3.8" y="9" width="3.4" height="11" rx=".4"/><circle cx="5.5" cy="5.6" r="1.8"/><path d="M10 9h3.3v1.5c.8-1.1 1.9-1.8 3.5-1.8 2.8 0 4.2 1.8 4.2 5V20h-3.4v-5.7c0-1.6-.6-2.4-1.8-2.4-1.4 0-2.4 1.1-2.4 2.7V20H10z"/></>],
 ['Instagram', <><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="17.7" cy="6.6" r="1.1"/></>],
 ['TikTok', <path d="M15 3h3c.2 2.2 1.5 3.6 4 4v3.2a8 8 0 0 1-4-1.5v7.1a5.8 5.8 0 1 1-6-5.8v3.2a2.6 2.6 0 1 0 3 2.6z"/>],
 ['X', <path d="M17.2 3h3.3l-7.2 8.2L21.8 21h-6.6l-5.1-6.7L4.4 21H1l7.8-8.9L.7 3h6.8l4.6 6.1zm-1.1 16h1.8L6.5 4.9H4.6z"/>],
 ['YouTube', <path fillRule="evenodd" d="M21.6 7.3A2.8 2.8 0 0 0 19.7 5.4C18 5 12 5 12 5s-6 0-7.7.4a2.8 2.8 0 0 0-1.9 1.9A29 29 0 0 0 2 12a29 29 0 0 0 .4 4.7 2.8 2.8 0 0 0 1.9 1.9c1.7.4 7.7.4 7.7.4s6 0 7.7-.4a2.8 2.8 0 0 0 1.9-1.9A29 29 0 0 0 22 12a29 29 0 0 0-.4-4.7ZM10 15l5.2-3L10 9v6Z"/>],
 ['Facebook', <path d="M14 21v-8h3l.5-3.4H14V7.4c0-1 .3-1.7 1.7-1.7h1.8v-3a17 17 0 0 0-2.6-.2c-2.7 0-4.5 1.7-4.5 4.6v2.5H7.5V13h2.9v8z"/>],
];

export default function PunchSocials(){
 return <div className={s.social} aria-label="Crafture social channels">
  <span className={s.label}>Find Crafture <small>Links coming soon</small></span>
  <ul>{marks.map(([name,mark])=><li key={name}>
   <button type="button" title={name+' link coming soon. Refresh this page.'} aria-label={name+' link coming soon. Refresh this page.'} onClick={()=>window.location.reload()}>
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">{mark}</svg>
   </button>
  </li>)}</ul>
 </div>;
}
