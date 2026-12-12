import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';

const COUNTRIES = [
  {
    side: 'left',
    title: 'Best SMM Panel in the USA',
    description:
      'YouTube dominates social media growth in the US market. covers subscribers, watch time, views, and live stream services, everything American creators and brands need to grow and monetise faster.',
  },
  {
    side: 'right',
    title: 'Best SMM Panel in India',
    description:
      "Indian users can deposit instantly using Visa, Mastercard, and all major international payment methods. Inforisen delivers SMM services across Instagram, Facebook, TikTok, and YouTube, tailored for India's fast-growing creator and business market.",
  },
  {
    side: 'left',
    title: 'Best SMM Panel in Bangladesh',
    description:
      'bKash, Nagad, Rocket, and Upay all accepted. Bangladeshi resellers, creators, and businesses can instantly fund their accounts and place orders across all major platforms without payment friction.',
  },
  {
    side: 'right',
    title: 'Best SMM Panel in the UK',
    description:
      'Facebook remains the dominant platform for UK businesses and brands. provides page likes, followers, post reactions, live stream views, and ad engagement built for UK-based sellers and marketers running active Facebook campaigns.',
  },
];

function CountryFlags() {
  return (
    <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
      {/* USA Flag */}
      <svg viewBox="0 0 64 42" className="h-8 w-12 rounded-[4px] shadow-sm" aria-label="USA flag">
        <rect width="64" height="42" fill="#fff" />
        {[0, 2, 4, 6, 8, 10, 12].map((i) => (
          <rect key={i} y={i * 3.23} width="64" height="3.23" fill="#b22234" />
        ))}
        <rect width="28" height="22.6" fill="#3c3b6e" />
        {[4, 9, 14, 19].map((cy) =>
          [5, 11, 17, 23].map((cx) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1" fill="#fff" />
          ))
        )}
      </svg>

      {/* India Flag */}
      <svg viewBox="0 0 64 42" className="h-8 w-12 rounded-[4px] shadow-sm" aria-label="India flag">
        <rect width="64" height="14" fill="#ff9933" />
        <rect y="14" width="64" height="14" fill="#ffffff" />
        <rect y="28" width="64" height="14" fill="#138808" />
        <circle cx="32" cy="21" r="5" fill="none" stroke="#000080" strokeWidth="1.2" />
        <circle cx="32" cy="21" r="1.2" fill="#000080" />
      </svg>

      {/* Bangladesh Flag */}
      <svg viewBox="0 0 64 42" className="h-8 w-12 rounded-[4px] shadow-sm" aria-label="Bangladesh flag">
        <rect width="64" height="42" fill="#006a4e" />
        <circle cx="29" cy="21" r="10.5" fill="#f42a41" />
      </svg>

      {/* England / UK Flag */}
      <svg viewBox="0 0 64 42" className="h-8 w-12 rounded-[4px] shadow-sm" aria-label="UK flag">
        <rect width="64" height="42" fill="#ffffff" />
        <rect x="27" width="10" height="42" fill="#cf142b" />
        <rect y="16" width="64" height="10" fill="#cf142b" />
      </svg>
    </div>
  );
}

export default function CountriesTimeline() {
  return (
    <section
      id="countries"
      className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top_left,rgba(98,48,16,0.68)_0%,transparent_52%),radial-gradient(ellipse_at_bottom_right,rgba(98,48,16,0.68)_0%,transparent_52%),linear-gradient(180deg,#1a0c04_0%,#080402_50%,#190b03_100%)] py-20 lg:py-24"
    >
      <div className="container-main relative z-10">
        <SectionHeader
          badge="SMM Panel Provider"
          titleClassName="!text-[25px] sm:!text-[30px] lg:!text-[33px]"
          title={
            <>
              Best SMM Panel Provider <span className="text-[#ff7a2a]">By Countries</span>
            </>
          }
          subtitle="The best SMM panel provider by country varies based on specific needs and preferences, but several stand out in key regions"
        />

        {/* Vertical Timeline */}
        <div className="relative mx-auto mt-16 max-w-[1120px]">
          {/* Center vertical timeline spine (Desktop) */}
          <div
            className="pointer-events-none absolute bottom-12 left-1/2 top-12 hidden w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#e4a664]/65 via-[#ff7a2a] to-[#e4a664]/65 md:block"
            aria-hidden="true"
          />

          <div className="space-y-8 md:space-y-0">
            {COUNTRIES.map((item, idx) => {
              const isLeft = item.side === 'left';
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className={`relative grid grid-cols-1 items-center md:grid-cols-12 ${
                    idx > 0 ? 'md:-mt-4' : ''
                  }`}
                >
                  {/* Node dot centered dead-on vertical spine + dotted connector toward card (Desktop) */}
                  <div
                    className="pointer-events-none absolute left-1/2 top-1/2 z-20 hidden -translate-x-1/2 -translate-y-1/2 md:block"
                    aria-hidden="true"
                  >
                    <span className="block h-3.5 w-3.5 rounded-full bg-[#ff7a2a] shadow-[0_0_16px_4px_rgba(255,122,42,0.85)]" />
                    <span
                      className={`absolute top-1/2 w-12 -translate-y-1/2 border-t border-dotted border-[#ff9b52]/75 ${
                        isLeft ? 'right-full mr-1.5' : 'left-full ml-1.5'
                      }`}
                    />
                  </div>

                  {/* Card Column */}
                  <div
                    className={
                      isLeft
                        ? 'md:col-span-5 md:col-start-1'
                        : 'md:col-span-5 md:col-start-8'
                    }
                  >
                    <div className="relative">
                      {/* Outer timeline-facing bracket accent with smooth fade out */}
                      <div
                        className={`pointer-events-none absolute -inset-y-2.5 hidden w-32 rounded-2xl border-y-2 border-[#e4a664]/60 md:block ${
                          isLeft
                            ? '-right-3 border-r-2 rounded-l-none [mask-image:linear-gradient(to_left,black_30%,transparent_100%)]'
                            : '-left-3 border-l-2 rounded-r-none [mask-image:linear-gradient(to_right,black_30%,transparent_100%)]'
                        }`}
                        aria-hidden="true"
                      />

                      <div className="rounded-[12px] border border-[#d8945c]/35 bg-[#120e0c]/92 p-7 transition-colors duration-200 hover:border-[#ff7a2a]/70">
                        <h3 className="text-[17px] font-semibold text-[#ff7a2a] sm:text-[18px]">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-[13.5px] leading-[1.68] text-white/80">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Summary Box + Country Flags */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          className="mx-auto mt-14 max-w-[740px] rounded-[16px] border border-[#d8945c]/20 bg-[#1a130e]/90 px-6 py-7 text-center backdrop-blur-sm sm:px-10"
        >
          <p className="text-[13.5px] leading-[1.7] text-white/85 sm:text-[14px]">
            These providers excel in their respective countries by offering tailored solutions,
            understanding local dynamics, and delivering results that meet the unique needs of
            businesses and individuals in the{' '}
            <span className="font-medium text-[#ff7a2a]">UK, USA, India, and Bangladesh.</span>
          </p>
          <CountryFlags />
        </motion.div>
      </div>
    </section>
  );
}
