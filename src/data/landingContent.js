// Crafture landing page content — single source of truth for brand, SEO and
// humanized copy. Plain JS data only: no JSX, no imports.
// Tone: plain, honest, scannable. No invented numbers, no fake testimonials.
// Claims used here already appear in the repo (layout metadata / Hero):
// 8+ years of US recruiting experience, 3,000+ placements, 90+ real US job
// descriptions, 4.9 average rating from 850 reviews.

export const brandColors = {
  white: '#FFFFFF',
  offWhite: '#F5F7F5',
  craftureGreen: '#15803D',
  deepForest: '#17251F',
  charcoal: '#252B28',
  border: '#E5EAE6',
};

// ---------------------------------------------------------------------------
// 1. Brand Identity
// ---------------------------------------------------------------------------

export const brandIdentity = {
  tagline: 'Your Career GPS — know exactly what is blocking your next job.',
  whatIsCrafture:
    'Crafture is a career intelligence platform that reads your resume and LinkedIn the way a real US recruiter would — then shows you what to fix first.',
  whyCrafture:
    'Most job seekers are not unqualified; they are invisible. Crafture finds the exact gap — a missing keyword, a weak bullet, a hidden profile — and turns it into a clear, doable fix.',
  mission:
    'To give every job seeker the same honest, data-backed feedback that hiring teams already use behind closed doors.',
  vision:
    'A job search where nobody guesses. Every candidate knows where they stand, what to improve, and what to do next.',
  values: [
    {
      title: 'Honesty over hype',
      text: 'We tell you what is actually wrong, even when the answer is uncomfortable.',
    },
    {
      title: 'Real market data',
      text: 'Every check runs against live US job descriptions, not generic resume rules.',
    },
    {
      title: 'Your words, only better',
      text: 'We sharpen your real experience. We never invent results or achievements for you.',
    },
    {
      title: 'Action over advice',
      text: 'Every insight comes with a next step you can finish today.',
    },
  ],
  goals: [
    {
      title: 'Make every application count',
      text: 'Help job seekers apply to fewer, better-matched roles instead of hundreds of random ones.',
    },
    {
      title: 'Close the feedback gap',
      text: 'Give candidates the clear reasons for rejection that hiring teams rarely share.',
    },
    {
      title: 'Keep the search moving',
      text: 'Pair smart tools with real coaches so progress never depends on guesswork alone.',
    },
  ],
  howItCombines:
    'Crafture combines AI, recruitment intelligence, and personalized guidance: AI scans your profile against the live job market, recruiter know-how explains what hiring teams actually look for, and a coach-backed plan keeps you moving week by week.',
};

// ---------------------------------------------------------------------------
// 2. Pain Points — 14, grouped into 4 categories
// ---------------------------------------------------------------------------

