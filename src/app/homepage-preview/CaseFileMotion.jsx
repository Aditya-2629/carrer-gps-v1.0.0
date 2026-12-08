'use client';

import { useEffect, useRef } from 'react';

export default function CaseFileMotion({ className, children }) {
  const story = useRef(null);
  useEffect(() => {
    if (!story.current || !('IntersectionObserver' in window)) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.35) continue;
        entry.target.dataset.inView = 'true';
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.35 });
    for (const step of story.current.children) observer.observe(step);
    return () => observer.disconnect();
  }, []);
  return <ol ref={story} className={className}>{children}</ol>;
}
