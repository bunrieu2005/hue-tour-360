'use client';

import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Language } from '@/context/LanguageContext';
import type { EditorialArtisan, EditorialChapter } from '@/data/editorial/types';
import BlockRenderer, { PendingNote } from './BlockRenderer';
import Reveal from './Reveal';
import type { ChapterLink } from './BookCover';
import { chapterLabel, getUiCopy, pick } from './i18n';
import s from './EditorialBook.module.css';

interface ChapterSectionProps {
  id: string;
  index: number;
  kicker: string;
  title: string;
  chapter?: EditorialChapter;
  language: Language;
  artisan: EditorialArtisan;
  runningHead: string;
  prev?: ChapterLink;
  next?: ChapterLink;
  onJump: (id: string) => void;
  onListen?: () => void;
}

export default function ChapterSection({ id, index, kicker, title, chapter, language, artisan, runningHead, prev, next, onJump, onListen }: ChapterSectionProps) {
  const ui = getUiCopy(language);
  const tone = chapter?.tone ?? 'paper';
  const ink = tone === 'ink';
  const number = String(index + 1).padStart(2, '0');
  const headingId = `${id}-title`;
  const blocks = chapter?.blocks?.length ? chapter.blocks : null;

  return (
    <section
      id={id}
      data-chapter={id}
      aria-labelledby={headingId}
      tabIndex={-1}
      className={`${s.chapter} ${ink ? `${s.ink} -mx-5 px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-14` : ''} relative py-20 sm:py-24`}
    >
      {/* Tiêu đề chương */}
      <header className="mb-14 sm:mb-20">
        <Reveal className="flex items-end gap-5">
          <span aria-hidden className={`${s.fDisplay} ${s.outlineNumber} text-[clamp(5rem,13vw,9.5rem)] font-extrabold leading-[0.8]`}>
            {number}
          </span>
          <span className={`${s.fUi} mb-2 text-[11px] font-semibold uppercase tracking-[0.32em] ${ink ? 'text-[#D4AA59]' : 'text-[#68432C]'}`}>
            {chapterLabel(language, index)}
            <span aria-hidden className="mx-2 opacity-50">·</span>
            {kicker}
          </span>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 id={headingId} className={`${s.fDisplay} mt-5 max-w-[16ch] text-[clamp(2.3rem,5.4vw,4.4rem)] font-bold leading-[1.02] ${ink ? 'text-[#FFF9EF]' : 'text-[#21150F]'}`}>
            {title}
          </h2>
          {chapter?.subtitle && (
            <p className={`${s.fSerif} mt-4 max-w-[40ch] text-[1.4rem] italic ${ink ? 'text-[#FFF9EF]/75' : 'text-[#68432C]'}`}>{pick(chapter.subtitle, language)}</p>
          )}
          <div aria-hidden className={`mt-8 h-px w-24 ${ink ? 'bg-[#D4AA59]/60' : 'bg-[#68432C]/40'}`} />
        </Reveal>
      </header>

      {/* Nội dung */}
      <div className="space-y-14 sm:space-y-20">
        {blocks ? (
          blocks.map((block, i) => <BlockRenderer key={i} block={block} ctx={{ language, tone, artisan, onListen }} />)
        ) : (
          <PendingNote language={language} tone={tone} />
        )}
      </div>

      {/* Chân trang: tên sách · số trang · chuyển chương */}
      <footer className={`mt-20 border-t pt-6 ${ink ? 'border-[#D4AA59]/20' : 'border-[#68432C]/15'}`}>
        <div className={`${s.fUi} flex items-center justify-between gap-4 text-[10.5px] uppercase tracking-[0.28em] ${ink ? 'text-[#FFF9EF]/45' : 'text-[#68432C]/70'}`}>
          <span className="truncate">{runningHead}</span>
          <span aria-label={`${ui.page} ${number}`} className={`${s.fDisplay} shrink-0 text-[0.95rem] normal-case tracking-normal`}>
            — {number} —
          </span>
        </div>
        <nav aria-label={`${ui.prev} / ${ui.next}`} className="mt-6 grid grid-cols-2 gap-4">
          <div>
            {prev && (
              <button type="button" onClick={() => onJump(prev.id)} className="group text-left">
                <span className={`${s.fUi} flex items-center gap-2 text-[10.5px] uppercase tracking-[0.26em] ${ink ? 'text-[#D4AA59]' : 'text-[#68432C]'}`}>
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden />
                  {ui.prev}
                </span>
                <span className={`${s.fDisplay} mt-1 block text-[1.05rem] font-bold leading-snug sm:text-[1.2rem] ${ink ? 'text-[#FFF9EF]' : 'text-[#21150F]'}`}>{prev.title}</span>
              </button>
            )}
          </div>
          <div className="text-right">
            {next && (
              <button type="button" onClick={() => onJump(next.id)} className="group ml-auto block text-right">
                <span className={`${s.fUi} flex items-center justify-end gap-2 text-[10.5px] uppercase tracking-[0.26em] ${ink ? 'text-[#D4AA59]' : 'text-[#68432C]'}`}>
                  {ui.next}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </span>
                <span className={`${s.fDisplay} mt-1 block text-[1.05rem] font-bold leading-snug sm:text-[1.2rem] ${ink ? 'text-[#FFF9EF]' : 'text-[#21150F]'}`}>{next.title}</span>
              </button>
            )}
          </div>
        </nav>
      </footer>
    </section>
  );
}
