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
  { name: 'American Express', logo: amexLogo, pos: 'left-[23.8%] top-[23.9%]' },
  { name: 'Mastercard', logo: mastercardLogo, pos: 'left-[76.2%] top-[23.9%]' },
  { name: 'NexusPay', logo: nexuspayLogo, pos: 'left-[50.0%] top-[39.8%]' },
  { name: 'bKash', logo: bkashLogo, pos: 'left-[34.1%] top-[60.4%]' },
  { name: 'Nagad', logo: nagadLogo, pos: 'left-[65.9%] top-[60.4%]' },
  { name: 'Visa', logo: visaLogo, pos: 'left-[12.0%] top-[72.9%]' },
  { name: 'UnionPay', logo: unionpayLogo, pos: 'left-[50.0%] top-[90.7%]' },
  { name: 'Upay', logo: upayLogo, pos: 'left-[88.0%] top-[72.9%]' },
];

const ORBIT_DOTS = [
  'left-[28.3%] top-[30.4%]',
  'left-[56.0%] top-[39.2%]',
  'left-[14.0%] top-[39.9%]',
  'left-[76.0%] top-[54.5%]',
  'left-[50.0%] top-[63.5%]',
  'left-[26.2%] top-[84.6%]',
  'left-[59.2%] top-[89.9%]',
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

        {/* 3D Concentric Terraced Orbital Ellipses matching Figma Home.png */}
        <div className="relative mx-auto mt-6 aspect-[2448/840] w-full max-w-[1060px]">
          <svg
            viewBox="0 0 2448 840"
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <defs>
              {/* Soft fade from pure black top into solid lower hemisphere */}
              <linearGradient id="orbitTopMaskGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="white" stopOpacity="0" />
                <stop offset="18%" stopColor="white" stopOpacity="0.45" />
                <stop offset="46%" stopColor="white" stopOpacity="1" />
                <stop offset="100%" stopColor="white" stopOpacity="1" />
              </linearGradient>
              <mask id="orbitFadeMask">
                <rect x="0" y="0" width="2448" height="840" fill="url(#orbitTopMaskGrad)" />
              </mask>

              {/* Warm spotlight glow falling from Create An Account onto center bowl */}
              <radialGradient id="orbitCenterSpot" cx="50%" cy="6%" r="55%">
                <stop offset="0%" stopColor="#ffd7b3" stopOpacity="0.24" />
                <stop offset="35%" stopColor="#b96d38" stopOpacity="0.14" />
                <stop offset="75%" stopColor="#3c2212" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0" />
              </radialGradient>

              {/* Dish vertical bronze shading */}
              <linearGradient id="dishOuterFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#140c07" stopOpacity="0.15" />
                <stop offset="55%" stopColor="#26170d" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#331e11" stopOpacity="0.82" />
              </linearGradient>
              <linearGradient id="dishMidFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#160d08" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#2d1c10" stopOpacity="0.62" />
                <stop offset="100%" stopColor="#3e2616" stopOpacity="0.86" />
              </linearGradient>
              <linearGradient id="dishInnerFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1e130c" stopOpacity="0.25" />
                <stop offset="48%" stopColor="#362214" stopOpacity="0.66" />
                <stop offset="100%" stopColor="#462b19" stopOpacity="0.88" />
              </linearGradient>

              {/* Warm thin lower rim strokes */}
              <linearGradient id="dishStrokeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                <stop offset="40%" stopColor="#d99a62" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#f0ad70" stopOpacity="0.42" />
              </linearGradient>
            </defs>

            <g mask="url(#orbitFadeMask)">
              {/* Outer Ellipse */}
              <ellipse
                cx="1224"
                cy="350"
                rx="1206"
                ry="412"
                fill="url(#dishOuterFill)"
                stroke="url(#dishStrokeGrad)"
                strokeWidth="2"
              />
              {/* Middle Ellipse */}
              <ellipse
                cx="1224"
                cy="270"
                rx="910"
                ry="263"
                fill="url(#dishMidFill)"
                stroke="url(#dishStrokeGrad)"
                strokeWidth="2"
              />
              {/* Inner Ellipse */}
              <ellipse
                cx="1224"
                cy="100"
                rx="710"
                ry="234"
                fill="url(#dishInnerFill)"
                stroke="url(#dishStrokeGrad)"
                strokeWidth="2"
              />
              {/* Warm top-center beam overlay across bowls */}
              <ellipse cx="1224" cy="350" rx="1206" ry="412" fill="url(#orbitCenterSpot)" />
            </g>
          </svg>

          {/* Orbital sparkle dots */}
          {ORBIT_DOTS.map((pos, idx) => (
            <span
              key={idx}
              className={`pointer-events-none absolute z-10 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_10px_2px_rgba(255,255,255,0.92)] sm:h-2 sm:w-2 ${pos}`}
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
              className={`absolute z-10 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white p-1.5 shadow-[0_0_24px_rgba(255,255,255,0.68)] sm:h-12 sm:w-12 sm:p-2 md:h-14 md:w-14 lg:h-[60px] lg:w-[60px] ${badge.pos}`}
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
