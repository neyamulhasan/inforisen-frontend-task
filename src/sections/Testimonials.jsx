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

function TestimonialCard({ item, dimmed = false }) {
  return (
    <div className={`flex flex-col ${dimmed ? 'opacity-20 pointer-events-none select-none' : ''}`}>
      <div
        className={`relative flex-1 rounded-[16px] border p-7 sm:p-8 ${
          dimmed
            ? 'border-[#d8945c]/25 bg-[#0f0d0c]'
            : 'border-[#d8945c]/45 bg-[#0b0a09] shadow-[0_18px_48px_rgba(0,0,0,0.6)]'
        }`}
      >
        <div
          className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 ${
            dimmed ? 'bg-[#24201e]' : 'bg-[#242120]'
          }`}
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} className="h-3.5 w-3.5 fill-white text-white" />
          ))}
        </div>

        <p className="mt-4 text-[13px] leading-[1.68] text-white/85 sm:text-[13.5px]">
          {item.quote}
        </p>

        {/* Speech bubble tail triangle */}
        <div
          className={`absolute -bottom-3 left-10 h-6 w-6 rotate-45 border-b border-r ${
            dimmed ? 'border-[#d8945c]/25 bg-[#0f0d0c]' : 'border-[#d8945c]/45 bg-[#0b0a09]'
          }`}
          aria-hidden="true"
        />
      </div>

      <div className="mt-6 flex items-center gap-4 pl-6">
        <img
          src={item.avatar}
          alt={dimmed ? '' : item.name}
          loading="lazy"
          decoding="async"
          className={`h-13 w-13 rounded-full border-2 object-cover ${
            dimmed ? 'border-[#ff7a2a]/60' : 'border-[#ff7a2a]'
          }`}
        />
        <div>
          <h3 className="text-[14.5px] font-semibold text-[#ff7a2a]">{item.name}</h3>
          <p className="text-[12px] text-white/75">{item.role}</p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const [activeStart, setActiveStart] = useState(0);
  const progressSteps = [0, 1, 2];
  const progressPercent = ((activeStart + 1) / (progressSteps.length + 1)) * 100;

  const leftPreview = TESTIMONIALS[(activeStart + TESTIMONIALS.length - 1) % TESTIMONIALS.length];
  const centerLeft = TESTIMONIALS[activeStart % TESTIMONIALS.length];
  const centerRight = TESTIMONIALS[(activeStart + 1) % TESTIMONIALS.length];
  const rightPreview = TESTIMONIALS[(activeStart + 2) % TESTIMONIALS.length];

  return (
    <section id="testimonials" className="relative overflow-hidden bg-black py-20 lg:py-24">
      <div className="container-main relative z-10">
        <SectionHeader
          badge="Testimonial"
          titleClassName="!text-[25px] sm:!text-[30px] lg:!text-[33px]"
          title={
            <>
              Client feedback on our
              <br />
              <span className="text-[#ff7a2a]">Cheap SMM Panel Services</span>
            </>
          }
          subtitle="Nothing speaks louder than the voices of satisfied customers. At inforisen, we pride ourselves on the positive impacts we've made on our clients."
        />
      </div>

      {/* Equal-width 4-card stage centered cleanly so outer cards clip symmetrically at screen edges */}
      <div className="relative z-10 mt-14 px-4 sm:px-6 lg:px-0">
        <div className="mx-auto flex max-w-[1800px] items-stretch justify-center gap-6">
          <div className="hidden w-[390px] xl:w-[430px] shrink-0 lg:block">
            <TestimonialCard item={leftPreview} dimmed />
          </div>

          <motion.div
            key={`center-1-${activeStart}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-[440px] lg:w-[390px] xl:w-[430px] shrink-0"
          >
            <TestimonialCard item={centerLeft} />
          </motion.div>

          <motion.div
            key={`center-2-${activeStart}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.05 }}
            className="hidden w-full max-w-[440px] md:block lg:w-[390px] xl:w-[430px] shrink-0"
          >
            <TestimonialCard item={centerRight} />
          </motion.div>

          <div className="hidden w-[390px] xl:w-[430px] shrink-0 lg:block">
            <TestimonialCard item={rightPreview} dimmed />
          </div>
        </div>

        {/* Interactive Progress Slider */}
        <div className="mx-auto mt-12 max-w-[820px] px-4">
          <div className="relative flex h-6 items-center">
            <div className="relative h-1.5 w-full rounded-full bg-[#1e1d1c]">
              <div className="pointer-events-none absolute inset-0 flex items-center justify-evenly">
                {[0, 1, 2, 3].map((t) => (
                  <span key={t} className="h-2.5 w-px bg-white/30" />
                ))}
              </div>

              <div
                className="h-full rounded-full bg-[linear-gradient(90deg,#6ce6b0_0%,#f7a45c_55%,#f6bd72_100%)] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />

              <div
                className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#9370db] bg-black shadow-[0_0_10px_rgba(147,112,219,0.75)] transition-all duration-300"
                style={{ left: `${progressPercent}%` }}
              />
            </div>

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
    </section>
  );
}
