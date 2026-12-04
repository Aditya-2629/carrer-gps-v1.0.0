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

export default function HomePage() {
  return (
    <HomeClientShell>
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
