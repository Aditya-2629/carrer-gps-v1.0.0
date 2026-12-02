import IntroSplash from '../components/IntroSplash';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import CompanyMarquee from '../components/CompanyMarquee';
import ProblemSection from '../components/ProblemSection';
import BentoFeatures from '../components/BentoFeatures';
import WhyCraftureStrip from '../components/WhyCraftureStrip';
import ComparisonSlider from '../components/ComparisonSlider';
import ProcessTimeline from '../components/ProcessTimeline';
import PricingSection from '../components/PricingSection';
import CommunitySection from '../components/CommunitySection';
import FaqSection from '../components/FaqSection';
import FinalCta from '../components/FinalCta';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <div className="app-container">
      <IntroSplash />
      {/* Ambient Light Orbs Background */}
      <div className="ambient-bg" aria-hidden="true">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
        <div className="ambient-grid"></div>
      </div>

      <Navbar />

      <main role="main">
        <Hero />
        <CompanyMarquee />
        <ProblemSection />
        <BentoFeatures />
        <WhyCraftureStrip />
        <ComparisonSlider />
        <ProcessTimeline />
        <PricingSection />
        <CommunitySection />
        <FaqSection />
        <FinalCta />
      </main>

      <Footer />
    </div>
  );
}
