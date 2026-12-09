import dynamic from 'next/dynamic';
import IntroShell from './homepage-preview/IntroShell';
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

const ComparisonSlider = dynamic(() => import('../components/ComparisonSlider'));
const PricingSection = dynamic(() => import('../components/PricingSection'));
const CommunitySection = dynamic(() => import('../components/CommunitySection'));
const FaqSection = dynamic(() => import('../components/FaqSection'));

export default function HomePage() {
  return (
    <IntroShell showSkip={false}>
      <div className="app-container">
        {/* Ambient Light Orbs Background */}
        <div className="ambient-bg" aria-hidden="true">
          <div className="orb orb-1"></div>
          <div className="orb orb-2"></div>
          <div className="orb orb-3"></div>
          <div className="ambient-grid"></div>
        </div>

        <Navbar />

        <main id="homepage-main" role="main" tabIndex={-1}>
          <Hero />
          <CompanyMarquee />
          <ProblemSection />
          <BentoFeatures />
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
      </div>
    </IntroShell>
  );
}
