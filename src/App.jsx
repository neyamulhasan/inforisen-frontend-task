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
        </main>
        <ActionModal modal={modal} onClose={() => setModal(null)} />
      </div>
    </MotionConfig>
  );
}
