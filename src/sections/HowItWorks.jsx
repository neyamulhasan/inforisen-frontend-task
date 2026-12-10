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
      {/* Subtle bronze globe network vector backdrop */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-22"
        aria-hidden="true"
      >
        <img
          src={globeNetworkSvg}
          alt=""
          className="mt-20 w-full max-w-[920px] select-none object-contain hue-rotate-[-12deg] saturate-150 brightness-75"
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

        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-8 pl-3 sm:pl-4 md:grid-cols-2">
          {STEPS.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              whileHover={{ y: -3, borderColor: 'rgba(255, 122, 42, 0.6)' }}
              className="diamond-pattern relative rounded-[18px] border border-[#d8945c]/30 bg-[#141212]/90 p-7 pl-9 transition-colors duration-200 sm:p-8 sm:pl-11"
            >
              {/* Hanging Roman numeral badge */}
              <div className="btn-primary-gradient absolute -left-4 top-8 flex h-9 w-9 items-center justify-center rounded-[8px] font-mono text-[14px] font-bold text-white shadow-[0_0_16px_rgba(255,122,42,0.5)]">
                {step.numeral}
              </div>

              <h3 className="text-[20px] font-semibold text-white">{step.title}</h3>
              <p className="mt-2.5 max-w-[440px] text-[14px] leading-[1.65] text-white/70">
                {step.description}
              </p>

              <div className="mt-6">
                {step.href ? (
                  <Button variant={step.variant} href={step.href}>
                    {step.ctaLabel}
                  </Button>
                ) : (
                  <Button
                    variant={step.variant}
                    icon={step.icon}
                    iconPosition={step.iconPosition}
                    onClick={() => onOpenModal({ type: step.action })}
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
