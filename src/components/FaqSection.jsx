'use client';

import { faqs } from '../content/faqs';
import { useMascot } from '../context/MascotContext';

export default function FaqSection() {
  const mascot = useMascot();
  return (
    <section className="section wrap split faq" id="faq">
      <div>
        <h2>
          Career check <em>questions.</em>
        </h2>
        <p>How the resume benchmark works, what your report covers, and what you get for free.</p>
      </div>
      <div className="faq-list">
        {faqs.map((item, index) => (
          <details
            key={item.q}
            name="career-questions"
            open={index === 0}
            onToggle={(event) => {
              if (
                event.currentTarget.open &&
                event.currentTarget.contains(document.activeElement)
              ) {
                mascot?.explain({
                  section: 'faq',
                  label: 'Question',
                  text: item.a,
                  pose: 'compass',
                });
              }
            }}
          >
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
