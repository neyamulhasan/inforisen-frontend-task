import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import avatarEmily from '../assets/images/avatar-emily.png';
import avatarZinMinKhant from '../assets/images/avatar-zin-min-khant.png';
import SectionHeader from '../components/SectionHeader';

const TESTIMONIALS = [
  {
    name: 'Zin Min Khant',
    role: 'Business Owner',
    avatar: avatarZinMinKhant,
    quote:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
  },
  {
    name: 'Emily',
    role: 'Social Media Influencer',
    avatar: avatarEmily,
    quote:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
  },
  {
    name: 'Tariq Mahmud',
    role: 'Agency Founder',
    avatar: avatarZinMinKhant,
    quote:
      'Connecting our reseller storefront via the REST API cut manual processing down to zero. Mass ordering and instant bKash/PayStation deposits make managing dozens of client campaigns effortless.',
  },
  {
    name: 'Nadia Rahman',
    role: 'E-Commerce Strategist',
    avatar: avatarEmily,
    quote:
      'Orders consistently start within a minute and drip-feed pacing keeps engagement looking completely organic. Whenever we needed help, Telegram support replied in under three minutes.',
  },
];

export default function Testimonials() {
  const [activeStart, setActiveStart] = useState(0);
  const progressSteps = [0, 1, 2];
  const progressPercent = ((activeStart + 1) / (progressSteps.length + 1)) * 100;

  const visiblePair = [
    TESTIMONIALS[activeStart % TESTIMONIALS.length],
    TESTIMONIALS[(activeStart + 1) % TESTIMONIALS.length],
  ];
  const leftPreview = TESTIMONIALS[(activeStart + TESTIMONIALS.length - 1) % TESTIMONIALS.length];
  const rightPreview = TESTIMONIALS[(activeStart + 2) % TESTIMONIALS.length];

  return (
    <section id="testimonials" className="relative overflow-hidden bg-black py-20 lg:py-24">
      <div className="container-main relative z-10">
        <SectionHeader
          badge="Testimonial"
          title={
            <>
              Client feedback on our
              <br />
              <span className="text-[#ff7a2a]">Cheap SMM Panel Services</span>
            </>
          }
          subtitle="Nothing speaks louder than the voices of satisfied customers. At inforisen, we pride ourselves on the positive impacts we've made on our clients."
        />

        {/* Testimonial Carousel Stage */}
        <div className="relative mt-14">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Dimmed Left Peek Card (Desktop only) */}
            <div className="hidden lg:col-span-2 lg:flex lg:flex-col lg:opacity-20 lg:pointer-events-none select-none overflow-hidden">
              <div className="rounded-[18px] border border-[#d8945c]/25 bg-[#0f0d0c] p-6">
                <div className="inline-flex gap-1 rounded-full bg-[#24201e] px-3 py-1.5">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-white text-white" />
                  ))}
                </div>
                <p className="mt-4 line-clamp-4 text-[13px] leading-[1.65] text-white/75">
                  {leftPreview.quote}
                </p>
              </div>
              <div className="mt-5 flex items-center gap-3 pl-4">
                <img
                  src={leftPreview.avatar}
                  alt=""
                  className="h-12 w-12 rounded-full border-2 border-[#ff7a2a]/60 object-cover"
                />
                <div className="truncate">
                  <p className="text-sm font-semibold text-[#ff7a2a]">{leftPreview.name}</p>
                  <p className="text-xs text-white/60">{leftPreview.role}</p>
                </div>
              </div>
            </div>

            {/* Active Center 2 Cards */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:col-span-8">
              {visiblePair.map((item, idx) => (
                <motion.div
                  key={`${item.name}-${activeStart}-${idx}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="flex flex-col"
                >
                  <div className="relative flex-1 rounded-[18px] border border-[#d8945c]/45 bg-[#0b0a09] p-7 sm:p-8 shadow-[0_18px_48px_rgba(0,0,0,0.6)]">
                    <div className="inline-flex items-center gap-1 rounded-full bg-[#242120] px-3.5 py-1.5">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-white text-white" />
                      ))}
                    </div>

                    <p className="mt-5 text-[14px] leading-[1.7] text-white/85">
                      {item.quote}
                    </p>

                    {/* Speech bubble tail triangle */}
                    <div
                      className="absolute -bottom-3 left-10 h-6 w-6 rotate-45 border-b border-r border-[#d8945c]/35 bg-[#1b1817]"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-6 flex items-center gap-4 pl-6">
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="h-14 w-14 rounded-full border-2 border-[#ff7a2a] object-cover"
                    />
                    <div>
                      <h3 className="text-[15px] font-semibold text-[#ff7a2a]">{item.name}</h3>
                      <p className="text-[12.5px] text-white/75">{item.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Dimmed Right Peek Card (Desktop only) */}
            <div className="hidden lg:col-span-2 lg:flex lg:flex-col lg:opacity-20 lg:pointer-events-none select-none overflow-hidden">
              <div className="rounded-[18px] border border-[#d8945c]/25 bg-[#0f0d0c] p-6">
                <div className="inline-flex gap-1 rounded-full bg-[#24201e] px-3 py-1.5">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-white text-white" />
                  ))}
                </div>
                <p className="mt-4 line-clamp-4 text-[13px] leading-[1.65] text-white/75">
                  {rightPreview.quote}
                </p>
              </div>
              <div className="mt-5 flex items-center gap-3 pl-4">
                <img
                  src={rightPreview.avatar}
                  alt=""
                  className="h-12 w-12 rounded-full border-2 border-[#ff7a2a]/60 object-cover"
                />
                <div className="truncate">
                  <p className="text-sm font-semibold text-[#ff7a2a]">{rightPreview.name}</p>
                  <p className="text-xs text-white/60">{rightPreview.role}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Progress Slider */}
          <div className="mx-auto mt-12 max-w-[820px] px-4">
            <div className="relative flex h-6 items-center">
              <div className="relative h-1.5 w-full rounded-full bg-[#1e1d1c]">
                {/* Tick marks */}
                <div className="absolute inset-0 flex items-center justify-evenly pointer-events-none">
                  {[0, 1, 2, 3].map((t) => (
                    <span key={t} className="h-2.5 w-px bg-white/30" />
                  ))}
                </div>

                {/* Active green-to-orange gradient bar */}
                <div
                  className="h-full rounded-full bg-[linear-gradient(90deg,#6ce6b0_0%,#f7a45c_55%,#f6bd72_100%)] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />

                {/* Purple-ringed slider thumb */}
                <div
                  className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#9370db] bg-black shadow-[0_0_10px_rgba(147,112,219,0.75)] transition-all duration-300"
                  style={{ left: `${progressPercent}%` }}
                />
              </div>

              {/* Clickable segment buttons */}
              <div className="absolute inset-0 grid grid-cols-3">
                {progressSteps.map((stepIdx) => (
                  <button
                    key={stepIdx}
                    type="button"
                    onClick={() => setActiveStart(stepIdx)}
                    aria-label={`Show testimonial set ${stepIdx + 1}`}
                    className="h-full w-full cursor-pointer"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
