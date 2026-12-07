import './globals.css';
import { ThemeProvider } from '../context/ThemeContext';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.crafture.me';
const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://carrer-gps-asess.onrender.com';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Crafture Career GPS | AI Career Assessment, ATS Resume & LinkedIn Optimization',
  description:
    'Crafture is a career intelligence platform. Its AI career assessment diagnoses your job search bottleneck against 90+ real US job descriptions \u2014 with ATS resume optimization, LinkedIn recruiter SEO, and a 30/60/90 day career roadmap. Free 2-minute check.',
  keywords: [
    'career intelligence platform',
    'AI career assessment',
    'ATS resume optimization',
    'LinkedIn recruiter SEO',
    'job search bottleneck diagnosis',
    '30/60/90 day career roadmap',
    'STAR method resume',
    'why am I not getting interview calls',
    'ATS resume checker against real job descriptions',
    'how to pass ATS and recruiter screening',
    'LinkedIn profile optimization for US recruiters',
    'how to fix job search rejection funnel',
    'Crafture Career GPS',
  ],
  authors: [{ name: 'Crafture Inc.' }],
  creator: 'Crafture Inc.',
  publisher: 'Crafture Inc.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'Crafture Career GPS',
    title: 'Crafture Career GPS | AI Career Assessment, ATS Resume & LinkedIn Optimization',
    description:
      'A career intelligence platform built by US recruiters (8+ years, 3,000+ placements). Diagnose your job search bottleneck against 90+ real US job descriptions and get a 30/60/90 day career roadmap \u2014 free in 2 minutes.',
    images: [
      {
        url: '/assets/images/crafture-logo.png',
        width: 1200,
        height: 630,
        alt: 'Crafture Career GPS \u2014 AI career assessment for US job seekers',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Crafture Career GPS | AI Career Assessment, ATS Resume & LinkedIn Optimization',
    description:
      'Diagnose your job search bottleneck against 90+ real US job descriptions \u2014 ATS resume optimization, LinkedIn recruiter SEO, and a 30/60/90 day career roadmap. Free 2-minute check.',
    images: ['/assets/images/crafture-logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: '/assets/images/logo.jpeg',
    shortcut: '/assets/images/logo.jpeg',
    apple: '/assets/images/logo.jpeg',
  },
};

export const viewport = {
  themeColor: '#15803D',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

const softwareAppSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Crafture Career GPS',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  url: siteUrl,
  description:
    'Built by US recruiters with 8+ years of staffing experience and 3,000+ placements. Crafture Career GPS is an ATS resume checker against 90+ real US job descriptions with LinkedIn profile optimization and a 7-Day + 30/60/90 action plan.',
  offers: [
    {
      '@type': 'Offer',
      name: 'Free Career Check',
      price: '0',
      priceCurrency: 'USD',
      description: 'Full Career Health Report, ATS check against 90+ US JDs, and 7-Day & 30/60/90 Action Plan.',
    },
    {
      '@type': 'Offer',
      name: 'Career GPS AI Plan',
      price: '150',
      priceCurrency: 'USD',
      description: 'Automated job matching, resume tailoring, and recruiter outreach.',
    },
    {
      '@type': 'Offer',
      name: 'Elite AI + Human Coach Plan',
      price: '300',
      priceCurrency: 'USD',
      description: 'Full AI tools plus a dedicated US career coach and weekly 1-on-1 prep.',
    },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '850',
    bestRating: '5',
    worstRating: '1',
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Why am I not getting interview calls even when I match the job?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'In most cases, your resume never reaches a human. Hiring software filters it out first \u2014 usually because it is missing the exact skills and phrases from the job post, or because your results are buried. Career GPS compares your resume against 90+ real US job descriptions and shows you the exact blockers in about 2 minutes.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does the AI career assessment actually work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'You upload your resume and LinkedIn, and tell us how your recent applications went. The assessment measures your profile against 90+ live US job posts in your field, then maps where your search is stalling \u2014 applications, phone screens, technical rounds, or finals \u2014 and what to fix first.',
      },
    },
    {
      '@type': 'Question',
      name: 'What does ATS resume optimization actually change on my resume?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Three things: the right keywords from real job posts, added in context instead of stuffed into a list; STAR method resume bullets that show outcomes, not just duties; and clean formatting that hiring software can read without mangling it.',
      },
    },
    {
      '@type': 'Question',
      name: 'Will this help my LinkedIn show up when recruiters search?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. You get a title matched to your experience level and the actual search phrases hiring managers type when looking for someone in your domain, so your profile appears in the searches that matter.',
      },
    },
    {
      '@type': 'Question',
      name: 'What if I get interviews but keep failing at one stage?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'That is exactly what the job search bottleneck diagnosis is for. If you clear phone screens but stall at technical rounds, the fix is interview prep, not more applications. Career GPS finds your weakest stage and builds your plan around it.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you support OPT and H-1B job seekers?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. The platform is built for OPT, H-1B, and US citizen job seekers. The audit covers work-authorization-friendly targeting, and the 1:1 calls can walk through visa-specific questions with a coach who has placed candidates across all three paths.',
      },
    },
    {
      '@type': 'Question',
      name: 'What do I get in the free report, and what costs extra?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The free Career Check includes your match score, missing skills, STAR bullet fixes, and your 7-day plus 30/60/90 day career roadmap \u2014 no credit card needed. Paid plans add ongoing job matching, automated resume tailoring, recruiter outreach, and weekly 1:1 coaching.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is Crafture a consultancy or a placement agency?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Neither. Crafture is a career intelligence platform: software plus real coaches that diagnose your search and give you a plan you execute yourself. We take no cut of your salary and charge no big upfront fees.',
      },
    },
    {
      '@type': 'Question',
      name: 'How is this different from ChatGPT or a generic resume tool?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Generic tools grade your resume against fixed rules. Crafture measures it against live market data \u2014 90+ real US job descriptions \u2014 and the whole thing is shaped by US recruiters with 8+ years of staffing experience and 3,000+ placements across Software Engineering, Data & AI, Product, Cloud/DevOps, and Business Analysts.',
      },
    },
  ],
};

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Crafture Career GPS',
  url: siteUrl,
  logo: `${siteUrl}/assets/images/crafture-logo.png`,
  sameAs: [appUrl],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Poppins:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <link
          rel="preload"
          as="video"
          href="/assets/crafture-mascot-transparent.webm"
          type="video/webm"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('careergps-theme')||(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
