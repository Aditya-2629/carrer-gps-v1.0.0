'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import s from './punch.module.css';

// Keep the original multi-card layout. Duplicate the list visually for a seamless loop.
export default function ReviewCarousel({ reviews }) {
  const viewport = useRef(null);
  const firstSet = useRef(null);
  const offset = useRef(0);
  const length = useRef(0);
  const animation = useRef(null);
  const touch = useRef(null);
  const resumeTimer = useRef(null);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [visible, setVisible] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [moving, setMoving] = useState(false);
  const rotating = !paused && !hovered && !keyboardFocus && !reduced && visible && tabVisible && reviews.length > 1;

  const paint = useCallback((position) => {
    offset.current = position;
    if (viewport.current && length.current > 0) {
      viewport.current.scrollLeft = ((position % length.current) + length.current) % length.current;
    }
  }, []);

  useEffect(() => {
    const node = viewport.current;
    const list = firstSet.current;
    if (!node || !list) return;
    const pref = matchMedia('(prefers-reduced-motion: reduce)');
    const readMotion = () => setReduced(pref.matches);
    const readTab = () => setTabVisible(!document.hidden);
    const resize = () => {
      length.current = list.getBoundingClientRect().width;
      paint(offset.current);
    };
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    const size = new ResizeObserver(resize);
    observer.observe(node);
    size.observe(list);
    readMotion();
    readTab();
    resize();
    pref.addEventListener('change', readMotion);
    document.addEventListener('visibilitychange', readTab);
    return () => {
      clearTimeout(resumeTimer.current);
      observer.disconnect();
      size.disconnect();
      pref.removeEventListener('change', readMotion);
      document.removeEventListener('visibilitychange', readTab);
    };
  }, [paint]);

  useEffect(() => {
    if (!rotating && !moving) return;
    let raf;
    let last;
    const frame = (now) => {
      const m = animation.current;
      if (m) {
        m.start ??= now;
        const t = Math.min(1, (now - m.start) / 360);
        paint(m.from + (m.to - m.from) * (1 - (1 - t) ** 3));
        if (t >= 1) {
          animation.current = null;
          setMoving(false);
        }
      } else if (rotating && last !== undefined) {
        paint(offset.current + Math.min(now - last, 35) * 0.038);
      }
      last = now;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [moving, rotating, paint]);

  const isMobile = () => window.matchMedia('(max-width: 620px)').matches;
  const scheduleResume = (delay = 5000) => {
    clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setPaused(false), delay);
  };
  const centerTarget = (direction, cardIndex) => {
    const node = viewport.current;
    const card = firstSet.current?.firstElementChild;
    const pitch = length.current / reviews.length;
    if (!node || !card || !pitch) return offset.current;
    const rect = card.getBoundingClientRect();
    const origin = rect.left - node.getBoundingClientRect().left + node.scrollLeft
      + (rect.width - node.clientWidth) / 2;
    if (cardIndex !== undefined) {
      const target = origin + cardIndex * pitch;
      return target + Math.round((offset.current - target) / length.current) * length.current;
    }
    const current = Math.round((offset.current - origin) / pitch);
    return origin + (current + direction) * pitch;
  };
  const step = (direction, resume = false, cardIndex) => {
    if (!length.current || !reviews.length) return;
    const from = offset.current;
    const mobile = isMobile();
    const to = mobile ? centerTarget(direction, cardIndex) : from + direction * length.current / reviews.length;
    clearTimeout(resumeTimer.current);
    setPaused(mobile || !resume);
    if (resume) setHovered(false);
    if (!resume || mobile) scheduleResume(resume ? 1100 : 5000);
    if (reduced) {
      animation.current = null;
      setMoving(false);
      paint(to);
    } else {
      animation.current = { from, to, start: null };
      setMoving(true);
    }
  };
  const startTouch = (e) => {
    if (!e.isPrimary || (e.pointerType === 'mouse' && (!isMobile() || e.button !== 0))) return;
    if (e.pointerType !== 'mouse' && e.pointerType !== 'touch' && e.pointerType !== 'pen') return;
    clearTimeout(resumeTimer.current);
    const card = e.target.closest('[data-review-index]');
    touch.current = { id: e.pointerId, x: e.clientX, y: e.clientY, cardIndex: card ? Number(card.dataset.reviewIndex) : undefined };
    e.currentTarget.setPointerCapture(e.pointerId);
    animation.current = null;
    setMoving(false);
    setPaused(true);
  };
  const endTouch = (e) => {
    const start = touch.current;
    touch.current = null;
    if (!start || start.id !== e.pointerId) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) >= 38 && Math.abs(dx) > Math.abs(dy) * 1.4) step(dx < 0 ? 1 : -1, true);
    else if (isMobile() && Math.hypot(dx, dy) < 20) step(0, false, start.cardIndex);
    else scheduleResume();
  };

  if (!reviews.length) return null;

  const renderCards = () => reviews.map(({ quote, name }, index) => (
    <li key={name} className={s.reviewCard} data-review-index={index}>
      <span className={s.reviewMark} aria-hidden="true">“</span>
      <blockquote>{quote}</blockquote>
      <div className={s.reviewByline}>
        <span aria-hidden="true">{name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('')}</span>
        <strong>{name}</strong>
      </div>
    </li>
  ));

  return (
    <div className={s.reviewCarousel} role="group" aria-roledescription="carousel" aria-label="Community reviews" data-review-autoplay={rotating}
      onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovered(true); }}
      onPointerLeave={(event) => { if (event.pointerType === 'mouse') setHovered(false); }}
      onFocusCapture={(event) => { if (event.target.matches(':focus-visible')) setKeyboardFocus(true); }}
      onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setKeyboardFocus(false); }}>
      <div ref={viewport} className={s.reviewViewport} data-reviews-track onPointerDown={startTouch} onPointerUp={endTouch}
        onPointerCancel={() => { if (touch.current) scheduleResume(); touch.current = null; }}>
        <div className={s.reviewRunway}>
          <ul ref={firstSet} className={s.reviewSet} aria-label="Reviews">{renderCards()}</ul>
          <ul className={s.reviewSet} aria-hidden="true">{renderCards()}</ul>
        </div>
      </div>
      <div className={s.reviewControls}>
        <button type="button" onClick={() => step(-1)} aria-label="Previous reviews">‹</button>
        <button type="button" onClick={() => step(1)} aria-label="Next reviews">›</button>
      </div>
    </div>
  );
}
