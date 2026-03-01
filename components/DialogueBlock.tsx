'use client';

import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface DialogueBlockProps {
  speaker: 'william' | 'mary';
  children: React.ReactNode;
}

export default function DialogueBlock({ speaker, children }: DialogueBlockProps) {
  const isWilliam = speaker === 'william';
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isWilliam ? -40 : 40 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={`my-10 flex gap-5 md:gap-8 items-start ${isWilliam ? '' : 'flex-row-reverse'}`}
    >
      {/* Portrait column */}
      <div className="flex-shrink-0 flex flex-col items-center gap-3 pt-1">
        <div
          className="relative w-14 h-14 md:w-16 md:h-16 rounded-full overflow-hidden"
          style={{
            boxShadow: '0 0 0 1px rgba(201,165,92,0.25), 0 0 20px rgba(201,165,92,0.1)',
          }}
        >
          <Image
            src={`/images/${speaker}.jpg`}
            alt={isWilliam ? 'William' : 'Mary'}
            fill
            className="object-cover"
            style={{ filter: 'invert(1) brightness(0.9) sepia(0.25) hue-rotate(10deg)' }}
          />
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: isWilliam
                ? 'radial-gradient(circle at 30% 30%, rgba(201,165,92,0.12) 0%, transparent 70%)'
                : 'radial-gradient(circle at 70% 30%, rgba(201,165,92,0.12) 0%, transparent 70%)',
            }}
          />
        </div>

        {/* Vertical name label */}
        <span
          className="font-cormorant text-[9px] tracking-[0.3em] uppercase text-gold/50 hidden md:block"
          style={{ writingMode: 'vertical-rl', textOrientation: 'mixed', transform: 'rotate(180deg)' }}
        >
          {isWilliam ? 'William' : 'Mary'}
        </span>
      </div>

      {/* Speech bubble */}
      <div className="flex-1">
        {/* Mobile name */}
        <div className={`flex items-center gap-2 mb-3 ${isWilliam ? '' : 'justify-end'}`}>
          <div className="h-px w-5 bg-gold/30" />
          <span className="font-cormorant text-[10px] tracking-[0.25em] uppercase text-gold/60 md:hidden">
            {isWilliam ? 'William' : 'Mary'}
          </span>
        </div>

        <div
          className="relative p-6 md:p-8 essay-body"
          style={{
            borderRadius: isWilliam ? '0 12px 12px 12px' : '12px 0 12px 12px',
            background: 'rgba(13,11,8,0.8)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid rgba(201,165,92,0.11)',
            boxShadow: '0 8px 48px rgba(0,0,0,0.5), inset 0 1px 0 rgba(201,165,92,0.05)',
          }}
        >
          {/* Large quotation mark decoration */}
          <div
            aria-hidden
            className={`absolute pointer-events-none select-none font-cormorant font-light leading-none text-gold/10 ${
              isWilliam ? 'top-2 left-4' : 'bottom-2 right-4'
            }`}
            style={{ fontSize: 'clamp(5rem, 10vw, 8rem)' }}
          >
            {isWilliam ? '\u201C' : '\u201D'}
          </div>

          <div className="relative z-10">
            {children}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
