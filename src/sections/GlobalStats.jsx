import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ClipboardCheck,
  PackageCheck,
  Settings,
  Ticket,
  Users,
  UsersRound,
} from 'lucide-react';
import Button from '../components/Button';
import { FourPointStar } from '../components/SparkleOrnament';

const STATS = [
  { label: 'Total Active Users', value: '13,485', Icon: Users },
  { label: 'Total Services', value: '4,298', Icon: Settings },
  { label: 'Total Users', value: '13,590', Icon: UsersRound },
  { label: 'Total Orders', value: '13,90,199', Icon: ClipboardCheck },
  { label: 'Total Completed Orders', value: '11,09,869', Icon: PackageCheck },
  { label: 'Total Ticket', value: '10,561', Icon: Ticket },
];

export default function GlobalStats({ onOpenModal }) {
  return (
    <section id="global-platform" className="relative overflow-hidden bg-black pt-14 pb-12 lg:pt-20 lg:pb-16">
      {/* Subtle scattered orange stars matching Figma */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <FourPointStar className="absolute left-[13%] top-[6%] h-3 w-3 text-[#ff8840]/65" />
        <FourPointStar className="absolute left-[52%] top-[2%] h-3 w-3 text-[#ff8840]/70" />
        <FourPointStar className="absolute right-[7%] top-[10%] h-3 w-3 text-[#ff8840]/65" />
        <FourPointStar className="absolute left-[7%] top-[30%] h-3.5 w-3.5 text-[#ff8840]/60" />
        <FourPointStar className="absolute left-[38%] top-[19%] h-3.5 w-3.5 text-[#ff8840]/55" />
        <FourPointStar className="absolute right-[26%] top-[16%] h-3.5 w-3.5 text-[#ff8840]/50" />
      </div>

      {/* Symmetrical feathered burnt-orange diagonal side beams behind stats grid (zero hard horizontal seam) */}
      <div
        className="pointer-events-none absolute inset-x-0 top-[26%] mx-auto h-[520px] max-w-[1920px]"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)',
        }}
        aria-hidden="true"
      >
        <div
          className="absolute -left-24 top-1/2 h-[440px] w-[58%] -translate-y-1/2 opacity-95 blur-[70px]"
          style={{
            background:
              'radial-gradient(ellipse 72% 60% at 15% 52%, rgba(208, 98, 34, 0.65) 0%, rgba(138, 58, 15, 0.36) 46%, transparent 78%)',
          }}
        />
        <div
          className="absolute -right-24 top-1/2 h-[440px] w-[58%] -translate-y-1/2 opacity-95 blur-[70px]"
          style={{
            background:
              'radial-gradient(ellipse 72% 60% at 85% 52%, rgba(208, 98, 34, 0.65) 0%, rgba(138, 58, 15, 0.36) 46%, transparent 78%)',
          }}
        />
      </div>

      <div className="container-main relative z-10">
        {/* Top 2-column intro */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="relative lg:col-span-7"
          >
            <span className="inline-block rounded-md border border-[#ff7a2a]/40 bg-[#231f20]/90 px-4 py-1.5 font-mono text-[11.5px] font-medium tracking-wide text-[#ff8d44]">
              Global Leader in SMM
            </span>

            <h2 className="mt-4 font-mono text-[24px] font-medium leading-snug text-[#ff7a2a] sm:text-[30px] lg:text-[32px]">
              #1 Global Growth Platform
            </h2>

            <p className="mt-2.5 max-w-[600px] font-mono text-[22px] font-normal leading-[1.35] text-white sm:text-[28px] lg:text-[31px]">
              Join us today, and let&apos;s take your social media expertise to the next level!
            </p>

            <FourPointStar
              className="pointer-events-none mt-1 ml-[38%] h-8 w-8 text-[#f4965b]/90"
              aria-hidden="true"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5 lg:pt-8"
          >
            <p className="max-w-[460px] text-[13.5px] leading-[1.68] text-white/75 sm:text-[14px]">
              We started as a wholesale SMM panel built for resellers. We grew into a platform trusted by
              creators, agencies, and brands across 20+ countries, with one dashboard, fast delivery, and
              pricing that actually leaves room for profit.
            </p>

            <div className="mt-6">
              <Button
                icon={ArrowUpRight}
                iconPosition="right"
                onClick={() => onOpenModal({ type: 'contact' })}
                className="min-w-[175px]"
              >
                Get In Touch
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Stats Cards (4 on row 1, 2 centered on row 2 in centered 980px cluster matching Figma) */}
        <div className="mx-auto mt-16 flex max-w-[980px] flex-wrap justify-center gap-5">
          {STATS.map(({ label, value, Icon }, index) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -4, borderColor: 'rgba(255, 122, 42, 0.7)' }}
              className={`${
                index % 2 === 0 ? 'stats-card-right-glow' : 'stats-card-left-glow'
              } flex min-h-[146px] w-full flex-col items-center justify-center rounded-[12px] px-4 py-7 text-center transition-colors duration-200 sm:w-[calc(50%-10px)] lg:w-[calc(25%-15px)]`}
            >
              <Icon className="h-8 w-8 text-[#ff7a2a] stroke-[1.55]" />
              <span className="mt-3 text-[12px] font-medium text-white/75">{label}</span>
              <span className="mt-1 text-[23px] font-bold tracking-tight text-[#ff7a2a] sm:text-[25px]">
                {value}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="mt-11 flex justify-center">
          <Button
            href="#services"
            icon={ArrowUpRight}
            iconPosition="right"
            className="min-w-[220px]"
          >
            Starting Prices
          </Button>
        </div>
      </div>

      <div className="section-divider mt-14" />
    </section>
  );
}
