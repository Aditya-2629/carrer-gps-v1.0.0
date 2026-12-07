import React from 'react';

const LOOP_STEPS = [
  { step: 'Assess', text: 'Your resume, LinkedIn, and recent applications, checked against real hiring data.' },
  { step: 'Diagnose', text: 'Pinpoint the exact stage where your search stalls \u2014 applications, screens, or finals.' },
  { step: 'Optimise', text: 'Fix what matters: ATS resume optimization, LinkedIn recruiter SEO, and STAR method resume bullets.' },
  { step: 'Execute', text: 'Follow a clear 30/60/90 day career roadmap instead of applying at random.' },
  { step: 'Improve', text: 'Track what changes, learn from every round, and keep getting sharper.' },
];

const PILLARS = [
  {
    title: 'Why Crafture?',
    text: 'Most job advice is guesswork. Crafture replaces it with evidence \u2014 your profile measured against 90+ real US job descriptions, so every fix earns its place.',
  },
  {
    title: 'Our Mission',
    text: 'To give every US job seeker a clear, honest answer to one question: what exactly is blocking my interviews \u2014 and what do I fix first?',
  },
  {
    title: 'Our Vision',
    text: 'A job search where no one sends 200 applications into the void. Where effort goes to the fixes that actually move the needle.',
  },
];

const VALUES = [
  { title: 'Evidence over guesswork', text: 'Real job descriptions and recruiter behaviour, not generic tips.' },
  { title: 'Clarity over jargon', text: 'Plain language, one next step at a time. No career-speak.' },
  { title: 'Momentum over perfection', text: 'Small, focused fixes every week beat a perfect resume that never ships.' },
  { title: 'Built for every path', text: 'OPT, H-1B, and US citizens \u2014 the same honest diagnosis for everyone.' },
];

const GOALS = [
  { title: 'See the bottleneck', text: 'Every job seeker should know their exact job search bottleneck diagnosis \u2014 in minutes, not months.' },
  { title: 'Make effort count', text: 'Turn scattered applying into a focused plan that compounds week after week.' },
  { title: 'Keep guidance reachable', text: 'Expert-level career intelligence without agency fees or a cut of your salary.' },
];

export default function BrandIdentitySection() {
  return (
    <section className="section brand-section" id="about" aria-labelledby="brand-heading">
      <div className="container">
        <div className="text-center" style={{ marginBottom: '48px' }}>
          <div className="badge badge-emerald">
            <span className="pulse-dot" aria-hidden="true" />
            Who We Are
          </div>
          <h2 className="section-heading text-balance" id="brand-heading">
            Crafture Is a Career Intelligence Platform.
            <br />
            <span className="gradient-text">Not a Consultancy. Not an Agency.</span>
          </h2>
          <p className="section-subtext text-pretty" style={{ maxWidth: '720px', margin: '0 auto' }}>
            Crafture is a career intelligence platform built by US recruiters. Our AI career
            assessment reads your resume, LinkedIn, and application history the way a hiring
            team would \u2014 then tells you, plainly, what to fix and in what order.
          </p>
        </div>

        <div className="brand-loop" aria-label="How Crafture works">
          {LOOP_STEPS.map((item, idx) => (
            <div key={item.step} className="brand-loop-step">
              <span className="brand-loop-num" aria-hidden="true">{idx + 1}</span>
              <span className="brand-loop-title">{item.step}</span>
              <span className="brand-loop-text">{item.text}</span>
            </div>
          ))}
        </div>

        <div className="brand-grid">
          {PILLARS.map((pillar) => (
            <article key={pillar.title} className="glass-panel brand-card">
              <h3 className="brand-card-title">{pillar.title}</h3>
              <p className="brand-card-text">{pillar.text}</p>
            </article>
          ))}
        </div>

        <h3 className="brand-subheading">What we stand for</h3>
        <div className="brand-values-grid">
          {VALUES.map((value) => (
            <article key={value.title} className="glass-panel brand-value-card">
              <h4 className="brand-value-title">{value.title}</h4>
              <p className="brand-value-text">{value.text}</p>
            </article>
          ))}
        </div>

        <h3 className="brand-subheading">What we&rsquo;re working toward</h3>
        <div className="brand-goals-grid">
          {GOALS.map((goal) => (
            <article key={goal.title} className="brand-goal-card">
              <h4 className="brand-goal-title">{goal.title}</h4>
              <p className="brand-goal-text">{goal.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
