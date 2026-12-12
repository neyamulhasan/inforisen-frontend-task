import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import bgGlobeStripes from '../assets/images/bg-globe-stripes.webp';
import heroImage from '../assets/illustrations/hero-image.webp';
import Button from '../components/Button';

export default function Hero({ onOpenModal, warmGlow }) {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-black pt-[76px] pb-14 lg:min-h-[880px] lg:pt-[88px] lg:pb-24"
    >
      {/* Background dotted globe + vertical stripes + orange horizon */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src={bgGlobeStripes}
          alt=""
          className={`h-full w-full object-cover object-top transition-all duration-500 ${
            warmGlow ? 'brightness-110 saturate-110' : 'opacity-95'
          }`}
        />
        {warmGlow && (
          <div className="absolute -top-24 left-1/2 h-[560px] w-[1000px] -translate-x-1/2 rounded-full bg-[#ff7a2a]/20 blur-[120px]" />
        )}
      </div>

      <div className="container-main relative z-10 pt-8 sm:pt-12 lg:pt-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 lg:pt-24 xl:pt-28"
          >
            <span className="inline-block rounded-md border border-[#ff7a2a]/40 bg-[#231f20]/90 px-4 py-1.5 font-mono text-[11.5px] font-medium tracking-wider text-[#ff8d44]">
              World&apos;s #1 SMM PANEL
            </span>

            <h1 className="mt-5 font-hero text-[36px] font-extrabold italic leading-[1.12] tracking-tight text-white sm:text-[46px] lg:text-[48px] xl:text-[56px]">
              World&apos;s Best and <br />
              <span className="text-[#ff7a2a]">Cheapest SMM Panel</span> <br />
              Services Provider
            </h1>

            <div className="mt-5 max-w-[520px] space-y-3 text-[14px] leading-[1.65] text-white/80 sm:text-[15px]">
              <p>
                4,562+ services across 12 platforms. 2.4M+ orders delivered. Starting at $0.01/1K. Orders
                begin in 1 minute.
              </p>
              <p className="text-white/85">
                Special Offer: Deposit $100 and get a 5% Bonus instantly.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button
                icon={Lock}
                onClick={() => onOpenModal({ type: 'signin' })}
                className="min-w-[200px] sm:min-w-[240px] h-[52px]"
              >
                Sign In
              </Button>
              <Button
                variant="secondary"
                onClick={() => onOpenModal({ type: 'signup' })}
                className="h-[52px] px-7"
              >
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
            <div className="relative w-full max-w-[520px] lg:max-w-[600px] xl:max-w-[660px]">
              <img
                src={heroImage}
                alt="Inforisen growth expert with live social analytics and platform suite"
                className="relative z-10 w-full h-auto select-none drop-shadow-[0_24px_48px_rgba(0,0,0,0.6)]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
