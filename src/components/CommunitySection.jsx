'use client';

import { useState, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from './Icons';

const testimonials = [
  {
    id: 1,
    quote:
      'Very good service and excellent support. I really like the weekly discussions with the Crafture team. I’ve had a great experience with Crafture so far.',
    author: 'Hari Duraidhayalu',
    profileUrl: 'https://www.google.com/maps/contrib/118319777645624714709/reviews?hl=en-IN',
    initials: 'HD',
  },
  {
    id: 2,
    quote:
      'I had a positive experience with Crafture. The support, communication, and career guidance were all really good. Definitely recommend their service!',
    author: 'Manasa Gayathri Jagarlamudi',
    profileUrl: 'https://www.google.com/maps/contrib/116678909707237294020/reviews?hl=en-IN',
    initials: 'MJ',
  },
  {
    id: 3,
    quote:
      'Very good service and excellent support. They helped me understand what I was missing in my job search and gave me clear guidance to improve.',
    author: 'Rudrani V',
    profileUrl: 'https://www.google.com/maps/contrib/111656046378392026465/reviews?hl=en-IN',
    initials: 'RV',
  },
  {
    id: 4,
    quote:
      'I’ve had a great experience with Crafture so far. The weekly detailed discussions make a big difference because I always know what I should focus on next in my job search.',
    author: 'Alekya',
    profileUrl: 'https://www.google.com/maps/contrib/105274928390625510121/reviews?hl=en-IN',
    initials: 'A',
  },
  {
    id: 5,
    quote:
      'Really happy with Crafture’s service. They helped me improve my resume and guided me throughout my job search. Very supportive and professional team.',
    author: 'Swapnil Jadhav',
    profileUrl: 'https://www.google.com/maps/contrib/114371167551401716595/reviews?hl=en-IN',
    initials: 'SJ',
  },
];

const slideVariants = {
  enter: (dir) => ({ opacity: 0, x: dir > 0 ? 28 : -28 }),
  center: { opacity: 1, x: 0 },
  exit: (dir) => ({ opacity: 0, x: dir > 0 ? -28 : 28 }),
};

export default function CommunitySection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const start = useRef(null);
  const item = testimonials[index];

  const move = (n) => {
    setDirection(n);
    setIndex((i) => (i + n + testimonials.length) % testimonials.length);
  };

  return (
    <section className="wrap section split reviews" id="community">
      <div>
        <h2>
          In their <em>own words.</em>
        </h2>
        <p>
          Crafture members share their experience with career guidance, weekly live Q&amp;A, and
          resume feedback. Members also get hiring updates and outreach templates.
        </p>
        <div className="community-banner-frame">
          <img
            src="/assets/images/Avatar Banner.png"
            alt="Crafture community members"
            width="540"
            height="180"
            loading="lazy"
            className="community-banner-img"
          />
        </div>
      </div>

      <div
        className="review"
        onTouchStart={(e) => {
          start.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (start.current !== null) {
            const delta = e.changedTouches[0].clientX - start.current;
            if (Math.abs(delta) > 55) move(delta < 0 ? 1 : -1);
            start.current = null;
          }
        }}
      >
        <div className="review-top">
          <span className="stars" aria-label="5 out of 5 stars">
            ★★★★★
          </span>
          <span>Google review</span>
        </div>

        <div className="review-stage" aria-live="polite">
          <AnimatePresence initial={false} mode="wait" custom={direction}>
            <motion.div
              key={item.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            >
              <blockquote>“{item.quote}”</blockquote>
              <a
                className="reviewer"
                href={item.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{item.initials}</span>
                {item.author}
              </a>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="review-controls">
          <div className="review-dots" role="group" aria-label="Select review">
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                type="button"
                className="review-dot"
                aria-label={`Review ${i + 1} by ${t.author}`}
                aria-pressed={i === index}
                onClick={() => {
                  setDirection(i > index ? 1 : -1);
                  setIndex(i);
                }}
              />
            ))}
          </div>
          <span className="tabular-nums">
            {index + 1} / {testimonials.length}
          </span>
          <button
            type="button"
            className="icon-button prev"
            aria-label="Previous review"
            onClick={() => move(-1)}
          >
            <Icon name="chevron" size={17} />
          </button>
          <button
            type="button"
            className="icon-button"
            aria-label="Next review"
            onClick={() => move(1)}
          >
            <Icon name="chevron" size={17} />
          </button>
        </div>
      </div>
    </section>
  );
}
