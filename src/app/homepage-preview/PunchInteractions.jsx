'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useId, useEffect, useRef, useState } from 'react';
import s from './punch.module.css';

export function PunchMobileMenu({ links }) {
  const menu = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  return <details ref={menu} className={s.mobileNav} onToggle={event => setMenuOpen(event.currentTarget.open)}>
    <summary>Menu</summary>
    <nav aria-label="Mobile navigation">
      {links.map(([label, href]) => href === '#products' ? (menuOpen && <ProductsMenu key={href} mobile onSelect={() => { if (menu.current) menu.current.open = false; }}/>) : <Link key={href} href={href} onClick={() => {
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


const products = [
  ['Career GPS', '/product/career-gps', '/assets/images/crafture-gps-logo.jpg'],
  ['Crafture Network', '/product/networker', '/assets/images/crafture-network-logo.jpg'],
];

export function ProductsMenu({ mobile = false, onSelect }) {
  const root = useRef(null);
  const button = useRef(null);
  const panelId = useId();
  const [mode, setMode] = useState('closed');
  const open = mode !== 'closed';
  useEffect(() => {
    if (!open) return;
    const outside = (event) => {
      if (!root.current?.contains(event.target)) setMode('closed');
    };
    const escape = (event) => {
      if (event.key !== 'Escape') return;
      const focusedInside = root.current?.contains(document.activeElement);
      if (focusedInside) {
        event.preventDefault();
        button.current?.focus();
      }
      setMode('closed');
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  return <div ref={root} className={s.productsMenu} data-mobile={mobile || undefined}
    onPointerEnter={event => {
      if (!mobile && event.pointerType === 'mouse') setMode(current => current === 'closed' ? 'hover' : current);
    }}
    onPointerLeave={event => {
      if (!mobile && event.pointerType === 'mouse' && !root.current?.querySelector(':focus')) {
        setMode(current => current === 'hover' ? 'closed' : current);
      }
    }}
    onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setMode('closed');
    }}>
    <button ref={button} type="button" className={s.productsTrigger}
      aria-expanded={open} aria-controls={panelId}
      onClick={() => setMode(current => current === 'pinned' ? 'closed' : 'pinned')}>
      Products <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12"><path d="m2.5 4.5 3.5 3 3.5-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
    </button>
    <div id={panelId} className={s.productsPanel} hidden={!open}>
      <ul className={s.productsList}>
        {products.map(([name, href, logo]) => <li key={href}>
          <Link href={href} onClick={() => { setMode('closed'); onSelect?.(); }}>
            <Image src={logo} alt="" width={30} height={30} /> <span>{name}</span>
          </Link>
        </li>)}
      </ul>
    </div>
  </div>;
}

export function PrepLink({ children, className }) {
  return <a href="#interview-prep" className={className} onClick={() => {
    const target = document.getElementById('interview-prep');
    if (target) {
      target.open = true;
      target.querySelector('summary')?.focus({ preventScroll: true });
    }
  }}>{children}</a>;
}

export function HomeReloadLink({ href, children, ...props }) {
  return <a href={href} {...props} onClick={event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (window.location.hash) {
      const url = new URL(window.location.href);
      url.hash = '';
      window.history.replaceState(window.history.state, '', url);
    }
    window.location.reload();
  }}>{children}</a>;
}
