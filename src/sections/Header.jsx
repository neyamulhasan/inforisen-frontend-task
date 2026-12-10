import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Lock, Menu, X } from 'lucide-react';
import toggleDesertImg from '../assets/icons/theme-toggle-desert.png';

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Service', href: '#services' },
  { label: 'API', href: '#features' },
  { label: 'About Us', href: '#story' },
  { label: 'Contact Us', href: '#faq' },
  { label: 'Blog', href: '#blog' },
];

export default function Header({ onOpenModal, warmGlow, onToggleGlow }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-white/[0.06] bg-black/85 backdrop-blur-md">
      <div className="container-main flex h-[72px] items-center justify-between">
        <a
          href="#hero"
          className="font-sans text-[22px] font-extrabold tracking-tight text-white transition hover:text-[#ff7a2a]"
        >
          Inforisen
        </a>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[14px] font-medium text-white/85 transition-colors hover:text-[#ff7a2a]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4 sm:gap-5">
          <button
            type="button"
            onClick={() => onOpenModal({ type: 'signup' })}
            className="hidden sm:inline-flex items-center gap-2 text-[14px] font-semibold text-white transition-colors hover:text-[#ff7a2a] cursor-pointer"
          >
            <Lock className="h-4 w-4 text-white/90" />
            <span>Sign Up</span>
          </button>

          <button
            type="button"
            onClick={onToggleGlow}
            aria-label="Toggle ambient glow intensity"
            title={warmGlow ? 'Switch to standard dark mode' : 'Boost warm solar ambient glow'}
            className={`relative flex h-[28px] w-[54px] items-center overflow-hidden rounded-full border transition-all duration-300 cursor-pointer ${
              warmGlow
                ? 'border-[#ffb56b] shadow-[0_0_16px_rgba(255,140,40,0.65)]'
                : 'border-[#ff9642]/45 shadow-[0_0_10px_rgba(255,122,42,0.28)]'
            }`}
          >
            <img
              src={toggleDesertImg}
              alt=""
              className={`h-full w-full object-cover transition-transform duration-300 ${
                warmGlow ? 'scale-110 brightness-110' : 'scale-100'
              }`}
            />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden items-center justify-center rounded-lg border border-white/15 bg-white/5 p-2 text-white transition hover:border-[#ff7a2a]/60 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/10 bg-[#0b0908]/98 lg:hidden"
          >
            <div className="container-main flex flex-col gap-3 py-5">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-[15px] font-medium text-white/85 transition hover:bg-white/5 hover:text-[#ff7a2a]"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-2 flex gap-3 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenModal({ type: 'signin' });
                  }}
                  className="btn-primary-gradient flex-1 rounded-lg py-2.5 text-sm font-semibold text-white cursor-pointer"
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenModal({ type: 'signup' });
                  }}
                  className="btn-outline-warm flex-1 rounded-lg py-2.5 text-sm font-semibold text-[#ff8e47] cursor-pointer"
                >
                  Sign Up
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
