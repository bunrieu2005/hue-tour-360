'use client';

import Link from 'next/link';
import { ArrowRight, ArrowUp, CalendarDays, Glasses, MapPinned } from 'lucide-react';
import type { Language } from '@/context/LanguageContext';
import Reveal from './Reveal';
import { getUiCopy } from './i18n';
import s from './EditorialBook.module.css';

export interface OtherVolume {
  id: string;
  volume: number;
  name: string;
  craft: string;
}

interface BookClosingProps {
  language: Language;
  runningHead: string;
  otherVolumes: OtherVolume[];
  onBackToTop: () => void;
  onBooking: () => void;
  onVR?: () => void;
  mapHref?: string;
}

const btn = `${s.fUi} inline-flex min-h-12 items-center gap-3 px-6 text-[12.5px] font-semibold uppercase tracking-[0.2em] transition active:translate-y-px`;

export default function BookClosing({ language, runningHead, otherVolumes, onBackToTop, onBooking, onVR, mapHref }: BookClosingProps) {
  const ui = getUiCopy(language);

  return (
    <section id="book-closing" data-chapter="book-closing" aria-labelledby="book-closing-title" tabIndex={-1} className={`${s.ink} ${s.chapter} relative overflow-hidden`}>
      <div aria-hidden className="pointer-events-none absolute inset-3 border border-[#D4AA59]/15 sm:inset-5" />
      <div className="relative mx-auto max-w-[1100px] px-6 py-24 text-center sm:px-10 sm:py-32">
        <Reveal>
          <div className={`${s.ornament} mx-auto max-w-xs text-[11px]`} aria-hidden>
            ◆
          </div>
          <h2 id="book-closing-title" className={`${s.fUi} mt-8 text-[11px] font-semibold uppercase tracking-[0.4em] text-[#D4AA59]`}>
            {ui.closingTitle}
          </h2>
          <p className={`${s.fDisplay} mx-auto mt-8 max-w-[24ch] text-[clamp(1.9rem,4.6vw,3.6rem)] font-medium italic leading-[1.18] text-[#FFF9EF]`}>
            {ui.closingQuote}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-14 flex flex-wrap items-center justify-center gap-3">
          <button type="button" onClick={onBackToTop} className={`${btn} border border-[#FFF9EF]/30 text-[#FFF9EF] hover:border-[#D4AA59] hover:text-[#D4AA59]`}>
            <ArrowUp className="h-4 w-4" aria-hidden />
            {ui.backToTop}
          </button>
          {onVR && (
            <button type="button" onClick={onVR} className={`${btn} bg-[#D4AA59] text-[#21150F] hover:bg-[#e2bd72]`}>
              <Glasses className="h-4 w-4" aria-hidden />
              {ui.vr}
            </button>
          )}
          {mapHref && (
            <Link href={mapHref} className={`${btn} border border-[#D4AA59]/60 text-[#D4AA59] hover:bg-[#D4AA59]/10`}>
              <MapPinned className="h-4 w-4" aria-hidden />
              {ui.map}
            </Link>
          )}
          <button type="button" onClick={onBooking} className={`${btn} border border-[#FFF9EF]/30 text-[#FFF9EF] hover:border-[#D4AA59] hover:text-[#D4AA59]`}>
            <CalendarDays className="h-4 w-4" aria-hidden />
            {ui.booking}
          </button>
        </Reveal>

        {otherVolumes.length > 0 && (
          <Reveal delay={0.15} className="mt-24 text-left">
            <div className="flex items-end justify-between gap-4 border-b border-[#D4AA59]/25 pb-4">
              <h3 className={`${s.fDisplay} text-[1.6rem] font-bold text-[#FFF9EF] sm:text-[2rem]`}>{ui.otherVillages}</h3>
              <Link href="/home" className={`${s.fUi} group inline-flex shrink-0 items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#D4AA59]`}>
                {ui.allVillages}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </div>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3">
              {otherVolumes.map((v) => (
                <li key={v.id} className="border-b border-[#D4AA59]/15">
                  <Link href={`/village/${v.id}`} className="group flex items-baseline gap-4 py-5 pr-4 transition">
                    <span className={`${s.fUi} shrink-0 text-[10.5px] uppercase tracking-[0.24em] text-[#D4AA59]/80`}>Vol.{String(v.volume).padStart(2, '0')}</span>
                    <span className="min-w-0">
                      <span className={`${s.fDisplay} block text-[1.2rem] font-bold leading-snug text-[#FFF9EF] transition group-hover:text-[#D4AA59]`}>{v.name}</span>
                      <span className={`${s.fUi} mt-1 block text-[12px] text-[#FFF9EF]/55`}>{v.craft}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        <p className={`${s.fUi} mt-20 text-[10.5px] uppercase tracking-[0.34em] text-[#FFF9EF]/40`}>
          HueCraft · Heritage Editorial Book · {runningHead}
        </p>
      </div>
    </section>
  );
}
