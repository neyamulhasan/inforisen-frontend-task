import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import bgFloralPattern from '../assets/images/bg-floral-pattern.webp';
import smmShowcaseIllustration from '../assets/illustrations/smm-services-facebook.webp';
import facebookIcon from '../assets/icons/facebook-smm-panel-icon.png';
import instagramIcon from '../assets/icons/instagram-smm-panel-icon.png';
import youtubeIcon from '../assets/icons/youtube-smm-panel-icon.png';
import linkedinIcon from '../assets/icons/linkedin-smm-panel-icon.png';
import xTwitterIcon from '../assets/icons/x-twitter-smm-panel-icon.png';
import tiktokIcon from '../assets/icons/tiktok-smm-panel-icon.png';
import telegramIcon from '../assets/icons/telegram-smm-panel-icon.png';
import spotifyIcon from '../assets/icons/spotify-smm-panel-icon.png';
import soundCloudIcon from '../assets/icons/sound-cloud-smm-panel-icon.png';
import threadsIcon from '../assets/icons/threads-smm-panel-icon.png';
import discordIcon from '../assets/icons/discord-smm-panel-icon.png';
import trafficIcon from '../assets/icons/website-traffic-smm-panel-icon.png';
import shopeeIcon from '../assets/icons/shopee-smm-panel-icon.png';
import Button from '../components/Button';
import SectionHeader from '../components/SectionHeader';

const PLATFORMS = [
  {
    id: 'facebook',
    name: 'Facebook',
    label: 'Facebook',
    icon: facebookIcon,
    title: 'Best SMM Panel for Facebook',
    description:
      "Use our Facebook SMM panel customized advertising and engagement methods to extend your reach and drive meaningful conversations on Facebook. It's essential to choose a reputable and trustworthy provider that prioritizes security and adheres to best practices to ensure the safety of your accounts.",
    cta: 'Our Facebook Service',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    label: 'Instagram',
    icon: instagramIcon,
    title: 'Best SMM Panel for Instagram',
    description:
      'Scale your Instagram profile with targeted followers, reels views, saves, and organic-paced likes starting at $0.01/1K. Every package is built for creators, brands, and agencies looking for consistent algorithmic visibility without risking account trust.',
    cta: 'Our Instagram Service',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    label: 'YouTube',
    icon: youtubeIcon,
    title: 'Best SMM Panel for YouTube',
    description:
      'Boost YouTube channel authority with high-retention watch hours, real-looking subscribers, Shorts views, and livestream engagement. Ideal for creators working toward monetization milestones and brands launching video campaigns.',
    cta: 'Our YouTube Service',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    label: 'LinkedIn',
    icon: linkedinIcon,
    title: 'Best SMM Panel for LinkedIn',
    description:
      'Strengthen B2B credibility with LinkedIn company page followers, post reactions, shares, and profile connections. Help founders, SaaS teams, and agencies establish authority in competitive industry feeds.',
    cta: 'Our LinkedIn Service',
  },
  {
    id: 'twitter',
    name: 'X (Twitter)',
    label: 'X (Twitter)',
    icon: xTwitterIcon,
    title: 'Best SMM Panel for X (Twitter)',
    description:
      'Amplify real-time conversations with fast X (Twitter) impressions, reposts, likes, bookmarks, and followers. Built for Web3 projects, tech launches, news pages, and personal brands chasing viral reach.',
    cta: 'Our X (Twitter) Service',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    label: 'TikTok',
    icon: tiktokIcon,
    title: 'Best SMM Panel for TikTok',
    description:
      'Accelerate TikTok For You Page momentum with instant video views, likes, shares, comments, and followers. Flexible drip-feed pacing keeps growth looking natural across short-form campaigns.',
    cta: 'Our TikTok Service',
  },
  {
    id: 'telegram',
    name: 'Telegram',
    label: 'Telegram',
    icon: telegramIcon,
    title: 'Best SMM Panel for Telegram',
    description:
      'Grow active Telegram channels and community groups with non-drop members, post views, and emoji reactions. Trusted by crypto communities, signal groups, and digital publishers worldwide.',
    cta: 'Our Telegram Service',
  },
  {
    id: 'spotify',
    name: 'Spotify',
    label: 'Spotify',
    icon: spotifyIcon,
    title: 'Best SMM Panel for Spotify',
    description:
      'Give your tracks and podcasts the initial traction they need with country-targeted Spotify plays, monthly listeners, playlist followers, and saves delivered safely from reliable sources.',
    cta: 'Our Spotify Service',
  },
  {
    id: 'soundcloud',
    name: 'Sound Cloud',
    label: 'Sound Cloud',
    icon: soundCloudIcon,
    title: 'Best SMM Panel for Sound Cloud',
    description:
      'Reach more listeners on SoundCloud with genuine-looking track plays, reposts, likes, and followers. Built for independent artists, producers, and labels launching new releases.',
    cta: 'Our Sound Cloud Service',
  },
  {
    id: 'threads',
    name: 'Threads',
    label: 'Threads',
    icon: threadsIcon,
    title: 'Best SMM Panel for Threads',
    description:
      'Stand out early on Threads with fast followers, likes, reposts, and conversation replies. Maintain consistent engagement across your connected Meta social presence.',
    cta: 'Our Threads Service',
  },
  {
    id: 'discord',
    name: 'Discord',
    label: 'Discord',
    icon: discordIcon,
    title: 'Best SMM Panel for Discord',
    description:
      'Build vibrant Discord servers with online and offline members, server boosts, and community activity packages. Ideal for gaming clans, SaaS communities, and creator clubs.',
    cta: 'Our Discord Service',
  },
  {
    id: 'traffic',
    name: 'Traffic',
    label: 'Traffic',
    icon: trafficIcon,
    title: 'Best SMM Panel for Website Traffic',
    description:
      'Drive geo-targeted website visitors from search engines, social referrals, and direct sources across 20+ countries. Customize daily volume, bounce rate behavior, and campaign duration.',
    cta: 'Our Traffic Service',
  },
  {
    id: 'shopee',
    name: 'Shopee',
    label: 'Shopee',
    icon: shopeeIcon,
    title: 'Best SMM Panel for Shopee',
    description:
      'Improve store trust and product ranking on Shopee with shop followers, product likes, and storefront visibility packages tailored for Southeast Asian e-commerce sellers.',
    cta: 'Our Shopee Service',
  },
];

