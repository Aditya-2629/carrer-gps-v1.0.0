'use client';

import { useState } from 'react';
import s from './punch.module.css';

export default function ReviewCarousel({ reviews }) {
  const [index, setIndex] = useState(0);
  if (!reviews.length) return null;
  const { quote, name } = reviews[index];
  const move = (step) => setIndex((current) => (current + step + reviews.length) % reviews.length);

  return (
    <div className={s.reviewCarousel} role="group" aria-roledescription="carousel" aria-label="Community reviews">
      <figure className={s.reviewQuote} aria-live="polite" aria-atomic="true">
        <blockquote>{quote}</blockquote>
        <figcaption>{name}</figcaption>
      </figure>
      <div className={s.reviewControls}>
        <button type="button" onClick={() => move(-1)} aria-label="Previous review">‹</button>
        <span>{index + 1} / {reviews.length}</span>
        <button type="button" onClick={() => move(1)} aria-label="Next review">›</button>
      </div>
    </div>
  );
}
