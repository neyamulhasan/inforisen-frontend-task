import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Lock, Mail, MessageSquare, User, X } from 'lucide-react';
import Button from './Button';

export default function ActionModal({ modal, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', password: '', message: '' });

  useEffect(() => {
    setSubmitted(false);
    setFormState({ name: '', email: '', password: '', message: '' });
  }, [modal]);

  useEffect(() => {
    if (!modal) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modal, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {modal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[500px] overflow-hidden rounded-2xl border border-[#ff7a2a]/40 bg-[#121010] p-6 sm:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="absolute right-4 top-4 rounded-lg border border-white/10 bg-white/5 p-2 text-white/70 transition hover:border-[#ff7a2a]/50 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {modal.type === 'blog' ? (
              <div>
                <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#ff7a2a]">
                  {modal.post.category}
                </span>
                <p className="mt-3 text-xs font-medium text-[#ff7a2a]">{modal.post.date}</p>
                <h3 id="modal-title" className="mt-2 font-mono text-xl font-semibold text-white">
                  {modal.post.title}
                </h3>
                <img
                  src={modal.post.image}
                  alt={modal.post.title}
                  className="mt-4 h-44 w-full rounded-xl object-cover"
                />
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-white/75">
                  <p>{modal.post.fullText}</p>
                  <p>
                    With Inforisen&apos;s wholesale SMM dashboard, creators, resellers, and agencies can monitor
                    real-time order status, configure drip-feed delivery, and access 4,562+ services across 12
                    platforms starting at $0.01/1K.
                  </p>
                </div>
                <div className="mt-6 flex justify-end">
                  <Button onClick={onClose}>Close Article</Button>
                </div>
              </div>
            ) : submitted ? (
              <div className="py-6 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#ff7a2a]" />
                <h3 id="modal-title" className="mt-4 font-mono text-xl font-semibold text-white">
                  {modal.type === 'signin'
                    ? 'Welcome Back!'
                    : modal.type === 'signup'
                      ? 'Account Request Ready'
                      : 'Message Received'}
                </h3>
                <p className="mt-2 text-sm text-white/70">
                  {modal.type === 'contact'
                    ? 'Our 24/7 Telegram & support team responds within 5 minutes.'
                    : 'Your Inforisen demo session is active. Explore services, API, and payment methods below.'}
                </p>
                <Button onClick={onClose} className="mt-6">
                  Continue Exploring
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <span className="inline-block rounded border border-[#ff7a2a]/40 bg-[#231f20] px-3 py-1 font-mono text-xs text-[#ff8d44]">
                    Inforisen Portal
                  </span>
                  <h3 id="modal-title" className="mt-3 font-mono text-2xl font-semibold text-white">
                    {modal.type === 'signin'
                      ? 'Sign In to Panel'
                      : modal.type === 'signup'
                        ? 'Create Your Account'
                        : 'Get In Touch'}
                  </h3>
                  <p className="mt-1 text-sm text-white/65">
                    {modal.type === 'contact'
                      ? 'Have questions about bulk pricing, API, or Child Panels? Send us a quick message.'
                      : 'Deposit $100 and receive an instant 5% bonus across all 4,562+ SMM services.'}
                  </p>
                </div>

                {modal.type !== 'signin' && (
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-white/75">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-3 h-4 w-4 text-white/40" />
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                        placeholder="Alex Morgan"
                        className="w-full rounded-lg border border-white/15 bg-black/70 py-2.5 pl-10 pr-3 text-sm text-white placeholder:text-white/35 focus:border-[#ff7a2a] focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-white/75">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-3 h-4 w-4 text-white/40" />
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-white/15 bg-black/70 py-2.5 pl-10 pr-3 text-sm text-white placeholder:text-white/35 focus:border-[#ff7a2a] focus:outline-none"
                    />
                  </div>
                </div>

                {modal.type !== 'contact' ? (
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-white/75">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3.5 top-3 h-4 w-4 text-white/40" />
                      <input
                        type="password"
                        required
                        minLength={6}
                        value={formState.password}
                        onChange={(e) => setFormState((s) => ({ ...s, password: e.target.value }))}
                        placeholder="••••••••"
                        className="w-full rounded-lg border border-white/15 bg-black/70 py-2.5 pl-10 pr-3 text-sm text-white placeholder:text-white/35 focus:border-[#ff7a2a] focus:outline-none"
                      />
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-white/75">Message</label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3.5 top-3 h-4 w-4 text-white/40" />
                      <textarea
                        rows={3}
                        required
                        value={formState.message}
                        onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                        placeholder="Tell us about your campaign or reseller needs..."
                        className="w-full rounded-lg border border-white/15 bg-black/70 py-2.5 pl-10 pr-3 text-sm text-white placeholder:text-white/35 focus:border-[#ff7a2a] focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                <Button type="submit" className="w-full mt-2">
                  {modal.type === 'signin'
                    ? 'Sign In Now'
                    : modal.type === 'signup'
                      ? 'Create An Account'
                      : 'Send Message'}
                </Button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
