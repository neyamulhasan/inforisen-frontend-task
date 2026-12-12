import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import highQualityIcon from '../assets/icons/high-quality-engagements.png';
import wideRangeIcon from '../assets/icons/wide-range-of-services.png';
import dashboardIcon from '../assets/icons/user-friendly-dashboard.png';
import costEffectiveIcon from '../assets/icons/cost-effective-smm-services.png';
import paymentSystemIcon from '../assets/icons/ten-methods-payment-system.png';
import orderStartIcon from '../assets/icons/order-start-in-1-minute.png';
import avgResponseIcon from '../assets/icons/avg-response-under-5-minutes.png';
import refundIcon from '../assets/icons/refund-opportunity.png';
import countryServicesIcon from '../assets/icons/country-specific-services.png';
import Button from '../components/Button';
import SectionHeader from '../components/SectionHeader';

const ADVANTAGES = [
  {
    title: 'High-Quality Engagements',
    icon: highQualityIcon,
    description:
      'Every service on our panel delivers real-looking engagement backed by both real accounts and bot-based sources, whichever fits your goal. Drop rates stay below 5% across most services, meaning the numbers you order hold after delivery. Whether you need volume at speed or quality that lasts, both options are available on the same panel.',
  },
  {
    title: 'Wide Range of Services',
    icon: wideRangeIcon,
    description:
      'From Instagram and TikTok to LinkedIn, Spotify, Discord, Threads, and even website traffic, our SMM panel covers every major platform in one place. No need to juggle multiple providers for different campaigns.',
  },
  {
    title: 'User-Friendly Dashboard',
    icon: dashboardIcon,
    description:
      'Everything runs from one dashboard: add funds, place orders, track deliveries, check refunds, raise support tickets, and stay updated on announcements, all from desktop or mobile. No complicated navigation, no switching between pages. First-time users find their way around without any guidance',
  },
  {
    title: 'Cost-Effective SMM Services (From $0.01)',
    icon: costEffectiveIcon,
    description:
      'You do not need a big budget to grow on social media. Every service on our panel starts at just $0.01, with a minimum order of 100 units, so you can test any service without overspending. Regular buyers get exclusive discounts, and bulk orders run at wholesale rates, meaning the more you order, the more you save.',
  },
  {
    title: '10+ methods Payment Systems',
    icon: paymentSystemIcon,
    description:
      'Pay your way with Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, CellFin, MTB, Dmoney, MCash, and more. Whether you are paying from Bangladesh or anywhere internationally, a familiar option is always available. Every deposit is instant and fee-free, verified through Pay Station and EPS gateways.',
  },
  {
    title: 'Orders start in 1 minute',
    icon: orderStartIcon,
    description:
      'Most orders start within 1 minute of placement. Every service page lists its own delivery speed upfront, so you always know what to expect before ordering. No guessing, no waiting around for updates, just place your order and watch it run live from your dashboard.',
  },
  {
    title: 'Avg response under 5 minutes (24/7 Support)',
    icon: avgResponseIcon,
    description:
      'Our support team is available around the clock across Telegram and Facebook. Reach us on Telegram, and most responses come back instantly maximum wait time is 5 minutes. Whether you are troubleshooting an order at midnight or managing a campaign over the weekend, someone is always ready. Support is available in English, Bangla, Hindi, and Urdu.',
  },
  {
    title: 'Refund Opportunity',
    icon: refundIcon,
    description:
      'Every order on our panel is covered. If your order fails, delivers partially, or runs into a payment issue, you are eligible for a refund, no exceptions. Submit your request directly from the dashboard or contact our support team, and the amount gets credited to your panel balance within 12 hours. Every service qualifies, no fine print.',
  },
  {
    title: 'Country-Specific Services',
    icon: countryServicesIcon,
    description:
      'Not all engagement is equal. Our panel offers country-specific services across 20+ countries, including the USA, UK, India, Brazil, the Arab, and more. So, your followers, likes, and views come from the audience that actually matters to your campaign.',
  },
];

export default function Advantages({ onOpenModal }) {
  return (
    <section id="advantages" className="relative overflow-hidden bg-black py-20 lg:py-24">
      {/* Feathered burnt-amber outer & mid-grid ambient glow matching Figma */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 18%, black 85%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 18%, black 85%, transparent 100%)',
        }}
        aria-hidden="true"
      >
        <div
          className="absolute inset-0"
          style={{
            background: [
              'radial-gradient(ellipse 46% 52% at 6% 48%, rgba(164, 78, 24, 0.52) 0%, rgba(102, 46, 12, 0.24) 48%, transparent 78%)',
              'radial-gradient(ellipse 46% 52% at 94% 48%, rgba(164, 78, 24, 0.52) 0%, rgba(102, 46, 12, 0.24) 48%, transparent 78%)',
              'radial-gradient(ellipse 52% 28% at 50% 42%, rgba(154, 74, 22, 0.34) 0%, transparent 72%)',
            ].join(', '),
          }}
        />
      </div>

      <div className="container-main relative z-10">
        <SectionHeader
          badge="The key Power"
          className="!max-w-[1080px]"
          titleClassName="!text-[24px] sm:!text-[28px] xl:!text-[31px]"
          title={
            <>
              Advantages of Using{' '}
              <span className="text-[#ff7a2a]">Our Top SMM Panels Services</span>
            </>
          }
          subtitle="Every order you place on our premium SMM panel comes backed by quality delivery, competitive pricing, and support that keeps your campaigns running without interruption."
        />

        <div className="mx-auto mt-12 grid max-w-[1220px] grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ADVANTAGES.map((item, idx) => {
            const isCenterCol = idx % 3 === 1;
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: (idx % 3) * 0.06 }}
                whileHover={{ y: -4, borderColor: 'rgba(255, 122, 42, 0.72)' }}
                style={{
                  background: isCenterCol
                    ? 'linear-gradient(180deg, rgba(64, 34, 15, 0.78) 0%, rgba(18, 10, 5, 0.92) 55%, rgba(6, 4, 3, 0.96) 100%)'
                    : 'linear-gradient(180deg, rgba(8, 5, 3, 0.95) 0%, rgba(22, 12, 6, 0.88) 48%, rgba(62, 32, 14, 0.76) 100%)',
                }}
                className="flex flex-col rounded-[16px] border border-[#d8894e]/40 p-7 transition-colors duration-200 sm:p-8"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#d8894e]/35 bg-[#19120d]/90 p-2.5 shadow-inner">
                  <img src={item.icon} alt="" loading="lazy" decoding="async" className="h-full w-full object-contain" />
                </div>

                <h3 className="mt-6 text-[17.5px] font-semibold leading-snug text-[#ff7a2a] sm:text-[18.5px]">
                  {item.title}
                </h3>

                <p className="mt-3 text-[13px] leading-[1.68] text-white/75">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <Button
            icon={ArrowUpRight}
            iconPosition="right"
            onClick={() => onOpenModal({ type: 'signup' })}
            className="min-w-[165px]"
          >
            Buy Now
          </Button>
        </div>
      </div>
    </section>
  );
}
