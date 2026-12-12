import { motion } from 'framer-motion';
import { ArrowUpRight, Lock } from 'lucide-react';
import globeNetworkSvg from '../assets/illustrations/globe-network.svg';
import Button from '../components/Button';
import SectionHeader from '../components/SectionHeader';

const STEPS = [
  {
    numeral: 'I',
    title: 'Sign Up',
    description:
      'Sign up with your email in under 2 minutes. No verification delays, no setup fees.',
    ctaLabel: 'Sign Up Now',
    variant: 'primary',
    icon: Lock,
    iconPosition: 'left',
    action: 'signup',
  },
  {
    numeral: 'II',
    title: 'Add Funds',
    description:
      'Deposit from as little as $1 using 10+ payment methods. Balance updates instantly.',
    ctaLabel: 'Check Payment Methods',
    variant: 'secondary',
    href: '#payment-methods',
  },
  {
    numeral: 'III',
    title: 'Browse Our Services',
    description:
      '4,562+ services across 12 platforms — find the right service for your campaign.',
    ctaLabel: 'Check Our Service',
    variant: 'secondary',
    href: '#services',
  },
  {
    numeral: 'IV',
    title: 'Place Your Order',
    description:
      'Pick your platform, paste your link, and set your quantity. Done in under 60 seconds.',
    ctaLabel: 'Sign Up Now',
    variant: 'secondary',
    action: 'signup',
  },
  {
    numeral: 'V',
    title: 'Get Result',
    description:
      'Small orders start within 1 minute. Track live delivery status directly from your dashboard.',
    ctaLabel: 'Sign Up Now',
    variant: 'secondary',
    action: 'signup',
  },
];

export default function HowItWorks({ onOpenModal }) {
  return (
    <section id="how-it-works" className="relative overflow-hidden bg-black py-20 lg:py-24">
      {/* Subtle bronze/orange globe network vector backdrop */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.36]"
        aria-hidden="true"
      >
        <img
          src={globeNetworkSvg}
          alt=""
          loading="lazy"
          decoding="async"
          className="mt-20 w-full max-w-[1080px] select-none object-contain saturate-[0.95]"
        />
      </div>

      <div className="container-main relative z-10">
        <SectionHeader
          badge="How does SMM Panel Work?"
          title={
            <>
              Want To Start Placing Orders On Our Panel?
              <br />
              <span className="text-[#ff7a2a]">Follow These Easy Steps.</span>
            </>
          }
        />

        <div className="mx-auto mt-14 grid max-w-[1160px] grid-cols-1 gap-x-12 gap-y-8 pl-3.5 sm:pl-4 md:grid-cols-2 lg:gap-x-14">
          {STEPS.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              whileHover={{ y: -3, borderColor: 'rgba(255, 122, 42, 0.6)' }}
              className="diamond-pattern relative rounded-[14px] border border-[#d8945c]/34 py-7 pl-9 pr-7 backdrop-blur-[2px] transition-colors duration-200 sm:py-7 sm:pl-10 sm:pr-8"
            >
              {/* Hanging Roman numeral badge aligned vertically with heading */}
              <div className="absolute -left-4 top-7 flex h-8 w-8 items-center justify-center rounded-[6px] border border-white/20 bg-gradient-to-b from-[#ff8a3a] to-[#c95816] font-serif text-[14px] font-semibold text-white shadow-[0_4px_12px_rgba(0,0,0,0.45)]">
                {step.numeral}
              </div>

              <h3 className="text-[19px] font-semibold leading-[28px] text-white sm:text-[20px]">
                {step.title}
              </h3>
              <p className="mt-2.5 max-w-[440px] text-[13.5px] leading-[1.6] text-white/70">
                {step.description}
              </p>

              <div className="mt-5">
                {step.href ? (
                  <Button
                    variant={step.variant}
                    href={step.href}
                    className="!px-5 !py-2.5 !text-[13px] !rounded-[8px]"
                  >
                    {step.ctaLabel}
                  </Button>
                ) : (
                  <Button
                    variant={step.variant}
                    icon={step.icon}
                    iconPosition={step.iconPosition}
                    onClick={() => onOpenModal({ type: step.action })}
                    className="!px-5 !py-2.5 !text-[13px] !rounded-[8px]"
                  >
                    {step.ctaLabel}
                  </Button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <Button
            icon={ArrowUpRight}
            iconPosition="right"
            onClick={() => onOpenModal({ type: 'signup' })}
          >
            Get Started
          </Button>
        </div>
      </div>
    </section>
  );
}
