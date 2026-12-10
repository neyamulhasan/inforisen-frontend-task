import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';

export default function AccordionList({ items, defaultOpenIndex = 0 }) {
  const [openIndex, setOpenIndex] = useState(defaultOpenIndex);

  const toggle = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <div className="w-full space-y-1">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className={`transition-all duration-300 ${
              isOpen
                ? 'rounded-[12px] bg-[#ee5814] px-6 py-5 shadow-[0_12px_36px_rgba(238,88,20,0.3)]'
                : 'border-b border-[#ff7a2a]/20 px-4 py-4 sm:px-6'
            }`}
          >
            <button
              type="button"
              onClick={() => toggle(idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
            >
              <span
                className={`text-[15px] font-semibold leading-snug sm:text-[17px] ${
                  isOpen ? 'text-white' : 'text-white/95 hover:text-[#ff8d44]'
                }`}
              >
                {item.question}
              </span>

              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-[5px] transition-colors ${
                  isOpen
                    ? 'bg-white text-[#ee5814]'
                    : 'bg-[#ff7a2a] text-black hover:bg-[#ff944d]'
                }`}
              >
                {isOpen ? <Minus className="h-3.5 w-3.5 stroke-[2.6]" /> : <Plus className="h-3.5 w-3.5 stroke-[2.6]" />}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24 }}
                  className="overflow-hidden"
                >
                  <p className="mt-3 pr-8 text-[13.5px] leading-[1.68] text-white/95 sm:text-[14px]">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
