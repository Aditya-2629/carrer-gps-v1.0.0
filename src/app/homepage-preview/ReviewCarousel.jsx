'use client';

import { useEffect, useRef, useState } from 'react';
import s from './punch.module.css';

const ROTATION_MS = 6500;

export default function ReviewCarousel({ reviews }) {
  const host = useRef(null);
  const gesture = useRef(null);
  const [index, setIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [reduced, setReduced] = useState(true);
  const [visible, setVisible] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReduced(preference.matches);
    const updateTab = () => setTabVisible(!document.hidden);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    if (host.current) observer.observe(host.current);
    updateMotion();
    updateTab();
    preference.addEventListener('change', updateMotion);
    document.addEventListener('visibilitychange', updateTab);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', updateTab);
    };
  }, []);

  const rotating = autoplay && !reduced && visible && tabVisible && reviews.length > 1;
  useEffect(() => {
    if (!rotating) return;
    const timer = setTimeout(() => setIndex((current) => (current + 1) % reviews.length), ROTATION_MS);
    return () => clearTimeout(timer);
  }, [rotating, index, reviews.length]);

  if (!reviews.length) return null;
  const { quote, name } = reviews[index];
  const move = (step, resume = false) => {
    setAutoplay(resume);
    setIndex((current) => (current + step + reviews.length) % reviews.length);
  };
  const startSwipe = (event) => {
    if (!event.isPrimary || (event.pointerType !== 'touch' && event.pointerType !== 'pen')) return;
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
    setAutoplay(false);
  };
  const endSwipe = (event) => {
    const start = gesture.current;
    if (!start || start.id !== event.pointerId) return;
    gesture.current = null;
    const x = event.clientX - start.x;
    const y = event.clientY - start.y;
    if (Math.abs(x) >= 38 && Math.abs(x) > Math.abs(y) * 1.4) move(x < 0 ? 1 : -1, true);
  };

  return (
    <div ref={host} className={s.reviewCarousel} role="group" aria-roledescription="carousel" aria-label="Community reviews" data-review-autoplay={rotating}
      onFocusCapture={(event) => { if (event.target.matches(':focus-visible')) setAutoplay(false); }}>
      <figure className={s.reviewQuote} aria-live={rotating ? 'off' : 'polite'} aria-atomic="true"
        onPointerDown={startSwipe} onPointerUp={endSwipe} onPointerCancel={() => { gesture.current = null; }}>
        <blockquote>{quote}</blockquote>
        <figcaption>{name}</figcaption>
      </figure>
      <div className={s.reviewControls}>
        {!reduced && <button className={s.reviewRotation} type="button" onClick={() => setAutoplay((current) => !current)} aria-label={autoplay ? 'Pause review rotation' : 'Start review rotation'}>{autoplay ? 'Pause' : 'Play'}</button>}
        <button type="button" onClick={() => move(-1)} aria-label="Previous review">‹</button>
        <span>{index + 1} / {reviews.length}</span>
        <button type="button" onClick={() => move(1)} aria-label="Next review">›</button>
      </div>
    </div>
  );
}
