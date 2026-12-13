'use client';

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Khoảng dịch chuyển dọc (px) khi xuất hiện. */
  y?: number;
  as?: 'div' | 'li' | 'figure';
}

/** Hiện nội dung nhẹ nhàng khi cuộn tới. Tắt hoàn toàn khi người dùng bật "giảm chuyển động". */
export default function Reveal({ children, className, delay = 0, y = 18, as = 'div' }: RevealProps) {
  const reduce = useReducedMotion();
  const Tag = motion[as];

  if (reduce) {
    const Plain = as;
    return <Plain className={className}>{children}</Plain>;
  }

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.8, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </Tag>
  );
}
