'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { bookFontVariables } from './fonts';
import s from './EditorialBook.module.css';

/**
 * Đưa hộp thoại (lightbox, VR360) ra ngoài cây DOM của cuốn sách để `position: fixed`
 * không bị ảnh hưởng bởi transform của hiệu ứng cuộn, nhưng vẫn giữ font/biến màu của sách.
 * isolation: auto để z-index của hộp thoại so được với thanh menu (.book đặt isolate).
 */
export default function BookPortal({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return createPortal(
    <div className={`${s.book} ${bookFontVariables}`} style={{ background: 'transparent', isolation: 'auto' }}>
      {children}
    </div>,
    document.body,
  );
}
