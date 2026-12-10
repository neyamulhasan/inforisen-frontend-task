import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import affiliateIllustration from '../assets/illustrations/affiliate-illustration.webp';
import Button from '../components/Button';
import SectionHeader from '../components/SectionHeader';

export default function AffiliatePanel({ onOpenModal }) {
  return (
    <section id="affiliate" className="relative overflow-hidden bg-black py-20 lg:py-24">
      <div
        className="pointer-events-none absolute right-0 top-0 h-[420px] w-[520px] rounded-full bg-[#ff7a2a]/14 blur-[130px]"
        aria-hidden="true"
      />

      <div className="container-main relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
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
              title={
                <>
                  Want To Earn Money With{' '}
                  <span className="text-[#ff7a2a]">
                    Affiliate &amp; Child Panel In Bangladesh?
                  </span>
                </>
              }
            />

            <div className="mt-5 space-y-4 text-[14px] leading-[1.7] text-white/75 sm:text-[15px]">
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
              className="w-full max-w-[460px] h-auto rounded-3xl select-none [mask-image:radial-gradient(closest-side,black_88%,transparent_100%)]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
