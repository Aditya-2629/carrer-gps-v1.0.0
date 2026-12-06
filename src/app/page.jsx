import HomeClientShell from '../components/HomeClientShell';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import WhyCraftureStrip from '../components/WhyCraftureStrip';
import ProcessTimeline from '../components/ProcessTimeline';
import BentoFeatures from '../components/BentoFeatures';
import ProblemSection from '../components/ProblemSection';
import CraftureNetworkSection from '../components/CraftureNetworkSection';
import ComparisonSlider from '../components/ComparisonSlider';
import PricingSection from '../components/PricingSection';
import CommunitySection from '../components/CommunitySection';
import CompanyMarquee from '../components/CompanyMarquee';
import FaqSection from '../components/FaqSection';
import FinalCta from '../components/FinalCta';
import Footer from '../components/Footer';
import MascotGuide from '../components/MascotGuide';

import { appUrl } from '../components/navigation';
import { siteUrl } from '../content/site';
import { faqs } from '../content/faqs';

const title = 'Free Resume & LinkedIn Check | Crafture Career GPS';
const description =
  'Compare your resume and LinkedIn profile with US job descriptions. Find missing skills, improve weak resume bullets, and get a personal 7-day action plan.';
const shareImage = {
  url: '/assets/images/career-check-preview.jpg',
  width: 1200,
  height: 630,
  alt: 'Crafture Career GPS resume and LinkedIn check with a raised relief career map',
};

export const metadata = {
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Crafture Career GPS',
    url: siteUrl,
    title,
    description,
    images: [shareImage],
  },
  twitter: { card: 'summary_large_image', title, description, images: [shareImage] },
};

const softwareAppSchema = {
  '@id': siteUrl + '#app',
  publisher: { '@id': siteUrl + '#organization' },
  '@type': 'SoftwareApplication',
  name: 'Crafture Career GPS',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  url: appUrl,
  description:
    'Built by US recruiters with 8+ years of staffing experience and 3,000+ placements. Crafture Career GPS is an ATS resume checker against 90+ real US job descriptions with LinkedIn profile optimization and a 7-Day + 30/60/90 action plan.',
  offers: [
    {
      '@type': 'Offer',
      name: 'Free Career Check',
      price: '0',
      priceCurrency: 'USD',
      description:
        'Full Career Health Report, ATS check against 90+ US JDs, and 7-Day & 30/60/90 Action Plan.',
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
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': siteUrl + '#organization',
      name: 'Crafture Inc.',
      url: siteUrl,
      logo: siteUrl + '/assets/images/crafture-logo.png',
    },
    softwareAppSchema,
    {
      '@type': 'FAQPage',
      '@id': siteUrl + '#faq',
      mainEntity: faqs.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <HomeClientShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\u003c'),
        }}
      />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <WhyCraftureStrip />
        <ProcessTimeline />
        <BentoFeatures />
        <ProblemSection />
        <CraftureNetworkSection />
        <ComparisonSlider />
        <PricingSection />
        <CommunitySection />
        <CompanyMarquee />
        <FaqSection />
        <FinalCta />
      </main>
      <MascotGuide />
      <Footer />
    </HomeClientShell>
  );
}
