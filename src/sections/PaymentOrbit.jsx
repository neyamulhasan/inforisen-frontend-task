import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import amexLogo from '../assets/icons/payments/amex.png';
import bkashLogo from '../assets/icons/payments/bkash.png';
import mastercardLogo from '../assets/icons/payments/mastercard.png';
import nagadLogo from '../assets/icons/payments/nagad.png';
import nexuspayLogo from '../assets/icons/payments/nexuspay.png';
import unionpayLogo from '../assets/icons/payments/unionpay.png';
import upayLogo from '../assets/icons/payments/upay.png';
import visaLogo from '../assets/icons/payments/visa.png';
import Button from '../components/Button';
import SparkleOrnament from '../components/SparkleOrnament';

const ORBIT_BADGES = [
  { name: 'American Express', logo: amexLogo, pos: 'left-[18%] top-[5%] sm:left-[21%] sm:top-[4%]' },
  { name: 'Mastercard', logo: mastercardLogo, pos: 'right-[18%] top-[5%] sm:right-[21%] sm:top-[4%]' },
  { name: 'NexusPay', logo: nexuspayLogo, pos: 'left-1/2 top-[27%] -translate-x-1/2' },
  { name: 'bKash', logo: bkashLogo, pos: 'left-[25%] top-[52%] sm:left-[28%] sm:top-[50%]' },
  { name: 'Nagad', logo: nagadLogo, pos: 'right-[25%] top-[52%] sm:right-[28%] sm:top-[50%]' },
  { name: 'Visa', logo: visaLogo, pos: 'left-[6%] top-[69%] sm:left-[10%] sm:top-[67%]' },
  { name: 'UnionPay', logo: unionpayLogo, pos: 'left-1/2 bottom-[2%] -translate-x-1/2' },
  { name: 'Upay', logo: upayLogo, pos: 'right-[6%] top-[69%] sm:right-[10%] sm:top-[67%]' },
];

const ORBIT_DOTS = [
  'left-[27%] top-[34%]',
  'left-[13%] top-[53%]',
  'right-[21%] top-[74%]',
  'left-[49%] top-[63%]',
  'right-[17%] top-[47%]',
  'left-[25%] bottom-[8%]',
];

export default function PaymentOrbit({ onOpenModal }) {
  return (
    <section id="payment-methods" className="relative overflow-hidden bg-black py-20 lg:py-24">
      <div className="container-main relative z-10">
        <div className="mx-auto max-w-[780px] text-center">
          <div className="mb-3 flex justify-center">
            <SparkleOrnament />
          </div>
          <div className="mb-4 flex justify-center">
            <span className="inline-block rounded-md border border-[#ff7a2a]/40 bg-[#231f20]/90 px-4 py-1.5 font-mono text-[12px] font-medium tracking-wide text-[#ff8d44]">
              Payment Methods
            </span>
          </div>

          <h2 className="font-mono text-[26px] font-medium leading-[1.3] text-[#ff7a2a] sm:text-[32px] lg:text-[36px]">
            10+ Payment Methods Available
          </h2>
          <p className="mt-1 font-mono text-[22px] font-normal leading-[1.35] text-white sm:text-[28px] lg:text-[32px]">
            For International User and Local Users
          </p>

          <p className="mx-auto mt-4 max-w-[660px] text-[13.5px] leading-[1.7] text-white/75 sm:text-[14.5px]">
            Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, Upay, OK Wallet, Tap,
            Islamic Wallet, CellFin, MTB, CityTouch, Dmoney, MCash, DBL Nexus, and MeghnaPay — all
            accepted.
            <br />
            Every transaction is verified through Pay Station and EPS gateways.
          </p>

          <div className="mt-7 flex justify-center">
            <Button
              icon={ArrowUpRight}
              iconPosition="right"
              onClick={() => onOpenModal({ type: 'signup' })}
              className="min-w-[205px]"
            >
              Create An Account
            </Button>
          </div>
        </div>

        {/* 3D Concentric Tiered Orbital Ellipses sharing faded top arc */}
        <div className="relative mx-auto mt-10 h-[310px] w-full max-w-[940px] sm:h-[400px] lg:h-[460px]">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              maskImage: 'linear-gradient(to bottom, transparent 0%, black 26%, black 100%)',
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, black 26%, black 100%)',
            }}
            aria-hidden="true"
          >
            {/* Outer Bottom Ellipse */}
            <div className="absolute left-1/2 top-[4%] h-[90%] w-[98%] -translate-x-1/2 rounded-[50%] border border-[#ffb478]/20 bg-[radial-gradient(ellipse_at_top,rgba(68,41,22,0.42)_0%,rgba(24,15,9,0.74)_58%,rgba(14,9,5,0.9)_100%)]" />
            {/* Middle Ellipse */}
            <div className="absolute left-1/2 top-[4%] h-[68%] w-[78%] -translate-x-1/2 rounded-[50%] border border-[#ffb478]/22 bg-[radial-gradient(ellipse_at_top,rgba(82,49,26,0.46)_0%,rgba(26,16,9,0.76)_62%,rgba(14,9,5,0.9)_100%)]" />
            {/* Inner Top Ellipse */}
            <div className="absolute left-1/2 top-[4%] h-[46%] w-[56%] -translate-x-1/2 rounded-[50%] border border-[#ffb478]/24 bg-[radial-gradient(ellipse_at_top,rgba(98,58,31,0.5)_0%,rgba(28,17,10,0.78)_66%,rgba(14,9,5,0.9)_100%)]" />
          </div>

          {/* Orbital sparkle dots */}
          {ORBIT_DOTS.map((pos, idx) => (
            <span
              key={idx}
              className={`pointer-events-none absolute h-2 w-2 rounded-full bg-white shadow-[0_0_10px_2px_rgba(255,255,255,0.88)] ${pos}`}
              aria-hidden="true"
            />
          ))}

          {/* Floating White Circular Payment Badges */}
          {ORBIT_BADGES.map((badge, idx) => (
            <motion.div
              key={badge.name}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ scale: 1.12, y: -4 }}
              title={badge.name}
              className={`absolute z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white p-2 shadow-[0_0_26px_rgba(255,255,255,0.55)] sm:h-16 sm:w-16 sm:p-2.5 lg:h-[70px] lg:w-[70px] ${badge.pos}`}
            >
              <img
                src={badge.logo}
                alt={badge.name}
                loading="lazy"
                decoding="async"
                className="max-h-full max-w-full object-contain"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
