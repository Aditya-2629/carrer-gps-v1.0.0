import './globals.css';
import { ThemeProvider } from '../context/ThemeContext';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.crafture.me';
const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://carrer-gps-asess.onrender.com';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Why Aren't You Getting Interview Calls? | Crafture Career GPS",
  description:
    'Wondering why am I not getting interview calls? Use Crafture’s ATS resume checker against 90+ real US job descriptions. Built by US recruiters with 8+ years and 3,000+ placements.',
  keywords: [
    'why am I not getting interview calls',
    'ATS resume checker against real job descriptions',
    'how to pass ATS and recruiter screening',
    'LinkedIn profile optimization for US recruiters',
    'how to fix job search rejection funnel',
    'STAR method resume bullets',
    'Crafture Career GPS',
  ],
  authors: [{ name: 'Crafture Inc.' }],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'Crafture Career GPS',
    title: "Why Aren't You Getting Interview Calls? | Crafture Career GPS",
    description:
      'Built by US recruiters (8+ years, 3,000+ placements). Compare your resume & LinkedIn against 90+ real US job descriptions and fix your job search rejection funnel.',
    images: [
      {
        url: '/assets/images/crafture-logo.png',
        width: 1200,
        height: 630,
        alt: 'Crafture Career GPS',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Why Aren't You Getting Interview Calls? | Crafture Career GPS",
    description:
      'ATS resume checker against 90+ real US job descriptions + LinkedIn profile optimization for US recruiters.',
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
        text: 'Most US companies use hiring software (ATS) that filters out resumes missing exact job words or clear results. Crafture compares your resume against 90+ real US job descriptions so you see what is blocking callbacks in 2 minutes.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does your ATS resume checker against real job descriptions work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Instead of grading your resume with generic rules, we scan 90+ live US job posts in your field. We show you missing skills, skills hidden only in a skills list, and formatting errors so you know how to pass ATS and recruiter screening.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does Crafture help with LinkedIn profile optimization for US recruiters?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We give you YOE-matched Open-to-Work titles and 3 real Hiring Manager search queries so your LinkedIn profile shows up when US recruiters search for candidates in your domain.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do I fix my job search rejection funnel if I am stuck at a specific stage?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Career GPS checks your 90-day funnel across applications, phone screens, technical rounds, and finals. It pinpoints your bottleneck stage and builds a step-by-step 7-day + 30/60/90 action plan.',
      },
    },
    {
      '@type': 'Question',
      name: 'Why is Crafture better than ChatGPT or generic resume tools?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Crafture is built by real US recruiters with 8+ years of staffing experience and 3,000+ placements across Software Engineering, Data & AI, Product, Cloud/DevOps, and Business Analysts (including OPT, H-1B, and US Citizen job seekers).',
      },
    },
    {
      '@type': 'Question',
      name: 'Is Career GPS free to try?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Your first Career Check is 100% free with no credit card needed. You get your match score, missing skills, STAR Method bullet fixes, and your 7-Day & 30/60/90 Action Plan.',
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
