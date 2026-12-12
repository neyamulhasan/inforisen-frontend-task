import { ArrowUpRight } from 'lucide-react';
import faqBg from '../assets/images/faq-bg.webp';
import AccordionList from '../components/AccordionList';
import Button from '../components/Button';
import SectionHeader from '../components/SectionHeader';

const FAQ_ITEMS = [
  {
    question: 'What is an SMM panel?',
    answer:
      'An SMM panel is an online platform where you can buy social media services, such as followers, likes, views, comments, and more, for platforms like Instagram, TikTok, YouTube, Facebook, and others. Resellers, agencies, and creators use SMM panels to grow social media presence faster and at a lower cost than traditional marketing.',
  },
  {
    question: 'Is my account safe? Do you need my password?',
    answer:
      'Yes, your account stays completely safe. We never ask for your social media password or bank details — you only submit the public profile or post link for delivery.',
  },
  {
    question: 'How fast does delivery start?',
    answer:
      'Most orders start automatically within 1 minute of placement. Each service lists its delivery speed and start time transparently before you order.',
  },
  {
    question: 'Do you offer refills?',
    answer:
      'Yes, refill-protected services include direct dashboard refill support so any minor drops are automatically topped back up.',
  },
  {
    question: 'Can I get a refund?',
    answer:
      'Every order is covered. If an order fails, delivers partially, or encounters a payment issue, submit a request from the dashboard or support team to receive panel balance credit within 12 hours.',
  },
  {
    question: 'What is drip feed delivery?',
    answer:
      'Drip feed gradually splits larger orders into scheduled smaller batches over time so engagement appears natural rather than arriving all at once.',
  },
  {
    question: 'What is the minimum order?',
    answer:
      'Prices start at $0.01/1K with minimum orders starting from 100 units, and you can fund your balance starting at just $1.',
  },
];

export default function FAQ({ onOpenModal }) {
  return (
    <section id="faq" className="relative overflow-hidden bg-[#070507] py-20 lg:py-24">
      {/* Dark atmospheric photo background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={faqBg}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-left opacity-95"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,5,7,0.18)_0%,rgba(7,5,7,0.72)_50%,rgba(7,5,7,0.88)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-black/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black to-transparent" />
      </div>

      <div className="container-main relative z-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              align="left"
              badge="Frequently Asked Question"
              titleClassName="!text-[24px] sm:!text-[28px] xl:!text-[31px]"
              title={
                <>
                  <span className="text-[#ff7a2a]">Most Asked Questions</span>
                  <br />
                  On Our SMM Panel
                </>
              }
              subtitle="See our replies to some of the most asked questions about SMM panels."
            />

            <div className="mt-8">
              <Button
                icon={ArrowUpRight}
                iconPosition="right"
                onClick={() => onOpenModal({ type: 'contact' })}
                className="min-w-[170px]"
              >
                Contact Us
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <AccordionList items={FAQ_ITEMS} defaultOpenIndex={0} />
          </div>
        </div>
      </div>
    </section>
  );
}
