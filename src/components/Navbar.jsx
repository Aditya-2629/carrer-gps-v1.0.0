'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Brand from './Brand';
import Icon from './Icons';
import ThemeToggle from './ThemeToggle';
import { appUrl, extraLinks, primaryLinks } from './navigation';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const toggle = useRef(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: '-10% 0px -55% 0px' },
    );
    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section));
    const desktop = matchMedia('(min-width: 801px)');
    const close = () => setOpen(false);
    desktop.addEventListener('change', close);
    return () => {
      observer.disconnect();
      desktop.removeEventListener('change', close);
    };
  }, []);

  function link([id, name]) {
    return (
      <a
        key={id}
        href={'#' + id}
        aria-current={active === id ? 'location' : undefined}
        onClick={() => setOpen(false)}
      >
        {name}
      </a>
    );
  }

  return (
    <header
      className="masthead"
      onKeyDown={(e) => {
        if (open && e.key === 'Escape') {
          setOpen(false);
          toggle.current.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap nav-inner">
        <Brand />
        <nav className="desktop-links" aria-label="Primary">
          {primaryLinks.map(link)}
        </nav>
        <div className="nav-end">
          <ThemeToggle />
          <a
            className="button primary nav-cta"
            href={appUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Start free check
          </a>
          <button
            className="icon-button menu-toggle"
            ref={toggle}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" className="mobile-links wrap" aria-label="Mobile">
          {[...primaryLinks, ...extraLinks].map(link)}
        </nav>
      )}
      <motion.div className="nav-progress-rail" style={{ scaleX }} aria-hidden="true" />
    </header>
  );
}
