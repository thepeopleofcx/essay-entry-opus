'use client';

import { motion, useMotionValue, useTransform, animate, useInView } from 'framer-motion';
import { useEffect, useRef } from 'react';

interface StatCalloutProps {
  number: string;
  label: string;
  suffix?: string;
}

export default function StatCallout({ number, label, suffix = '' }: StatCalloutProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const numericValue = parseFloat(number.replace(/[^0-9.]/g, ''));
  const prefix = number.match(/^[^0-9]*/)?.[0] ?? '';
  const numberSuffix = number.match(/[^0-9.]*$/)?.[0] ?? suffix;

  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v).toString());

  useEffect(() => {
    if (isInView && !isNaN(numericValue)) {
      const controls = animate(count, numericValue, {
        duration: 2.2,
        ease: [0.16, 1, 0.3, 1],
      });
      return controls.stop;
    }
  }, [isInView, numericValue, count]);

  return (
    <div ref={ref} className="full-bleed relative overflow-hidden my-20">
      {/* Background */}
      <div className="absolute inset-0 bg-[#070604]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_80%_at_50%_50%,rgba(201,165,92,0.07),transparent)]" />
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to right, rgba(201,165,92,0.04) 0%, transparent 20%, transparent 80%, rgba(201,165,92,0.04) 100%)',
        }}
      />

      {/* Hairline borders */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="relative z-10 py-20 md:py-28 text-center px-6">
        {/* Giant animated number */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-cormorant font-light leading-none mb-6 gold-gradient-text animate-shimmer"
          style={{ fontSize: 'clamp(5rem, 20vw, 16rem)' }}
        >
          {prefix}
          {!isNaN(numericValue) ? <motion.span>{rounded}</motion.span> : number}
          {numberSuffix}
        </motion.div>

        {/* Separator */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-6 h-px w-32 bg-gradient-to-r from-transparent via-gold/40 to-transparent"
        />

        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="font-inter text-base md:text-lg text-cream/60 tracking-[0.04em] max-w-lg mx-auto"
        >
          {label}
        </motion.p>
      </div>
    </div>
  );
}
