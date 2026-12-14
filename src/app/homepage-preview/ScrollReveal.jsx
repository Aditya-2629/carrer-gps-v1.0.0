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
            const direction = (i, line) => {
              const width = window.innerWidth;
              const m = width < 640 ? 23 : width < 980 ? 42 : 69;
              if (line.matches('h2,h3')) return -m;
              if (i === 0 && lines.length > 1) return m * (lines.length === 2 ? 0.54 : -0.54);
              return m * (i % 2 ? 0.72 : 1);
            };
            gsap.fromTo(lines, { x: direction, y: 10, opacity: 0.24 }, {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 1,
              ease: 'power1.inOut',
              stagger: { each: 0.18, from: 'start' },
              scrollTrigger: { trigger: element, start: 'top 95%', end: 'top 36%', scrub: 0.42, invalidateOnRefresh: true },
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

