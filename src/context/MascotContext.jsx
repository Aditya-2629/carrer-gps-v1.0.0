'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export const SECTION_GUIDANCE = {
  hero: {
    label: 'Career GPS Guide',
    text: 'Click any waypoint on the 3D map, or run your free 2-minute check to see what is blocking callbacks.',
    pose: 'compass',
  },
  whycrafture: {
    label: 'Recruiter Benchmarks',
    text: 'Built from 90+ US job descriptions and 3,000+ real recruiter placements.',
    pose: 'growth',
  },
  howitworks: {
    label: 'Three-Step Route',
    text: 'Upload your resume and LinkedIn together so the check catches missing skills and weak bullets.',
    pose: 'compass',
  },
  features: {
    label: 'Interactive Toolkit',
    text: 'Select any check on the left to inspect a sample report for your target role.',
    pose: 'compass',
  },
  problem: {
    label: 'Pipeline Diagnosis',
    text: 'Select a bottleneck stage to inspect where callbacks stall and how to fix it.',
    pose: 'compass',
  },
  'crafture-network': {
    label: 'LinkedIn Outreach',
    text: 'Crafture Network drafts tailored hiring-manager intros and referral asks inside your browser.',
    pose: 'network',
  },
  beforeafter: {
    label: 'Weekly Workflow',
    text: 'Compare searching alone against a structured week with Career GPS.',
    pose: 'growth',
  },
  pricing: {
    label: 'Support Plans',
    text: 'Your first Career Check is free with no card needed. Toggle Quarterly to see the 10% savings.',
    pose: 'growth',
  },
  community: {
    label: 'Member Outcomes',
    text: 'Verified Google reviews from job seekers who paired weekly Q&As with targeted fixes.',
    pose: 'growth',
  },
  faq: {
    label: 'Common Questions',
    text: 'Expand any question to see how our ATS benchmark and action plan work.',
    pose: 'compass',
  },
  finalcta: {
    label: 'Next Move',
    text: 'Run your free 2-minute check to get your match score and 7-day plan.',
    pose: 'growth',
  },
};

const MascotContext = createContext(null);

export function MascotProvider({ children }) {
  const [activeSection, setActiveSection] = useState('hero');
  const [overrideTip, setOverrideTip] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const [introRevealed, setIntroRevealed] = useState(false);
  const [introReplaySignal, setIntroReplaySignal] = useState(0);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('main section[id]'));
    if (!sections.length) return;

    let previousSection = null;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const nextId = entry.target.id;
            if (previousSection === nextId) continue;
            previousSection = nextId;
            setActiveSection(nextId);
            setOverrideTip((tip) => tip?.section === nextId ? tip : null);
          }
        }
      },
      { rootMargin: '-22% 0px -52% 0px', threshold: 0.01 },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const explain = useCallback((tip) => {
    setOverrideTip(tip);
  }, []);

  const clearExplain = useCallback(() => {
    setOverrideTip(null);
  }, []);

  const markIntroRevealed = useCallback(() => {
    setIntroRevealed(true);
  }, []);

  const replayIntro = useCallback(() => {
    setIntroRevealed(false);
    setIntroReplaySignal((n) => n + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const currentTip = overrideTip || SECTION_GUIDANCE[activeSection] || SECTION_GUIDANCE.hero;

  const value = useMemo(
    () => ({
      activeSection,
      currentTip,
      expanded,
      setExpanded,
      explain,
      clearExplain,
      isCustomTip: Boolean(overrideTip),
      introRevealed,
      introReplaySignal,
      markIntroRevealed,
      replayIntro,
    }),
    [
      activeSection,
      currentTip,
      expanded,
      explain,
      clearExplain,
      overrideTip,
      introRevealed,
      introReplaySignal,
      markIntroRevealed,
      replayIntro,
    ],
  );

  return <MascotContext.Provider value={value}>{children}</MascotContext.Provider>;
}

export function useMascot() {
  return useContext(MascotContext);
}
