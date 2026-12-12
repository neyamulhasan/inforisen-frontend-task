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
  { name: 'American Express', logo: amexLogo, pos: 'left-[14%] top-[8%] sm:left-[18%] sm:top-[6%]' },
  { name: 'Mastercard', logo: mastercardLogo, pos: 'right-[14%] top-[8%] sm:right-[18%] sm:top-[6%]' },
  { name: 'NexusPay', logo: nexuspayLogo, pos: 'left-1/2 top-[26%] -translate-x-1/2' },
  { name: 'bKash', logo: bkashLogo, pos: 'left-[22%] top-[53%] sm:left-[28%] sm:top-[52%]' },
  { name: 'Nagad', logo: nagadLogo, pos: 'right-[22%] top-[53%] sm:right-[28%] sm:top-[52%]' },
  { name: 'Visa', logo: visaLogo, pos: 'left-[5%] top-[69%] sm:left-[9%] sm:top-[66%]' },
  { name: 'UnionPay', logo: unionpayLogo, pos: 'left-1/2 bottom-[2%] -translate-x-1/2' },
  { name: 'Upay', logo: upayLogo, pos: 'right-[5%] top-[69%] sm:right-[9%] sm:top-[66%]' },
];

const ORBIT_DOTS = [
  'left-[24%] top-[34%]',
  'left-[12%] top-[53%]',
  'right-[21%] top-[74%]',
  'left-[49%] top-[64%]',
  'right-[17%] top-[47%]',
  'left-[23%] bottom-[8%]',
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

        {/* 3D Concentric Orbital Discs */}
        <div className="relative mx-auto mt-10 h-[310px] w-full max-w-[980px] sm:h-[400px] lg:h-[460px]">
          {/* Outer Ellipse */}
          <div
            className="absolute left-1/2 top-[16%] h-[74%] w-[98%] -translate-x-1/2 rounded-[50%] border border-[#ff9d52]/12 bg-[radial-gradient(ellipse_at_top,rgba(78,48,27,0.35),rgba(18,12,8,0.65)_70%)] shadow-[inset_0_1px_24px_rgba(255,140,60,0.08)]"
            aria-hidden="true"
          />
          {/* Middle Ellipse */}
          <div
            className="absolute left-1/2 top-[12%] h-[56%] w-[76%] -translate-x-1/2 rounded-[50%] border border-[#ff9d52]/14 bg-[radial-gradient(ellipse_at_top,rgba(82,50,28,0.4),rgba(18,12,8,0.6)_75%)]"
            aria-hidden="true"
          />
          {/* Inner Ellipse */}
          <div
            className="absolute left-1/2 top-[8%] h-[36%] w-[52%] -translate-x-1/2 rounded-[50%] border border-[#ff9d52]/16 bg-[radial-gradient(ellipse_at_center,rgba(90,54,30,0.45),rgba(20,13,9,0.55)_80%)]"
            aria-hidden="true"
          />

          {/* Orbital sparkle dots */}
          {ORBIT_DOTS.map((pos, idx) => (
            <span
              key={idx}
              className={`pointer-events-none absolute h-2 w-2 rounded-full bg-white shadow-[0_0_10px_2px_rgba(255,255,255,0.85)] ${pos}`}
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
              className={`absolute z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white p-2 shadow-[0_0_24px_rgba(255,255,255,0.42)] sm:h-16 sm:w-16 sm:p-2.5 lg:h-[68px] lg:w-[68px] ${badge.pos}`}
            >
              <img
                src={badge.logo}
                alt={badge.name}
                className="max-h-full max-w-full object-contain"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
