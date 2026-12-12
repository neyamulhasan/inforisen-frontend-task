import iconFacebook from '../assets/icons/icon-3d-facebook.png';
import iconInstagram from '../assets/icons/icon-3d-instagram.png';
import iconLinkedin from '../assets/icons/icon-3d-linkedin.png';
import iconTelegram from '../assets/icons/icon-3d-telegram.png';
import iconTiktok from '../assets/icons/icon-3d-tiktok.png';
import iconTwitter from '../assets/icons/icon-3d-x-twitter.png';

const SOCIAL_LINKS = [
  { name: 'Facebook', icon: iconFacebook, href: '#services' },
  { name: 'Instagram', icon: iconInstagram, href: '#services' },
  { name: 'LinkedIn', icon: iconLinkedin, href: '#services' },
  { name: 'X (Twitter)', icon: iconTwitter, href: '#services' },
  { name: 'TikTok', icon: iconTiktok, href: '#services' },
  { name: 'Telegram', icon: iconTelegram, href: '#services' },
];

const FOOTER_COLUMNS = [
  {
    heading: 'Quick Links',
    links: [
      { label: 'Home', href: '#hero' },
      { label: 'Services', href: '#services' },
      { label: 'Sign Up', action: 'signup' },
    ],
  },
  {
    heading: 'Help',
    links: [
      { label: 'API', href: '#features' },
      { label: 'Payment Method', href: '#payment-methods' },
      { label: 'Blog', href: '#blog' },
      { label: 'Tutorial Video', href: '#how-it-works' },
    ],
  },
  {
    heading: 'Our Services',
    links: [
      { label: 'Facebook SMM Panel', href: '#services' },
      { label: 'Youtube SMM Channel', href: '#services' },
      { label: 'TikTok SMM Channel', href: '#services' },
      { label: 'X(Twitter) SMM Channel', href: '#services' },
      { label: 'Telegram SMM Channel', href: '#services' },
      { label: 'Spotify SMM Channel', href: '#services' },
    ],
  },
  {
    heading: 'Service Area',
    links: [
      { label: 'SMM Panel BD', href: '#countries' },
      { label: 'SMM Panel UK', href: '#countries' },
      { label: 'SMM Panel India', href: '#countries' },
      { label: 'SMM Panel Indonesia', href: '#countries' },
      { label: 'SMM Panel Thailand', href: '#countries' },
      { label: 'SMM Panel Pakistan', href: '#countries' },
    ],
  },
];

export default function Footer({ onOpenModal }) {
  return (
    <footer className="relative overflow-hidden bg-black pt-14">
      <div className="container-main relative z-10">
        {/* Top Row: Outlined Wordmark + Tagline | Social Icons */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-[380px]">
            <a
              href="#hero"
              className="inline-block font-sans text-[42px] font-extrabold leading-none tracking-tight text-outline-footer-logo sm:text-[50px]"
            >
              Inforisen
            </a>
            <p className="mt-4 text-[12.5px] leading-[1.65] text-white/70">
              We are the World&apos;s best and cheapest wholesale SMM Panel services provider. All of our
              panels are cost-effective and genuine, with no bots or fake content.
            </p>
          </div>

          <div>
            <p className="text-[13px] font-medium text-[#ff7a2a]">Follow Us On Social Media</p>
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  aria-label={item.name}
                  title={item.name}
                  className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-[#d8945c]/30 bg-[#151210] p-2 transition hover:-translate-y-0.5 hover:border-[#ff7a2a]/80"
                >
                  <img src={item.icon} alt="" className="h-6 w-6 object-contain" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Horizontal Divider */}
        <div className="my-10 h-px w-full bg-[#ff7a2a]/35" />

        {/* 5-Column Directory */}
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
          <div className="col-span-2 sm:col-span-1 space-y-5">
            <div>
              <h4 className="text-[13.5px] font-semibold text-[#ff7a2a]">Address</h4>
              <p className="mt-2.5 text-[12.5px] leading-[1.65] text-white/75">
                Daffodil Smart City, Birulia, Savar, Dhaka-1216, Bangladesh
              </p>
            </div>
            <div>
              <h4 className="text-[13.5px] font-semibold text-[#ff7a2a]">Email</h4>
              <a
                href="mailto:info@dummy.com"
                className="mt-2 inline-block text-[12.5px] text-white/75 transition hover:text-[#ff7a2a]"
              >
                info@dummy.com
              </a>
            </div>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h4 className="text-[13.5px] font-semibold text-[#ff7a2a]">{col.heading}</h4>
              <ul className="mt-3 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.action ? (
                      <button
                        type="button"
                        onClick={() => onOpenModal({ type: link.action })}
                        className="text-[12.5px] text-white/75 transition hover:text-[#ff7a2a] cursor-pointer"
                      >
                        {link.label}
                      </button>
                    ) : (
                      <a
                        href={link.href}
                        className="text-[12.5px] text-white/75 transition hover:text-[#ff7a2a]"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Copyright Row */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 text-[12px] text-white/60 sm:flex-row sm:items-center">
          <p>
            © Copyright 2026 inforisen | Owned and Operated by IT ORM | Trade License
            (TRAD/CHTG/001212/2025)
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenModal({ type: 'contact' })}
              className="transition hover:text-white cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenModal({ type: 'contact' })}
              className="transition hover:text-white cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>

      {/* Giant Bottom Horizon Watermark */}
      <div
        className="relative mt-10 flex h-[200px] w-full items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_top,rgba(56,28,11,0.52)_0%,transparent_70%)] sm:h-[260px] lg:h-[290px]"
        aria-hidden="true"
      >
        {/* Warm central sunrise glow */}
        <div className="absolute -bottom-8 left-1/2 h-52 w-[620px] -translate-x-1/2 rounded-full bg-[#ff8c38]/32 blur-[85px]" />

        <span className="select-none font-sans text-[62px] font-extrabold leading-none tracking-tight text-outline-inforisen drop-shadow-[0_0_24px_rgba(255,140,56,0.35)] sm:text-[136px] lg:text-[200px]">
          Inforisen
        </span>

        {/* Horizontal glass-shutter horizon bars across bottom half */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] border-t border-white/15 bg-black/55 backdrop-blur-[3px]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(255,220,185,0.68)_0%,rgba(255,140,56,0.28)_38%,transparent_72%)]" />
          <div className="relative grid h-full grid-rows-5">
            {[0, 1, 2, 3, 4].map((row) => (
              <div key={row} className="border-b border-white/[0.09]" />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
