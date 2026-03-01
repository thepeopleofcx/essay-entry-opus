'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const readings = [
  {
    author: 'David Graeber',
    title: 'Bullshit Jobs: A Theory',
    meta: 'Simon & Schuster, 2018',
  },
  {
    author: 'David Autor',
    title: "Why Are There Still So Many Jobs?",
    meta: 'Journal of Economic Perspectives, 2015',
  },
  {
    author: 'Acemoglu & Restrepo',
    title: 'Automation and New Tasks',
    meta: 'Journal of Economic Perspectives, 2019',
  },
  {
    author: 'Brynjolfsson, Li, Raymond',
    title: 'Generative AI at Work',
    meta: 'Quarterly Journal of Economics, 2025',
  },
  {
    author: 'Card, Kluve, Weber',
    title: "What Works? — Meta-analysis of Labor Market Programs",
    meta: 'NBER Working Paper',
  },
  {
    author: 'William Baumol',
    title: 'The Cost Disease',
    meta: 'Yale University Press, 2012',
  },
  {
    author: 'Stanford HAI',
    title: 'AI Index 2025',
    meta: 'Stanford University',
  },
  {
    author: 'IMF',
    title: 'Gen-AI: Artificial Intelligence and the Future of Work',
    meta: 'Staff Discussion Note, 2024',
  },
  {
    author: 'OECD',
    title: 'The Effects of Generative AI on Productivity, Innovation, and Entrepreneurship',
    meta: '2025',
  },
];

export default function FurtherReading() {
  const headerRef = useRef(null);
  const isInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section className="py-20">
      {/* Header */}
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="mb-12"
      >
        <div className="flex items-center gap-4 mb-6">
          <div className="h-px flex-1 bg-gradient-to-r from-gold/30 to-transparent max-w-[80px]" />
          <span className="font-inter text-[10px] tracking-[0.35em] uppercase text-gold/50">
            Sources &amp; Further Reading
          </span>
        </div>
        <h2 className="font-cormorant text-3xl md:text-4xl text-cream font-light">
          Go Deeper
        </h2>
      </motion.div>

      {/* Reading list */}
      <ol className="space-y-0">
        {readings.map((reading, index) => (
          <ReadingItem key={index} reading={reading} index={index} />
        ))}
      </ol>

      {/* Disclaimer */}
      <DisclaimerBlock />
    </section>
  );
}

function ReadingItem({ reading, index }: { reading: typeof readings[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.li
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex gap-6 py-5 border-b border-gold/[0.08] items-baseline hover:border-gold/25 transition-colors duration-500"
    >
      {/* Number */}
      <span className="font-cormorant text-sm text-gold/30 group-hover:text-gold/60 transition-colors duration-500 flex-shrink-0 w-6 text-right">
        {String(index + 1).padStart(2, '0')}
      </span>

      {/* Content */}
      <div className="flex-1">
        <p className="font-cormorant text-lg text-cream/85 group-hover:text-cream transition-colors duration-300 leading-snug">
          {reading.title}
        </p>
        <p className="font-inter text-xs text-cream/40 mt-1 tracking-wide">
          {reading.author}
          <span className="mx-2 text-gold/20">·</span>
          {reading.meta}
        </p>
      </div>

      {/* Hover indicator */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-gold/0 group-hover:bg-gold/40 transition-colors duration-500" />
    </motion.li>
  );
}

function DisclaimerBlock() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  return (
    <motion.p
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="text-cream/35 text-xs mt-10 italic font-inter leading-relaxed border-t border-gold/[0.08] pt-8"
    >
      The authors are cofounders of a cultural technology company operating in multiple U.S. cities.
      This essay reflects personal experiences and opinions, and is not investment advice.
    </motion.p>
  );
}