export default function Services({ onOpenModal }) {
  const [activeId, setActiveId] = useState('facebook');
  const activePlatform = PLATFORMS.find((p) => p.id === activeId) || PLATFORMS[0];

  return (
    <section id="services" className="relative overflow-hidden bg-black pt-20 pb-12 lg:pt-24 lg:pb-14">
      {/* Subtle dark floral background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={bgFloralPattern}
          alt=""
          className="h-full w-full object-cover opacity-55 mix-blend-lighten"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/45 to-black" />
      </div>

      <div className="container-main relative z-10">
        <SectionHeader
          badge="SMM Panel Services"
          title={
            <>
              Our Affordable <span className="text-[#ff7a2a]">SMM Panel Services</span> for Your Brand
              Success
            </>
          }
          subtitle="Our social media marketing panel services cover every major platform at prices starting at $0.01. Resellers, creators, and businesses use our panel to grow their follower base, increase engagement, and drive conversions without overspending on social media marketing."
        />

        {/* 13 Platform Filter Tabs */}
        <div
          className="mx-auto mt-12 flex max-w-[1160px] flex-wrap items-center justify-center gap-3 sm:gap-4"
          role="tablist"
          aria-label="Social media platforms"
        >
          {PLATFORMS.map((platform) => {
            const isActive = platform.id === activeId;
            return (
              <button
                key={platform.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(platform.id)}
                className={`inline-flex items-center gap-2.5 rounded-[10px] px-4 py-2.5 text-[13.5px] font-medium transition-all duration-200 cursor-pointer sm:min-w-[144px] sm:justify-center ${
                  isActive
                    ? 'btn-primary-gradient text-white'
                    : 'border border-[#d8945c]/30 bg-[#141110]/90 text-white/85 hover:border-[#ff7a2a]/70 hover:text-white'
                }`}
              >
                <img src={platform.icon} alt="" className="h-5 w-5 shrink-0 object-contain" />
                <span>{platform.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Platform Detail Card */}
        <div className="mt-10 rounded-[20px] border border-[#d8945c]/35 bg-[#121010]/85 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.7)] backdrop-blur-sm sm:p-10 lg:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePlatform.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
            >
              <div className="relative flex justify-center lg:col-span-6">
                <img
                  src={smmShowcaseIllustration}
                  alt={activePlatform.title}
                  className="w-full max-w-[500px] h-auto select-none drop-shadow-[0_18px_36px_rgba(0,0,0,0.65)]"
                />
                {activePlatform.id !== 'facebook' && (
                  <div className="absolute right-4 top-3 flex items-center gap-2 rounded-full border border-[#ff7a2a]/50 bg-black/85 px-3.5 py-1.5 shadow-lg backdrop-blur-md">
                    <img src={activePlatform.icon} alt="" className="h-5 w-5 object-contain" />
                    <span className="font-mono text-xs font-semibold text-white">
                      {activePlatform.name}
                    </span>
                  </div>
                )}
              </div>

              <div className="lg:col-span-6">
                <h3 className="text-[22px] font-bold text-[#ff7a2a] sm:text-[26px]">
                  {activePlatform.title}
                </h3>
                <p className="mt-4 text-[14.5px] leading-[1.7] text-white/75 sm:text-[15.5px]">
                  {activePlatform.description}
                </p>
                <div className="mt-7">
                  <Button
                    icon={ArrowUpRight}
                    iconPosition="right"
                    onClick={() => onOpenModal({ type: 'signup' })}
                  >
                    {activePlatform.cta}
                  </Button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-12 flex justify-center">
          <Button
            icon={ArrowUpRight}
            iconPosition="right"
            onClick={() => onOpenModal({ type: 'signup' })}
          >
            View More Services &amp; Prices
          </Button>
        </div>
      </div>

      <div className="section-divider mt-20" />
    </section>
  );
}
