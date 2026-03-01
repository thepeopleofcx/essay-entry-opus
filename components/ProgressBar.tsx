'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

export default function ProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });

  return (
    <>
      {/* Gold progress line */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] origin-left z-50 pointer-events-none"
        style={{
          scaleX,
          background: 'linear-gradient(90deg, #A8824A 0%, #DEC07A 45%, #C9A55C 70%, #DEC07A 100%)',
          backgroundSize: '200% 100%',
          boxShadow: '0 0 8px rgba(201,165,92,0.5), 0 0 20px rgba(201,165,92,0.2)',
        }}
      />
      {/* Glowing dot at the tip */}
      <motion.div
        className="fixed top-0 right-0 w-1 h-[2px] z-50 pointer-events-none"
        style={{
          scaleX,
          transformOrigin: 'right',
          background: 'rgba(222,192,122,0.9)',
          boxShadow: '0 0 6px 2px rgba(222,192,122,0.6)',
        }}
      />
    </>
  );
}
