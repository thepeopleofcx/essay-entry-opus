'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const titleWords = ['WHAT', 'IF', 'IT', 'ALL', 'GOES', 'RIGHT?'];

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const scrollToContent = () => {
    const el = document.getElementById('essay-start');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={containerRef}
      className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden"
    >
      {/* Multi-layer background */}
      <div className="absolute inset-0 bg-[#070604]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(201,165,92,0.08),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_50%_at_50%_110%,rgba(201,165,92,0.05),transparent)]" />

      {/* Decorative arcs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg className="absolute top-0 left-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="arcGrad" cx="50%" cy="50%">
              <stop offset="0%" stopColor="#C9A55C" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#C9A55C" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="50%" cy="0" rx="45%" ry="40%" fill="none" stroke="rgba(201,165,92,0.06)" strokeWidth="1" />
          <ellipse cx="50%" cy="0" rx="65%" ry="60%" fill="none" stroke="rgba(201,165,92,0.04)" strokeWidth="1" />
          <ellipse cx="50%" cy="0" rx="85%" ry="80%" fill="none" stroke="rgba(201,165,92,0.025)" strokeWidth="1" />
        </svg>
      </div>

      {/* Floating particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-gold/20 pointer-events-none"
          style={{
            width: Math.random() * 3 + 1,
            height: Math.random() * 3 + 1,
            left: `${10 + Math.random() * 80}%`,
            top: `${10 + Math.random() * 80}%`,
          }}
          animate={{
            y: [-20, 20, -20],
            opacity: [0.1, 0.5, 0.1],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 4 + Math.random() * 6,
            repeat: Infinity,
            delay: Math.random() * 4,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Main content with parallax */}
      <motion.div style={{ y, opacity }} className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        {/* Overline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 flex items-center justify-center gap-4"
        >
          <div className="h-px w-12 bg-gold/40" />
          <span className="font-inter text-xs tracking-[0.35em] uppercase text-gold/70">
            A Front-Line Dispatch
          </span>
          <div className="h-px w-12 bg-gold/40" />
        </motion.div>

        {/* Animated title — word by word */}
        <h1 className="font-cormorant font-light leading-none mb-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[clamp(3.5rem,10vw,9.5rem)]">
          {titleWords.map((word, i) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 60, rotateX: -20 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{
                duration: 1,
                delay: 0.5 + i * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={
                word === 'RIGHT?'
                  ? 'gold-gradient-text animate-shimmer'
                  : 'text-cream'
              }
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
          className="font-inter text-base md:text-lg text-cream/60 tracking-[0.08em] mb-5 uppercase font-light"
        >
          from deep within the AI transition
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="font-cormorant text-xl md:text-2xl text-gold italic tracking-wide"
        >
          by William &amp; Mary
        </motion.p>

        {/* Gold line accent */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.5, delay: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 mx-auto h-px w-64 bg-gradient-to-r from-transparent via-gold/50 to-transparent"
        />
      </motion.div>

      {/* Scroll cue */}
      <motion.button
        onClick={scrollToContent}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.4 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer group"
        aria-label="Scroll to essay"
      >
        <span className="font-inter text-[10px] tracking-[0.3em] uppercase text-gold/40 group-hover:text-gold/80 transition-colors duration-500">
          Read
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-12 bg-gradient-to-b from-gold/50 to-transparent"
        />
      </motion.button>
    </section>
  );
}
