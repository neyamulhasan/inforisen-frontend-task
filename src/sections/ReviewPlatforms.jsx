import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

function FiveStars() {
  return (
    <div className="mt-4 flex items-center justify-center gap-1.5" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star
          key={i}
          className="h-5 w-5 fill-[#ff822e] text-[#ff822e]"
        />
      ))}
    </div>
  );
}

const REVIEW_CARDS = [
  {
    name: 'Google',
    logo: (
      <div className="select-none font-serif text-[36px] font-medium leading-none tracking-tight sm:text-[42px]">
        <span className="text-[#4285F4]">G</span>
        <span className="text-[#EA4335]">o</span>
        <span className="text-[#FBBC05]">o</span>
        <span className="text-[#4285F4]">g</span>
        <span className="text-[#34A853]">l</span>
        <span className="text-[#EA4335]">e</span>
      </div>
    ),
  },
  {
    name: 'Trustpilot',
    logo: (
      <div className="flex items-center justify-center gap-2 select-none">
        <svg viewBox="0 0 24 24" className="h-8 w-8 text-[#00b67a]" fill="currentColor" aria-hidden="true">
          <path d="M12 1.5l3.1 9.5h10l-8.1 5.9 3.1 9.5L12 20.5l-8.1 5.9 3.1-9.5L-1.1 11h10L12 1.5z" />
        </svg>
        <span className="text-[28px] font-bold tracking-tight text-white sm:text-[32px]">
          Trustpilot
        </span>
      </div>
    ),
  },
  {
    name: 'Facebook',
    logo: (
      <div className="select-none text-[32px] font-extrabold lowercase tracking-tight text-[#1877f2] sm:text-[36px]">
        facebook
      </div>
    ),
  },
];

export default function ReviewPlatforms() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-[#0c0704] py-20 lg:py-24">
      {/* Centered top-down sunburst light rays matching Figma */}
      <div
        className="pointer-events-none absolute inset-0 opacity-85"
        style={{
          background:
            'conic-gradient(from 142deg at 50% -18%, transparent 0deg, rgba(255, 134, 52, 0.14) 10deg, transparent 22deg, rgba(255, 134, 52, 0.12) 34deg, transparent 44deg, rgba(255, 134, 52, 0.14) 56deg, transparent 72deg)',
        }}
        aria-hidden="true"
      />

      <div className="container-main relative z-10">
        <SectionHeader badge="Why Choose Us" title="Why Users Choose Us?" />

        <div className="mx-auto mt-12 grid max-w-[1160px] grid-cols-1 gap-6 md:grid-cols-3">
          {REVIEW_CARDS.map((card, idx) => (
            <motion.div
              key={card.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              whileHover={{ y: -4, borderColor: 'rgba(255, 122, 42, 0.7)' }}
              className="flex flex-col items-center justify-center rounded-[16px] border border-[#d8945c]/35 bg-[#140d09]/45 px-6 py-11 backdrop-blur-[2px] transition-colors duration-200"
            >
              {card.logo}
              <FiveStars />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
