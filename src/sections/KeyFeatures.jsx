import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import apiIcon from '../assets/icons/api-integration-smm-panel.png';
import dripFeedIcon from '../assets/icons/drip-feed-system.png';
import massOrderIcon from '../assets/icons/massorder-smm-panel.png';
import orderStartIcon from '../assets/icons/order-start-in-1-minute.png';
import refundIcon from '../assets/icons/refund-opportunity.png';
import dashboardIcon from '../assets/icons/user-friendly-dashboard.png';
import SectionHeader from '../components/SectionHeader';

const FEATURE_SLIDES = [
  [
    {
      title: 'API Integration',
      icon: apiIcon,
      description:
        'Our SMM panel API runs on REST with JSON response, free for all accounts, no separate signup needed. Resellers and developers can place orders, check live order status, pull the full service list, manage refills, cancel orders, and check account balance, all programmatically. Connect once and automate everything from a single integration.',
    },
    {
      title: 'Mass Order',
      icon: massOrderIcon,
      description:
        'Stop placing orders one by one. With mass ordering, you submit everything in a single go, multiple links, multiple platforms, and no volume limit. Every mass order runs at wholesale pricing, so the bigger your campaign. The more you order, the more you save.',
    },
    {
      title: 'Drip Feed System',
      icon: dripFeedIcon,
      description:
        'Our panel automatically detects order size and delivers gradually, with no manual setup needed. Larger orders trigger drip feed by default, spreading delivery over time so growth looks natural and avoids sudden spikes that could flag your account. Available across most services on the panel.',
    },
  ],
  [
    {
      title: '1-Minute Instant Start',
      icon: orderStartIcon,
      description:
        'Every order enters our automated queue immediately after confirmation, with most campaigns starting delivery in under 60 seconds. Real-time progress counters let you monitor start counts, remaining quantities, and completion right inside your panel.',
    },
    {
      title: 'Unified Smart Dashboard',
      icon: dashboardIcon,
      description:
        'Manage deposits, service discovery, order tracking, refill requests, and support tickets from one streamlined interface. Built to feel intuitive on both desktop and mobile without steep onboarding.',
    },
    {
      title: 'Automated Refund Protection',
      icon: refundIcon,
      description:
        'If an order experiences a partial drop or gateway error, our system automatically calculates the remaining balance and credits your wallet within 12 hours — keeping campaigns risk-free for agencies and resellers.',
    },
  ],
];

export default function KeyFeatures({ id = 'features' }) {
  const [slideIndex, setSlideIndex] = useState(0);
  const currentCards = FEATURE_SLIDES[slideIndex];

  const handlePrev = () => {
    setSlideIndex((prev) => (prev === 0 ? FEATURE_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev === FEATURE_SLIDES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id={id} className="relative overflow-hidden bg-black py-20 lg:py-24">
      {/* Subtle warm radial glow on left & right sides */}
      <div
        className="pointer-events-none absolute -left-40 top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-[#ff7a2a]/12 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-40 top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-[#ff7a2a]/12 blur-[130px]"
        aria-hidden="true"
      />

      <div className="container-main relative z-10">
        <SectionHeader
          badge="Key Features"
          titleClassName="!text-[25px] sm:!text-[30px] lg:!text-[33px]"
          title={
            <>
              Key Features of <span className="text-[#ff7a2a]">Our SMM Panel</span>
            </>
          }
          subtitle="From API integration to drip-feed control, every feature in our SMM panel is built to give resellers, creators, and agencies full control over how their orders run."
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={slideIndex}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-12 grid max-w-[1220px] grid-cols-1 gap-6 lg:grid-cols-3"
          >
            {currentCards.map((card) => (
              <motion.div
                key={card.title}
                whileHover={{ y: -4, borderColor: 'rgba(255, 122, 42, 0.9)' }}
                className="flex flex-col rounded-[20px] border-[1.5px] border-[#d97736]/65 bg-[#151313]/95 p-7 transition-colors duration-200 sm:p-8"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#d97736]/55 bg-[#201c1a] p-2 shadow-inner">
                  <img src={card.icon} alt="" className="h-full w-full object-contain" />
                </div>

                <h3 className="mt-6 text-[18px] font-semibold text-[#ff7a2a] sm:text-[19px]">
                  {card.title}
                </h3>

                <p className="mt-3 text-[13.5px] leading-[1.68] text-white/75 sm:text-[14px]">
                  {card.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Carousel Navigation */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous features"
            className="flex h-8 w-8 items-center justify-center rounded-full text-white/75 transition hover:bg-white/10 hover:text-[#ff7a2a] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2">
            {FEATURE_SLIDES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSlideIndex(idx)}
                aria-label={`Show feature slide ${idx + 1}`}
                className={`h-1 rounded-full transition-all duration-200 cursor-pointer ${
                  idx === slideIndex ? 'w-6 bg-[#ff7a2a]' : 'w-2.5 bg-white/25 hover:bg-white/45'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next features"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#ff7a2a] transition hover:bg-white/10 cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
