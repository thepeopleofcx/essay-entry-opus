'use client';

import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';

interface TimelineEra {
  index: number;
  name: string;
  duration: string;
  description: string;
  stat: string;
  statLabel: string;
  color: string;
}

const eras: TimelineEra[] = [
  {
    index: 1,
    name: 'Hunter-Gatherers',
    duration: '~300,000 years',
    description:
      'Foraging, hunting, and occasional warfare. Small bands. No hierarchy beyond kinship. Life was dangerous but rich with leisure by modern standards.',
    stat: '15–20',
    statLabel: 'hours of subsistence work per week',
    color: 'rgba(160,130,80,0.15)',
  },
  {
    index: 2,
    name: 'Agrarian Society',
    duration: '~10,000 years',
    description:
      'Agriculture produced enormous gains in population and cooperation. Cities, writing, law. But also serfdom. 80–90% of people engaged in food production.',
    stat: '80–90%',
    statLabel: 'of the population farming',
    color: 'rgba(100,130,80,0.15)',
  },
  {
    index: 3,
    name: 'Industrial Revolution',
    duration: '~250 years',
    description:
      'Movement into cities and factories. Brutal at first—then transformative. Life expectancy doubled. Working hours fell. The middle class emerged.',
    stat: '32→71',
    statLabel: 'years of average life expectancy',
    color: 'rgba(80,100,160,0.15)',
  },
  {
    index: 4,
    name: 'Knowledge Work',
    duration: '~50–70 years',
    description:
      'Professional, managerial, and clerical work grew from a quarter to three-quarters of employment. Services overtook production. Bullshit jobs proliferated.',
    stat: '77%',
    statLabel: 'of GDP in services',
    color: 'rgba(130,80,160,0.15)',
  },
  {
    index: 5,
    name: 'The Unknown',
    duration: 'Beginning now',
    description:
      'AI-augmented work. The shape is still unclear—but every prior transition proved pessimists wrong. This one might go very, very right.',
    stat: '?',
    statLabel: 'the next chapter is unwritten',
    color: 'rgba(201,165,92,0.15)',
  },
];

export default function Timeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-60px' });
  const [activeEra, setActiveEra] = useState<number | null>(null);

  const { scrollXProgress } = useScroll({ container: scrollRef });
  const lineWidth = useTransform(scrollXProgress, [0, 1], ['0%', '100%']);

  return (
    <section ref={sectionRef} className="py-20 overflow-hidden">
      {/* Header */}
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-8 bg-gold/40" />
            <span className="font-inter text-[10px] tracking-[0.35em] uppercase text-gold/50">
              Part Three
            </span>
          </div>
          <h2 className="font-cormorant text-4xl md:text-5xl text-cream font-light mb-4">
            A Brief History of Work
          </h2>
          <p className="font-inter text-base text-cream/50 max-w-xl leading-relaxed">
            Every era of human labor felt like the natural order—right until it was replaced by the next one.
          </p>
        </motion.div>
      </div>

      {/* Horizontal scroll track */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none bg-gradient-to-r from-dark-bg to-transparent" />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none bg-gradient-to-l from-dark-bg to-transparent" />

        <div
          ref={scrollRef}
          className="horizontal-scroll overflow-x-auto overflow-y-visible flex gap-6 px-[max(24px,calc(50vw-650px))] pb-8 pt-4 cursor-grab active:cursor-grabbing"
          style={{ scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch' }}
        >
          {/* Progress line */}
          <div className="absolute bottom-[3.5rem] left-[max(24px,calc(50vw-650px))] right-[max(24px,calc(50vw-650px))] h-px bg-gold/10 z-0">
            <motion.div
              className="h-full bg-gradient-to-r from-gold/50 to-gold/20"
              style={{ width: lineWidth }}
            />
          </div>

          {eras.map((era, i) => (
            <EraCard
              key={era.name}
              era={era}
              entryDelay={i * 0.1}
              isActive={activeEra === era.index}
              onHover={setActiveEra}
            />
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isHeaderInView ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 0.6 }}
        className="flex items-center justify-center gap-3 mt-4"
      >
        <span className="font-inter text-[10px] tracking-[0.3em] uppercase text-cream/25">
          Scroll to explore
        </span>
        <motion.div
          animate={{ x: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-4 h-px bg-cream/20"
        />
      </motion.div>
    </section>
  );
}

function EraCard({
  era,
  entryDelay,
  isActive,
  onHover,
}: {
  era: TimelineEra;
  entryDelay: number;
  isActive: boolean;
  onHover: (i: number | null) => void;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: entryDelay, ease: [0.16, 1, 0.3, 1] }}
      onHoverStart={() => onHover(era.index)}
      onHoverEnd={() => onHover(null)}
      className="relative flex-shrink-0 w-[320px] md:w-[380px]"
      style={{ scrollSnapAlign: 'start' }}
    >
      <motion.div
        animate={{
          borderColor: isActive ? 'rgba(201,165,92,0.30)' : 'rgba(201,165,92,0.10)',
          boxShadow: isActive
            ? '0 0 40px rgba(201,165,92,0.08), 0 16px 48px rgba(0,0,0,0.4)'
            : '0 8px 32px rgba(0,0,0,0.3)',
        }}
        transition={{ duration: 0.4 }}
        className="h-full rounded-lg overflow-hidden"
        style={{
          background: 'rgba(13,11,8,0.75)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: '1px solid rgba(201,165,92,0.10)',
        }}
      >
        {/* Era color wash */}
        <div
          className="absolute inset-0 opacity-60 pointer-events-none transition-opacity duration-500"
          style={{ background: `radial-gradient(ellipse at 30% 0%, ${era.color}, transparent 70%)` }}
        />

        <div className="relative z-10 p-7">
          {/* Era number */}
          <div className="flex items-center gap-3 mb-6">
            <span
              className="font-cormorant text-[60px] leading-none text-gold/10 font-light select-none"
              aria-hidden
            >
              {era.index}
            </span>
            <div>
              <p className="font-inter text-[9px] tracking-[0.3em] uppercase text-gold/40 mb-1">
                Era {era.index} of 5
              </p>
              <p className="font-cormorant text-xs text-cream/35 italic">{era.duration}</p>
            </div>
          </div>

          {/* Era name */}
          <h3 className="font-cormorant text-2xl md:text-3xl text-cream font-light mb-4 leading-tight">
            {era.name}
          </h3>

          {/* Description */}
          <p className="font-inter text-sm text-cream/55 leading-relaxed mb-8">
            {era.description}
          </p>

          {/* Stat callout */}
          <div className="border-t border-gold/10 pt-5">
            <p
              className="font-cormorant font-light leading-none mb-1"
              style={{
                fontSize: era.stat === '?' ? '3.5rem' : 'clamp(2rem, 5vw, 3rem)',
                color: '#C9A55C',
              }}
            >
              {era.stat}
            </p>
            <p className="font-inter text-[10px] tracking-wide text-cream/35 uppercase">
              {era.statLabel}
            </p>
          </div>
        </div>

        {/* Bottom timeline node */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 rounded-full bg-gold/50 border-2 border-dark-bg" />
      </motion.div>
    </motion.div>
  );
}
