'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const marketingPages = new Set(['/', '/homepage-preview', '/about', '/product/career-gps', '/product/networker']);

export default function SmoothPageScroll() {
  const pathname = usePathname();
  useEffect(() => {
    if (!marketingPages.has(pathname)) return;
    const preference = window.matchMedia('(prefers-reduced-motion: no-preference) and (any-pointer: fine)');
    let disposed = false;
    let scroller;
    const stop = () => {
      scroller?.destroy();
      scroller = undefined;
    };
    const sync = async () => {
      if (!preference.matches) {
        stop();
        return;
      }
      try {
        const { default: Lenis } = await import('lenis');
        if (disposed || !preference.matches || scroller) return;
        scroller = new Lenis({
          autoRaf: true,
          smoothWheel: true,
          syncTouch: false,
          lerp: 0.17,
          allowNestedScroll: true,
        });
      } catch {
        // Wheel, touch, and keyboard keep their native behavior on load failure.
      }
    };
    void sync();
    preference.addEventListener('change', sync);
    return () => {
      disposed = true;
      preference.removeEventListener('change', sync);
      stop();
    };
  }, [pathname]);
  return null;
}
