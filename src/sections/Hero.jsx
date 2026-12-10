import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import bgGlobeStripes from '../assets/images/bg-globe-stripes.webp';
import heroImage from '../assets/illustrations/hero-image.webp';
import Button from '../components/Button';

export default function Hero({ onOpenModal, warmGlow }) {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-black pt-[72px] pb-14 lg:pb-20"
    >
      {/* Background dotted globe + striped horizon + ambient orange glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className={`absolute -top-24 left-1/2 h-[640px] w-[1100px] -translate-x-1/2 rounded-full blur-[130px] transition-opacity duration-500 ${
            warmGlow ? 'bg-[#ff7a2a]/28 opacity-100' : 'bg-[#ff7a2a]/18 opacity-90'
          }`}
        />
        <img
          src={bgGlobeStripes}
          alt=""
          className="absolute left-1/2 top-6 w-full min-w-[1100px] max-w-[1920px] -translate-x-1/2 object-cover opacity-90"
        />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black via-black/75 to-transparent" />
      </div>

      <div className="container-main relative z-10 pt-10 sm:pt-14 lg:pt-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <span className="inline-block rounded-md border border-[#ff7a2a]/40 bg-[#231f20]/90 px-4 py-1.5 font-mono text-[12px] font-medium tracking-wider text-[#ff8d44]">
              World&apos;s #1 SMM PANEL
            </span>

            <h1 className="mt-5 font-hero text-[38px] font-extrabold italic leading-[1.12] tracking-tight text-white sm:text-[50px] xl:text-[58px]">
              World&apos;s Best and <br />
              <span className="text-[#ff7a2a]">Cheapest SMM Panel</span> <br />
              Services Provider
            </h1>

            <div className="mt-5 max-w-[540px] space-y-3 text-[14px] leading-[1.65] text-white/80 sm:text-[15.5px]">
              <p>
                4,562+ services across 12 platforms. 2.4M+ orders delivered. Starting at $0.01/1K. Orders
                begin in 1 minute.
              </p>
              <p className="text-white/85">
                Special Offer: Deposit $100 and get a 5% Bonus instantly.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button icon={Lock} onClick={() => onOpenModal({ type: 'signin' })}>
                Sign In
              </Button>
              <Button variant="secondary" onClick={() => onOpenModal({ type: 'signup' })}>
                Create An Account
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative flex justify-center lg:col-span-6 lg:justify-end"
          >
            <div className="relative w-full max-w-[540px]">
              <div
                className="pointer-events-none absolute -inset-4 rounded-full bg-[#ff7a2a]/12 blur-[60px]"
                aria-hidden="true"
              />
              <img
                src={heroImage}
                alt="Inforisen growth expert with live social analytics and platform suite"
                className="relative z-10 w-full h-auto select-none drop-shadow-[0_24px_48px_rgba(0,0,0,0.75)]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
