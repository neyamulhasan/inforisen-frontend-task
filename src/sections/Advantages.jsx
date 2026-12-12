import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import bgAmbientGlow from '../assets/images/bg-ambient-glow.webp';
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
      {/* Ambient warm side + center radial glow behind cards */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
        <img
          src={bgAmbientGlow}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full max-w-[1920px] object-cover object-center opacity-95"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_54%,rgba(165,82,26,0.34)_0%,rgba(84,38,10,0.16)_46%,transparent_72%)]" />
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

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ADVANTAGES.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: (idx % 3) * 0.06 }}
              whileHover={{ y: -4, borderColor: 'rgba(255, 122, 42, 0.72)' }}
              className="flex flex-col rounded-[16px] border border-[#d8945c]/32 bg-[#0a0604]/56 p-7 backdrop-blur-[2px] transition-colors duration-200 sm:p-8"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-[#1a1410]/90 p-2.5 shadow-inner">
                <img src={item.icon} alt="" loading="lazy" decoding="async" className="h-full w-full object-contain" />
              </div>

              <h3 className="mt-6 text-[17.5px] font-semibold leading-snug text-[#ff7a2a] sm:text-[18.5px]">
                {item.title}
              </h3>

              <p className="mt-3 text-[13px] leading-[1.68] text-white/75">
                {item.description}
              </p>
            </motion.article>
          ))}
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
