import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import ActionModal from './components/ActionModal';
import Header from './sections/Header';
import Hero from './sections/Hero';
import GlobalStats from './sections/GlobalStats';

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
        </main>
        <ActionModal modal={modal} onClose={() => setModal(null)} />
      </div>
    </MotionConfig>
  );
}
