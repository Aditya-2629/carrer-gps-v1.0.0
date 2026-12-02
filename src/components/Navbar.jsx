'use client';

import React, { useState, useEffect } from 'react';
import ThemeToggle from './ThemeToggle';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://carrer-gps-asess.onrender.com';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
      const sections = ['hero', 'problem', 'features', 'beforeafter', 'howitworks', 'pricing', 'faq'];
      const scrollPos = window.scrollY + 180;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveNav(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`} role="banner" id="mainHeader">
      <div className="container nav-container">
        <a href="#hero" className="brand-logo" aria-label="Crafture Career GPS Home" onClick={() => setIsDrawerOpen(false)}>
          <img src="/assets/images/crafture-logo.png" alt="Crafture Logo" className="brand-logo-img" width="136" height="40" />
          
        </a>

        <nav aria-label="Primary Navigation" className="desktop-nav">
          <ul className="nav-links">
            <li><a href="#problem" className={`nav-link ${activeNav === 'problem' ? 'active' : ''}`}>Why No Calls</a></li>
            <li><a href="#features" className={`nav-link ${activeNav === 'features' ? 'active' : ''}`}>Tools</a></li>
            <li><a href="#beforeafter" className={`nav-link ${activeNav === 'beforeafter' ? 'active' : ''}`}>Before &amp; After</a></li>
            <li><a href="#howitworks" className={`nav-link ${activeNav === 'howitworks' ? 'active' : ''}`}>How It Works</a></li>
            <li><a href="#pricing" className={`nav-link ${activeNav === 'pricing' ? 'active' : ''}`}>Pricing</a></li>
            <li><a href="#faq" className={`nav-link ${activeNav === 'faq' ? 'active' : ''}`}>FAQ</a></li>
          </ul>
        </nav>

        <div className="nav-actions">
          <ThemeToggle />

          <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-shimmer btn-sm nav-cta" id="navFreeAnalysisBtn">
            <span>Start Free Check</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </a>

          <button
            className="mobile-nav-toggle"
            id="mobileMenuBtn"
            aria-label="Toggle navigation menu"
            aria-expanded={isDrawerOpen}
            onClick={() => setIsDrawerOpen(prev => !prev)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${isDrawerOpen ? 'open' : ''}`} id="mobileDrawer" style={{ display: isDrawerOpen ? 'flex' : 'none' }}>
        <a href="#hero" className="mobile-link" onClick={() => setIsDrawerOpen(false)}>Home</a>
        <a href="#problem" className="mobile-link" onClick={() => setIsDrawerOpen(false)}>Why No Calls</a>
        <a href="#features" className="mobile-link" onClick={() => setIsDrawerOpen(false)}>Tools</a>
        <a href="#beforeafter" className="mobile-link" onClick={() => setIsDrawerOpen(false)}>Before &amp; After</a>
        <a href="#howitworks" className="mobile-link" onClick={() => setIsDrawerOpen(false)}>How It Works</a>
        <a href="#pricing" className="mobile-link" onClick={() => setIsDrawerOpen(false)}>Pricing</a>
        <a href="#community" className="mobile-link" onClick={() => setIsDrawerOpen(false)}>Reviews</a>
        <a href="#faq" className="mobile-link" onClick={() => setIsDrawerOpen(false)}>FAQ</a>

        <div className="mobile-drawer-theme-row">
          <span className="mobile-theme-text">Theme</span>
          <ThemeToggle showLabel={true} className="mobile-theme-btn" />
        </div>

        <div className="mobile-drawer-cta">
          <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-block">
            Check My Job Search
          </a>
        </div>
      </div>
    </header>
  );
}
