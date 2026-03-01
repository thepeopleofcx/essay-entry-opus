'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function SectionDivider() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <div ref={ref} className="my-24 flex items-center justify-center gap-0">
      {/* Left arm */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="origin-right h-px flex-1 max-w-[200px]"
        style={{
          background: 'linear-gradient(to left, rgba(201,165,92,0.35), transparent)',
        }}
      />

      {/* Central diamond ornament */}
      <motion.div
        initial={{ opacity: 0, scale: 0, rotate: 45 }}
        animate={isInView ? { opacity: 1, scale: 1, rotate: 45 } : {}}
        transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="mx-4 flex items-center justify-center"
      >
        <div
          className="w-2.5 h-2.5 border border-gold/50"
          style={{
            transform: 'rotate(45deg)',
            boxShadow: '0 0 8px rgba(201,165,92,0.3)',
          }}
        />
      </motion.div>

      {/* Tiny flanking dots */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.4, delay: 0.8 }}
        className="flex gap-2.5 items-center absolute"
        style={{ marginTop: 0 }}
      >
        <div className="w-1 h-1 rounded-full bg-gold/30" style={{ transform: 'translateX(-22px)' }} />
        <div className="w-1 h-1 rounded-full bg-gold/30" style={{ transform: 'translateX(22px)' }} />
      </motion.div>

      {/* Right arm */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="origin-left h-px flex-1 max-w-[200px]"
        style={{
          background: 'linear-gradient(to right, rgba(201,165,92,0.35), transparent)',
        }}
      />
    </div>
  );
}