export const painPoints = [
  {
    id: 'callbacks',
    category: 'Low Callbacks & Irrelevant Apps',
    heading: 'You apply everywhere and hear nothing back.',
    items: [
      {
        title: 'Hundreds of applications, zero replies',
        text: 'You send application after application and the inbox stays silent — no calls, no emails, no explanation.',
      },
      {
        title: 'Applying to the wrong roles',
        text: 'Without a clear match check, it is easy to spend weeks chasing jobs that were never a good fit.',
      },
      {
        title: 'Months pass with no measurable progress',
        text: 'The search drags on, but nothing tells you whether you are getting closer or just repeating the same mistakes.',
      },
      {
        title: 'No plan, no tracking, no strategy',
        text: 'When every day is just "apply to more jobs," there is no way to see what is working and what needs to change.',
      },
    ],
  },
  {
    id: 'resume-ats',
    category: 'Resume & ATS Gaps',
    heading: 'Your resume is not getting past the first filter.',
    items: [
      {
        title: 'Your resume does not match the job description',
        text: 'Hiring software compares your resume to the job post word by word — and a weak match means an early rejection.',
      },
      {
        title: 'Missing keywords and poor ATS compatibility',
        text: 'The skills are there, but the exact words recruiters search for are not — so the system moves on.',
      },
      {
        title: 'Skills the market wants are missing or hidden',
        text: 'A skill buried in a list, or left off entirely, reads the same as not having it at all.',
      },
      {
        title: 'Your experience does not show its value',
        text: 'Vague bullets list duties instead of results, so a recruiter cannot see the difference you actually made.',
      },
    ],
  },
  {
    id: 'linkedin',
    category: 'LinkedIn & Networking',
    heading: 'Recruiters cannot find you — or do not reach out.',
    items: [
      {
        title: 'Your profile does not attract recruiters',
        text: 'A generic headline and an unfinished profile get skipped in seconds, no matter how strong your background is.',
      },
      {
        title: 'Networking and referrals feel out of reach',
        text: 'You know referrals open doors, but reaching out to strangers — and knowing what to say — feels impossible.',
      },
      {
        title: 'You blend in with every other candidate',
        text: 'When your profile sounds like everyone else, there is no reason for a recruiter to pick you over the next name.',
      },
    ],
  },
  {
    id: 'interviews',
    category: 'Interview & Stage Failures',
    heading: 'You get close, then it falls apart.',
    items: [
      {
        title: 'Rejected without knowing why',
        text: 'A polite "we went another way" tells you nothing about what to fix before the next interview.',
      },
      {
        title: 'You do not know which stage is failing',
        text: 'Is it the resume, the screening call, or the technical round? Guessing wrong wastes weeks of effort.',
      },
      {
        title: 'You pass screens but fail technical rounds',
        text: 'Getting past the first call proves you are close — but something in the deeper rounds keeps stopping you.',
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// 3. 100+ Parameter Intelligence + 90+ JD Cross-Check
// ---------------------------------------------------------------------------

export const intelligence = {
  intro:
    'Your Career GPS report checks your resume and LinkedIn against 90+ real US job descriptions in your field — across 100+ parameters — so every fix is tied to what employers are actually asking for right now.',
  resumeAssessment: {
    title: 'Resume Assessment',
    subtitle: '10 areas, checked against real job posts — not generic templates.',
    areas: [
      {
        title: 'ATS compatibility',
        text: 'Checks whether hiring software can read and parse your resume cleanly, without losing key details.',
      },
      {
        title: 'Keyword optimization',
        text: 'Finds the exact words and phrases from real job posts that your resume is missing.',
      },
      {
        title: 'Job description alignment',
        text: 'Measures how closely your resume matches the roles you actually want.',
      },
      {
        title: 'Skills & tech match',
        text: 'Compares your tools and technologies against what employers list most often.',
      },
      {
        title: 'Experience relevance',
        text: 'Checks whether your most recent roles clearly support the job you are targeting.',
      },
      {
        title: 'Achievement & impact',
        text: 'Flags bullets that list duties instead of results, and rewrites them with the STAR method resume format.',
      },
      {
        title: 'Formatting & readability',
        text: 'Spots layout issues that slow down a recruiter scanning your resume in seconds.',
      },
      {
        title: 'Summary strength',
        text: 'Makes sure your opening lines say who you are and what you bring — in plain words.',
      },
      {
        title: 'Missing skill gaps',
        text: 'Names the market skills you still need, so you can learn exactly what matters.',
      },
      {
        title: 'Role positioning',
        text: 'Checks that your resume aims at one clear role, not five different ones at once.',
      },
    ],
  },
  linkedinAssessment: {
    title: 'LinkedIn Assessment',
    subtitle: '9 areas that decide whether recruiters find you — and message you.',
    areas: [
      {
        title: 'Headline',
        text: 'Rewrites your headline so it says your role, your strength, and your value in one line.',
      },
      {
        title: 'About section',
        text: 'Turns a blank or generic About into a short story a recruiter actually reads.',
      },
      {
        title: 'Experience & skills alignment',
        text: 'Checks that your LinkedIn and resume tell the same story, with the same skills.',
      },
      {
        title: 'Keyword visibility',
        text: 'Adds the terms recruiters type into search so your profile shows up in their results.',
      },
      {
        title: 'Recruiter search optimization',
        text: 'Tunes your profile for LinkedIn recruiter SEO — the way hiring teams search, not the way candidates write.',
      },
      {
        title: 'Profile completeness',
        text: 'Fills the gaps — missing sections, empty fields, and details that make a profile look unfinished.',
      },
      {
        title: 'Positioning',
        text: 'Makes it clear what level you are at and what roles you are right for.',
      },
      {
        title: 'Industry relevance',
        text: 'Checks that your profile speaks the language of your target industry.',
      },
      {
        title: 'Discoverability',
        text: 'Improves your Open-to-Work setup and settings so the right recruiters can actually find you.',
      },
    ],
  },
};

// ---------------------------------------------------------------------------
// 4. Career GPS 5-Step Journey
// ---------------------------------------------------------------------------

export const careerGpsJourney = {
  title: 'Your Career GPS journey',
  subtitle:
    'Five steps, one clear direction. No guesswork, no generic advice — just your next move.',
  steps: [
    {
      step: 1,
      title: 'Assess',
      text: 'Upload your resume and LinkedIn. In about 2 minutes you get a clear health score against 90+ real US job descriptions.',
    },
    {
      step: 2,
      title: 'Diagnose',
      text: 'A full job search bottleneck diagnosis pinpoints your weakest stage — applications, screens, or interviews.',
    },
    {
      step: 3,
      title: 'Optimise',
      text: 'Fix what matters most first: ATS resume optimization, LinkedIn recruiter SEO, and STAR method resume bullets.',
    },
    {
      step: 4,
      title: 'Execute',
      text: 'Follow a 30/60/90 day career roadmap with small, dated actions — apply smarter, reach out, and interview ready.',
    },
    {
      step: 5,
      title: 'Improve',
      text: 'Re-check your score as you go, see what moved, and keep sharpening until the callbacks come.',
    },
  ],
};

// ---------------------------------------------------------------------------
// 5. FAQs & CTAs
// ---------------------------------------------------------------------------

export const faqs = [
  {
    q: 'What is Crafture Career GPS, exactly?',
    a: 'It is an AI career assessment that compares your resume and LinkedIn against 90+ real US job descriptions. You get a clear score, the exact gaps holding you back, and a step-by-step plan to fix them.',
  },
  {
    q: 'Is the first check really free?',
    a: 'Yes — your first Career Check is free and takes about 2 minutes. No credit card needed. You get your match score, missing skills, STAR bullet fixes, and your 7-day and 30/60/90 action plan.',
  },
  {
    q: 'How is this different from ChatGPT or a generic resume tool?',
    a: 'Generic tools grade your resume against fixed rules. Crafture checks it against live job posts in your field, built on 8+ years of US recruiting experience and 3,000+ placements.',
  },
  {
    q: 'I already apply to a lot of jobs. Will this actually help?',
    a: 'That is exactly the point. If hundreds of applications are not working, more of the same will not fix it. The report finds your bottleneck — resume, LinkedIn, or interview stage — so you stop repeating what is not working.',
  },
  {
    q: 'Do you write my resume for me?',
    a: 'No — and that matters. We rewrite your bullets with the STAR method using your real experience, and we flag anything that sounds made up. Your resume stays honest, just much sharper.',
  },
  {
    q: 'I am on OPT or H-1B. Is Crafture built for me?',
    a: 'Yes. The checks cover Software Engineering, Data & AI, Product, Cloud/DevOps, and Business Analyst roles, and the guidance works for OPT, H-1B, and US Citizen job seekers alike.',
  },
  {
    q: 'What happens after I get my report?',
    a: 'You get a 7-day quick-fix plan plus a 30/60/90 day career roadmap. If you want a human in your corner, you can book a free 1:1 strategy call or upgrade to a plan with a dedicated coach.',
  },
  {
    q: 'How fast will I see results?',
    a: 'Most people finish the first fixes in a few days. How fast callbacks come depends on your market and role — but every fix is aimed at the exact thing blocking you, not a random tip.',
  },
];

export const ctas = {
  primary: {
    label: 'Start My Free Career GPS Report',
    supportingLine:
      'Free · No credit card · Takes 2 minutes — see what is blocking your interviews today.',
    url: 'https://carrer-gps-asess.onrender.com',
  },
  secondary: {
    label: 'Book a Free 1:1 Strategy Call',
    supportingLine:
      'Talk through your report with a real coach and leave with a clear next step.',
    url: 'https://carrer-gps-asess.onrender.com',
  },
};
