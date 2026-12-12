import { ArrowUpRight } from 'lucide-react';
import AccordionList from '../components/AccordionList';
import Button from '../components/Button';
import SectionHeader from '../components/SectionHeader';

const BENEFICIARY_ITEMS = [
  {
    question: 'Digital Marketing Agencies',
    answer:
      'Running campaigns for multiple clients means bulk orders across different platforms every day. One unreliable SMM panel provider delays everything, and your clients notice. Our panel provides agencies with full API integration, mass ordering, and wholesale pricing, so every client order is processed from a single dashboard without manual entry: more volume, less friction, better margins.',
  },
  {
    question: 'E-commerce & Local Businesses',
    answer:
      'Social proof directly builds trust for online shops and local storefronts. Use targeted post engagement, followers, and country-specific traffic to make product launches and seasonal offers look credible from day one.',
  },
  {
    question: 'Influencers & Content Creators',
    answer:
      'Give new Reels, Shorts, and TikTok uploads initial velocity within minutes of publishing. Automated drip-feed pacing keeps your growth graph natural while helping you pitch brand collaborations.',
  },
  {
    question: 'Musicians & Artists',
    answer:
      'Build track momentum across Spotify, SoundCloud, YouTube, and TikTok with real-looking plays, saves, and shares. Keep listener activity steady throughout album rollouts and single drops.',
  },
  {
    question: 'Startups & New Brands',
    answer:
      'Overcome the empty-profile hurdle without burning marketing runway. Start testing multi-platform campaigns across LinkedIn, X (Twitter), Instagram, and Facebook from just $0.01/1K.',
  },
  {
    question: 'Non-Profits & Event Organisers',
    answer:
      'Spread community awareness campaigns, fundraisers, and event announcements across Telegram, Facebook, and Instagram quickly with predictable wholesale costs.',
  },
];

export default function BeneficiariesAccordion({ onOpenModal }) {
  return (
    <section id="beneficiaries" className="relative overflow-hidden bg-black py-20 lg:py-24">
      {/* Flowing golden contour wave lines matching Figma */}
      <svg
        viewBox="0 0 1440 480"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
      >
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path
            key={i}
            d={`M-80 ${260 + i * 24} C 320 ${110 + i * 20}, 620 ${440 - i * 16}, 1020 ${210 + i * 18} C 1220 ${100 + i * 16}, 1360 ${240 + i * 14}, 1520 ${160 + i * 16}`}
            stroke="#c96f2a"
            strokeOpacity={0.28 - i * 0.025}
            strokeWidth="1.2"
          />
        ))}
      </svg>

      <div className="container-main relative z-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              align="left"
              badge="Who can benefit"
              titleClassName="!text-[24px] sm:!text-[28px] xl:!text-[31px]"
              title={
                <>
                  <span className="text-[#ff7a2a]">Who Can Benefit</span> From
                  <br className="hidden sm:inline" /> Our SMM Services?
                </>
              }
              subtitle="From solo creators to large agencies, our panel serves anyone who needs faster, more reliable social media growth at a price that makes sense for their budget."
            />

            <div className="mt-8">
              <Button
                icon={ArrowUpRight}
                iconPosition="right"
                onClick={() => onOpenModal({ type: 'signup' })}
                className="min-w-[165px]"
              >
                Don&apos;t Wait
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <AccordionList items={BENEFICIARY_ITEMS} defaultOpenIndex={0} />
          </div>
        </div>
      </div>

      <div className="section-divider mt-20" />
    </section>
  );
}
