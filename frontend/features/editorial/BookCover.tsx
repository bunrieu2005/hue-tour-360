'use client';

import Image from 'next/image';
import { ArrowDown, Headphones } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { Language } from '@/context/LanguageContext';
import type { VillageEditorial } from '@/data/editorial/types';
import { getUiCopy, pick, pickedLang } from './i18n';
import s from './EditorialBook.module.css';

export interface ChapterLink {
  id: string;
  number: string;
  title: string;
}

interface BookCoverProps {
  book: VillageEditorial;
  language: Language;
  chapters: ChapterLink[];
  onStart: () => void;
  onListen?: () => void;
  onJump: (id: string) => void;
}

export default function BookCover({ book, language, chapters, onStart, onListen, onJump }: BookCoverProps) {
  const ui = getUiCopy(language);
  const reduce = useReducedMotion();
  const vol = `Vol.${String(book.volume).padStart(2, '0')}`;
  const villageName = pick(book.villageName, language);
  const { artisan } = book;

  const enter = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease: [0.2, 0.7, 0.2, 1] as const },
        };

  return (
    <header id="book-cover" data-chapter="book-cover" tabIndex={-1} className={`${s.ink} ${s.chapter} relative overflow-hidden`} aria-label={`${vol} — ${villageName}`}>
      {/* Khung viền mảnh kiểu bìa sách */}
      <div aria-hidden className="pointer-events-none absolute inset-3 border border-[#D4AA59]/20 sm:inset-5" />
      <div aria-hidden className="pointer-events-none absolute inset-[18px] hidden border border-[#D4AA59]/10 sm:block sm:inset-[26px]" />

      <div className="relative mx-auto grid min-h-[100svh] max-w-[1320px] grid-cols-1 items-center gap-6 px-6 pb-16 pt-[104px] sm:px-10 sm:pt-[118px] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10 lg:px-14">
        {/* Ảnh chân dung — thành phần nổi bật nhất */}
        <motion.div {...enter(0.05)} className="relative order-1 mx-auto w-full max-w-[520px] lg:order-2 lg:max-w-none">
          <div className="relative">
            <span aria-hidden className="absolute -bottom-4 -left-4 h-[88%] w-[88%] border border-[#D4AA59]/60" />
            <div className="relative aspect-[4/5] overflow-hidden bg-black sm:aspect-[1003/1280]">
              {artisan.portrait ? (
                <Image
                  src={artisan.portrait.src}
                  alt={pick(artisan.portrait.alt, language)}
                  fill
                  priority
                  sizes="(min-width: 1024px) 560px, (min-width: 640px) 520px, 92vw"
                  className="object-cover"
                  style={{ objectPosition: artisan.portrait.focus ?? '50% 20%' }}
                />
              ) : (
                <div className="flex h-full items-center justify-center text-[#FFF9EF]/40">
                  <span className={`${s.fDisplay} text-[8rem] font-extrabold`}>{artisan.name.split(' ').pop()?.[0]}</span>
                </div>
              )}
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#21150F] via-[#21150F]/40 to-transparent lg:h-1/4" />
            </div>
          </div>
          <p aria-hidden className={`${s.fUi} ${s.verticalText} absolute -right-8 top-6 hidden text-[10px] uppercase tracking-[0.5em] text-[#D4AA59]/70 xl:block`}>
            {villageName} · Huế
          </p>
        </motion.div>

        {/* Chữ bìa */}
        <div className="relative order-2 -mt-24 sm:-mt-28 lg:order-1 lg:mt-0">
          <motion.div {...enter(0.15)} className="flex items-center gap-4">
            <span className={`${s.fUi} text-[11px] font-semibold uppercase tracking-[0.55em] text-[#D4AA59]`}>HueCraft</span>
            <span aria-hidden className="h-px flex-1 bg-[#D4AA59]/40" />
            <span className={`${s.fUi} text-[11px] uppercase tracking-[0.3em] text-[#FFF9EF]/60`}>{ui.collection}</span>
          </motion.div>

          <motion.p {...enter(0.25)} className={`${s.fDisplay} mt-6 text-[clamp(1rem,1.6vw,1.2rem)] font-medium italic text-[#D4AA59]`}>
            {vol} — {villageName}
          </motion.p>

          <motion.div {...enter(0.35)}>
            {artisan.title && (
              <p className={`${s.fUi} mt-6 text-[12px] uppercase tracking-[0.4em] text-[#FFF9EF]/70`}>{pick(artisan.title, language)}</p>
            )}
            <h2 className={`${s.fDisplay} mt-2 text-[clamp(3rem,8.2vw,7.4rem)] font-extrabold leading-[0.92] tracking-[-0.01em] text-[#FFF9EF]`}>
              {artisan.name}
            </h2>
          </motion.div>

          {book.cover.tagline && (
            <motion.p
              {...enter(0.45)}
              lang={pickedLang(book.cover.tagline, language)}
              className={`${s.fSerif} mt-7 max-w-[34ch] text-[clamp(1.3rem,2vw,1.65rem)] italic leading-snug text-[#FFF9EF]/85`}
            >
              {pick(book.cover.tagline, language)}
            </motion.p>
          )}

          <motion.div {...enter(0.55)} className="mt-6 flex flex-wrap gap-2">
            <span className={`${s.fUi} border border-[#D4AA59]/50 px-3 py-1 text-[10.5px] uppercase tracking-[0.22em] text-[#D4AA59]`}>
              {pick(book.craft, language)}
            </span>
            {book.heritageTag && (
              <span className={`${s.fUi} border border-[#FFF9EF]/25 px-3 py-1 text-[10.5px] uppercase tracking-[0.22em] text-[#FFF9EF]/75`}>
                {pick(book.heritageTag, language)}
              </span>
            )}
          </motion.div>

          <motion.div {...enter(0.65)} className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStart}
              className={`${s.fUi} group inline-flex min-h-12 items-center gap-3 bg-[#D4AA59] px-7 text-[13px] font-semibold uppercase tracking-[0.2em] text-[#21150F] transition hover:bg-[#e2bd72] active:translate-y-px`}
            >
              {ui.start}
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" aria-hidden />
            </button>
            {onListen && (
              <button
                type="button"
                onClick={onListen}
                className={`${s.fUi} inline-flex min-h-12 items-center gap-3 border border-[#FFF9EF]/30 px-6 text-[13px] font-semibold uppercase tracking-[0.2em] text-[#FFF9EF] transition hover:border-[#D4AA59] hover:text-[#D4AA59]`}
              >
                <Headphones className="h-4 w-4" aria-hidden />
                {ui.listen}
              </button>
            )}
          </motion.div>

          {/* Mục lục thu nhỏ trên bìa (desktop) */}
          <motion.nav {...enter(0.8)} aria-label={ui.contents} className="mt-14 hidden border-t border-[#D4AA59]/25 pt-5 lg:block">
            <ol className="grid grid-cols-5 gap-4">
              {chapters.map((ch) => (
                <li key={ch.id}>
                  <button type="button" onClick={() => onJump(ch.id)} className="group text-left">
                    <span className={`${s.fDisplay} block text-[1.3rem] font-bold text-[#D4AA59]`}>{ch.number}</span>
                    <span className={`${s.fUi} mt-1 block text-[11px] leading-snug text-[#FFF9EF]/60 transition group-hover:text-[#FFF9EF]`}>{ch.title}</span>
                  </button>
                </li>
              ))}
            </ol>
          </motion.nav>
        </div>
      </div>
    </header>
  );
}
