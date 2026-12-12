import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import bgHeroGrid from '../assets/images/bg-hero-grid.svg';
import paymentBitcoinRings from '../assets/illustrations/payment-bitcoin-rings.webp';
import Button from '../components/Button';
import SectionHeader from '../components/SectionHeader';

export default function Story({ onOpenModal }) {
  return (
    <section id="story" className="relative overflow-hidden bg-black py-20 lg:py-24">
      {/* Subtle dark grid + diagonal warm light sheen */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={bgHeroGrid}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover opacity-95"
        />
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black to-transparent" />
      </div>

      <div className="container-main relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <SectionHeader
              align="left"
              badge="SMM Panel Services Provider"
              titleClassName="!text-[24px] sm:!text-[28px] xl:!text-[31px]"
              title={
                <>
                  The Story Behind <span className="text-[#ff7a2a]">Inforisen</span>
                </>
              }
            />

            <div className="mt-5 max-w-[500px] space-y-4 text-[13.5px] leading-[1.7] text-white/75 sm:text-[14px]">
              <p>
                Inforisen started in 2020 after our founder experienced overpriced panels, frequent scams,
                slow delivery, and poor refunds firsthand. So we built what the market was missing.
              </p>
              <p>
                Today, a team of 10 runs the platform 24/7, delivering 2.4M+ orders across 20+ countries,
                including the USA, UK, India, Thailand, Philippines, and Nigeria. We never ask for your
                password or bank details. Our Trade License is publicly listed, and every transaction runs
                through verified payment gateways.
              </p>
              <p className="text-white/85">
                We exist because resellers, creators, and businesses deserve a panel they can actually trust.
              </p>
            </div>

            <div className="mt-8">
              <Button icon={Lock} onClick={() => onOpenModal({ type: 'signup' })} className="min-w-[190px]">
                Sign Up for Free
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
            className="flex justify-center lg:col-span-6 lg:justify-end"
          >
            <img
              src={paymentBitcoinRings}
              alt="Concentric crypto and payment security illustration"
              className="w-full max-w-[520px] h-auto select-none drop-shadow-[0_18px_50px_rgba(255,122,42,0.18)]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
