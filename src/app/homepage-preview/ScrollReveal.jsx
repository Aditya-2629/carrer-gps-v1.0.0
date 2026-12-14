'use client';

import { useEffect } from 'react';

export default function ScrollReveal() {
  useEffect(() => {
    const root = document.getElementById('homepage-main');
    if (!root) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let active = true;
    let media;

    const setup = async () => {
      try {
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([
          import('gsap'),
          import('gsap/ScrollTrigger'),
        ]);
        if (!active || media || preference.matches) return;
        gsap.registerPlugin(ScrollTrigger);
        media = gsap.matchMedia();
        media.add('(prefers-reduced-motion: no-preference)', () => {
          const hero = root.querySelector('[data-scroll-hero]');
          if (hero) {
            const lines = hero.querySelectorAll('h1 > span, h1 > em, :scope > p');
            gsap.to(lines, {
              y: -14, opacity: 0.55, stagger: 0.065, ease: 'none',
              scrollTrigger: { trigger: hero, start: 'top 18%', end: 'bottom 12%', scrub: 0.24 },
            });
          }
          const groups = '[data-scroll-reveal], .brief-block-heading, .brief-callout, .brief-route li > div, .brief-block-inner > .brief-prose';
          for (const element of root.querySelectorAll(groups)) {
            const textSelector = ':scope > h2, :scope > h3, :scope > p, :scope > strong, :scope > summary > [data-scroll-line]';
            const lines = element.matches('p') ? [element] : [...element.querySelectorAll(textSelector)];
            if (!lines.length) continue;
            gsap.fromTo(lines, { y: 24, opacity: 0.18 }, {
              y: 0,
              opacity: 1,
              duration: 0.56,
              ease: 'power2.out',
              stagger: { each: 0.085, from: 'start' },
              scrollTrigger: { trigger: element, start: 'top 94%', end: 'top 68%', scrub: 0.24 },
            });
          }
        }, root);
      } catch {
        // The page is usable without animation, including when the chunk fails to load.
        media?.revert();
        media = undefined;
      }
    };
    const sync = () => {
      if (preference.matches) {
        media?.revert();
        media = undefined;
      } else if (!media) {
        void setup();
      }
    };
    if (document.readyState === 'complete') sync();
    else window.addEventListener('load', sync, { once: true });
    preference.addEventListener('change', sync);
    return () => {
      active = false;
      window.removeEventListener('load', sync);
      preference.removeEventListener('change', sync);
      media?.revert();
    };
  }, []);
  return null;
}

