'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { Language } from '@/context/LanguageContext';
import type { EditorialImage } from '@/data/editorial/types';
import { pick, toUiLang } from './i18n';
import BookPortal from './BookPortal';
import s from './EditorialBook.module.css';

const LABELS = {
  vi: { open: 'Phóng to ảnh', close: 'Đóng ảnh', prev: 'Ảnh trước', next: 'Ảnh tiếp theo', viewer: 'Xem ảnh' },
  en: { open: 'Enlarge image', close: 'Close image', prev: 'Previous image', next: 'Next image', viewer: 'Image viewer' },
  ja: { open: '画像を拡大', close: '閉じる', prev: '前の画像', next: '次の画像', viewer: '画像ビューア' },
};

interface GalleryProps {
  images: EditorialImage[];
  language: Language;
  tone?: 'paper' | 'ink';
}

/** Lưới ảnh kiểu catalogue triển lãm + trình xem ảnh phóng to (bàn phím: ←/→/Esc). */
export default function Gallery({ images, language, tone = 'paper' }: GalleryProps) {
  const t = LABELS[toUiLang(language)];
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => {
    setOpen(null);
    triggerRef.current?.focus();
  }, []);
  const step = useCallback(
    (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (open === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, close, step]);

  const captionColor = tone === 'ink' ? 'text-[#FFF9EF]/65' : 'text-[#68432C]';
  const columns = images.length <= 2 ? 'columns-2' : 'columns-2 lg:columns-3';
  const current = open === null ? null : images[open];

  return (
    <>
      <ul className={`${columns} gap-4 sm:gap-6`}>
        {images.map((img, i) => (
          <li key={img.src} className="mb-4 break-inside-avoid sm:mb-6">
            <figure>
              <button
                type="button"
                onClick={(e) => {
                  triggerRef.current = e.currentTarget;
                  setOpen(i);
                }}
                aria-label={`${t.open}: ${pick(img.alt, language)}`}
                className={`${s.figureFrame} block w-full cursor-zoom-in overflow-hidden bg-[#21150F]/10`}
              >
                <Image
                  src={img.src}
                  alt={pick(img.alt, language)}
                  width={img.width}
                  height={img.height}
                  sizes="(min-width: 1024px) 26vw, 46vw"
                  loading="lazy"
                  className={`${s.figureImage} h-auto w-full`}
                />
              </button>
              {img.caption && (
                <figcaption className={`${s.fUi} mt-2 text-[12px] leading-snug ${captionColor}`}>{pick(img.caption, language)}</figcaption>
              )}
            </figure>
          </li>
        ))}
      </ul>

      <BookPortal>
      <AnimatePresence>
        {current && open !== null && (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={t.viewer}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.25 }}
            className="fixed inset-0 z-[120] flex flex-col bg-[#120b07]/95 p-4 sm:p-8"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <div className="flex justify-end">
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label={t.close}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AA59]/40 text-[#FFF9EF] transition hover:bg-[#D4AA59]/15"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <div className="relative mx-auto my-4 w-full max-w-5xl flex-1" onMouseDown={(e) => e.target === e.currentTarget && close()}>
              <Image src={current.src} alt={pick(current.alt, language)} fill sizes="90vw" className="object-contain" />
            </div>
            <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label={t.prev}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D4AA59]/40 text-[#FFF9EF] transition hover:bg-[#D4AA59]/15"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden />
              </button>
              <p className={`${s.fUi} text-center text-sm text-[#FFF9EF]/80`} aria-live="polite">
                <span className="mr-2 text-[#D4AA59]">
                  {open + 1}/{images.length}
                </span>
                {pick(current.caption ?? current.alt, language)}
              </p>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label={t.next}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D4AA59]/40 text-[#FFF9EF] transition hover:bg-[#D4AA59]/15"
              >
                <ChevronRight className="h-5 w-5" aria-hidden />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </BookPortal>
    </>
  );
}
