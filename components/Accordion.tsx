'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

interface AccordionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export default function Accordion({ title, children, defaultOpen = false }: AccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div
      className="border border-gold/[0.12] rounded-lg overflow-hidden mb-4 transition-colors duration-500 hover:border-gold/[0.22]"
      style={{
        background: 'rgba(13,11,8,0.6)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}
    >
      {/* Trigger */}
      <button
        onClick={() => setIsOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-4 px-7 py-5 text-left group"
        aria-expanded={isOpen}
      >
        <span className="font-cormorant text-xl md:text-2xl text-cream/80 group-hover:text-cream transition-colors duration-300 font-light leading-tight">
          {title}
        </span>

        {/* Animated plus/minus */}
        <div className="flex-shrink-0 relative w-5 h-5">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-4 h-px bg-gold/50 group-hover:bg-gold transition-colors duration-300" />
          </div>
          <motion.div
            animate={{ rotate: isOpen ? 90 : 0, opacity: isOpen ? 0 : 1 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="w-px h-4 bg-gold/50 group-hover:bg-gold transition-colors duration-300" />
          </motion.div>
        </div>
      </button>

      {/* Content */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="px-7 pb-7 pt-2">
              {/* Top hairline inside panel */}
              <div className="h-px bg-gold/[0.08] mb-6" />
              <div className="essay-body">
                {children}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
