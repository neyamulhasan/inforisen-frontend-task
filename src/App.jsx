import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import ActionModal from './components/ActionModal';
import Header from './sections/Header';
import Hero from './sections/Hero';
import GlobalStats from './sections/GlobalStats';
import Services from './sections/Services';
import HowItWorks from './sections/HowItWorks';
import PaymentOrbit from './sections/PaymentOrbit';
import KeyFeatures from './sections/KeyFeatures';
import Story from './sections/Story';
import Advantages from './sections/Advantages';
import BeneficiariesAccordion from './sections/BeneficiariesAccordion';
import AffiliatePanel from './sections/AffiliatePanel';
import ReviewPlatforms from './sections/ReviewPlatforms';
import Testimonials from './sections/Testimonials';
import CountriesTimeline from './sections/CountriesTimeline';
import FAQ from './sections/FAQ';
import Blog from './sections/Blog';
import PaymentGateways from './sections/PaymentGateways';
import Footer from './sections/Footer';

export default function App() {
  const [modal, setModal] = useState(null);
  const [warmGlow, setWarmGlow] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-black text-white">
        <Header
          onOpenModal={setModal}
          warmGlow={warmGlow}
          onToggleGlow={() => setWarmGlow((prev) => !prev)}
        />
        <main>
          <Hero onOpenModal={setModal} warmGlow={warmGlow} />
          <GlobalStats onOpenModal={setModal} />
          <Services onOpenModal={setModal} />
          <HowItWorks onOpenModal={setModal} />
          <PaymentOrbit onOpenModal={setModal} />
          <KeyFeatures />
          <Story onOpenModal={setModal} />
          <Advantages onOpenModal={setModal} />
          <BeneficiariesAccordion onOpenModal={setModal} />
          <AffiliatePanel onOpenModal={setModal} />
          <ReviewPlatforms />
          <KeyFeatures id="features-overview" />
          <Testimonials />
          <CountriesTimeline />
          <FAQ onOpenModal={setModal} />
          <Blog onOpenModal={setModal} />
          <PaymentGateways />
        </main>
        <Footer onOpenModal={setModal} />
        <ActionModal modal={modal} onClose={() => setModal(null)} />
      </div>
    </MotionConfig>
  );
}
