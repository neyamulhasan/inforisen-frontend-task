import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import bgHeroGrid from '../assets/images/bg-hero-grid.svg';
import affiliateIllustration from '../assets/illustrations/affiliate-illustration.webp';
import Button from '../components/Button';
import SectionHeader from '../components/SectionHeader';

export default function AffiliatePanel({ onOpenModal }) {
  return (
    <section
      id="affiliate"
      className="relative overflow-hidden bg-black py-16 lg:min-h-[640px] lg:py-20 flex items-center"
    >
      {/* Original Figma diagonal warm light rays + radial grid backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={bgHeroGrid}
          alt=""
          className="h-full w-full object-cover object-center opacity-95"
        />
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black to-transparent" />
      </div>

      <div className="container-main relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <SectionHeader
              align="left"
              badge="Affiliate & Child Panel"
              titleClassName="!text-[24px] sm:!text-[28px] xl:!text-[31px] !leading-[1.32]"
              title={
                <>
                  Want To Earn Money With <span className="text-[#ff7a2a]">Affiliate</span>
                  <br className="hidden xl:inline" />{' '}
                  <span className="text-[#ff7a2a]">&amp; Child Panel In Bangladesh?</span>
                </>
              }
            />

            <div className="mt-5 max-w-[475px] space-y-3.5 text-[13.5px] leading-[1.68] text-white/75 sm:text-[14px]">
              <p>
                If you&apos;re interested in partnering with us and starting to earn through our Affiliate
                or Child Panel program, this is the perfect opportunity for you. We provide high profit
                margins, a private child panel setup, and a super easy earning system — even if you have no
                technical skills.
              </p>
              <p className="text-white/85">
                Contact Us Now &amp; Start Earning Instantly (Limited Offer).
              </p>
            </div>

            <div className="mt-8">
              <Button icon={Lock} onClick={() => onOpenModal({ type: 'signup' })}>
                Sign Up for Free
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
            className="flex justify-center lg:col-span-6 lg:justify-end"
          >
            <img
              src={affiliateIllustration}
              alt="Affiliate and Child Panel reseller program illustration"
              loading="lazy"
              decoding="async"
              className="w-full max-w-[490px] h-auto select-none drop-shadow-[0_24px_48px_rgba(0,0,0,0.65)]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
