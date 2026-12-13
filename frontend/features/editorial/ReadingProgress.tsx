'use client';

import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

/** Vạch tiến độ đọc mảnh màu vàng đồng ở mép trên màn hình. */
export default function ReadingProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-[#D4AA59]"
      style={{ scaleX: reduce ? scrollYProgress : smooth }}
    />
  );
}
