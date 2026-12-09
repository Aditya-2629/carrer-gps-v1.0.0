'use client';
import Link from 'next/link';
import { useRef } from 'react';
import s from './punch.module.css';

export function PunchMobileMenu({ links }) {
  const menu = useRef(null);
  return <details ref={menu} className={s.mobileNav}>
    <summary>Menu</summary>
    <nav aria-label="Mobile navigation">
      {links.map(([label, href]) => <Link key={href} href={href} onClick={() => {
        if (menu.current) menu.current.open = false;
        window.requestAnimationFrame(() => {
          const target = document.getElementById(href.slice(1));
          if (target) {
            if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
            target.focus({ preventScroll: true });
          }
        });
      }}>{label}</Link>)}
    </nav>
  </details>;
}

export function PrepLink({ children }) {
  return <a href="#interview-prep" onClick={() => {
    const target = document.getElementById('interview-prep');
    if (target) {
      target.open = true;
      target.querySelector('summary')?.focus({ preventScroll: true });
    }
  }}>{children}</a>;
}
