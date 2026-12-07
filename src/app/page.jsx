import dynamic from 'next/dynamic';
import HomeClientShell from '../components/HomeClientShell';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import CompanyMarquee from '../components/CompanyMarquee';
import ProblemSection from '../components/ProblemSection';
import BentoFeatures from '../components/BentoFeatures';
import WhyCraftureStrip from '../components/WhyCraftureStrip';
import CraftureNetworkSection from '../components/CraftureNetworkSection';
import ProcessTimeline from '../components/ProcessTimeline';
import FinalCta from '../components/FinalCta';
import Footer from '../components/Footer';
import ChatWidget from '../components/ChatWidget';

const ComparisonSlider = dynamic(() => import('../components/ComparisonSlider'));
const PricingSection = dynamic(() => import('../components/PricingSection'));
const CommunitySection = dynamic(() => import('../components/CommunitySection'));
const FaqSection = dynamic(() => import('../components/FaqSection'));
const SampleReportPreview = dynamic(() => import('../components/SampleReportPreview'));
const BrandIdentitySection = dynamic(() => import('../components/BrandIdentitySection'));

/*
 * Conversion order (top to bottom):
 * 1. Hero — what Crafture is + free check CTA
 * 2. CompanyMarquee — social context
 * 3. ProblemSection — the problems: 5-stage funnel + 14 pain points
 * 4. SampleReportPreview — the deliverable, clearly badged SAMPLE / DUMMY DATA
 * 5. BentoFeatures — how the 100+ parameter / 90+ JD intelligence works
 * 6. BrandIdentitySection — why we're different (intelligence platform, not a consultancy)
 * 7. WhyCraftureStrip + CraftureNetworkSection — differentiation + network proof
 * 8. ComparisonSlider — STAR Before/After proof
 * 9. ProcessTimeline — how Career GPS works: Assess -> Diagnose -> Optimise -> Execute -> Improve
 * 10. PricingSection -> CommunitySection (real, linked Google reviews) -> FaqSection -> FinalCta
 * ChatWidget floats site-wide, mounted last so it overlays everything.
 * No IntroSplash and no ambient-bg orbs: first paint is instant (LCP).
 * landingContent.js is intentionally NOT imported here — every section above
 * already carries its own copy; importing it would only duplicate content.
 */
export default function HomePage() {
  return (
    <HomeClientShell>
      <Navbar />

      <main role="main">
        <Hero />
        <CompanyMarquee />
        <ProblemSection />
        <SampleReportPreview />
        <BentoFeatures />
        <BrandIdentitySection />
        <WhyCraftureStrip />
        <CraftureNetworkSection />
        <ComparisonSlider />
        <ProcessTimeline />
        <PricingSection />
        <CommunitySection />
        <FaqSection />
        <FinalCta />
      </main>

      <Footer />
      <ChatWidget />
    </HomeClientShell>
  );
}
