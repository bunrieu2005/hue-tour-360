'use client';

import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { useLanguage } from '@/context/LanguageContext';
import { villages } from '@/data/villages';
import { canAccessVillageMap, getVillageMap } from '@/data/villageMaps';
import { CHAPTER_KEYS, getVillageEditorial, type VillageEditorial } from '@/data/editorial';
import BookClosing, { type OtherVolume } from './BookClosing';
import BookCover, { type ChapterLink } from './BookCover';
import ChapterSection from './ChapterSection';
import { ChapterBar, ChapterRail, type BookMode } from './ChapterNav';
import ReadingProgress from './ReadingProgress';
import VRDialog from './VRDialog';
import { bookFontVariables } from './fonts';
import { CHAPTER_DEFAULTS, chapterNumber, getUiCopy, pick, toUiLang } from './i18n';
import s from './EditorialBook.module.css';

export type { BookMode } from './ChapterNav';

interface EditorialBookProps {
  book: VillageEditorial;
  mode: BookMode;
  onModeChange: (mode: BookMode) => void;
  onItinerary: () => void;
  onBooking: () => void;
  /** Nội dung chế độ "Trải nghiệm" (mini-game hiện có). */
  experience: ReactNode;
  experienceDone?: boolean;
}

export default function EditorialBook({ book, mode, onModeChange, onItinerary, onBooking, experience, experienceDone }: EditorialBookProps) {
  const { language, setLanguage } = useLanguage();
  const reduce = useReducedMotion();
  const ui = getUiCopy(language);
  const [activeId, setActiveId] = useState('book-cover');
  const [vrOpen, setVrOpen] = useState(false);
  const closeVr = useCallback(() => setVrOpen(false), []);

  const vol = `Vol.${String(book.volume).padStart(2, '0')}`;
  const villageName = pick(book.villageName, language);
  const runningHead = `HueCraft — ${vol} · ${villageName}`;

  const chapters = useMemo(
    () =>
      CHAPTER_KEYS.map((key, i) => ({
        key,
        id: `chapter-${key}`,
        number: chapterNumber(i),
        title: pick(book.chapters[key]?.title ?? CHAPTER_DEFAULTS[key].title, language),
        kicker: pick(CHAPTER_DEFAULTS[key].kicker, language),
        chapter: book.chapters[key],
      })),
    [book, language],
  );

  const links: ChapterLink[] = chapters.map(({ id, number, title }) => ({ id, number, title }));
  const closingLink: ChapterLink = { id: 'book-closing', number: '◆', title: ui.closing };
  const navLinks = [...links, closingLink];

  const hasAudio = Boolean(book.chapters.voices?.blocks.some((b) => b.type === 'audio' && b.src));

  const otherVolumes: OtherVolume[] = useMemo(
    () =>
      villages
        .filter((v) => v.id !== book.villageId)
        .map((v) => {
          const other = getVillageEditorial(v.id);
          return other
            ? { id: v.id, volume: other.volume, name: pick(other.villageName, language), craft: pick(other.craft, language) }
            : null;
        })
        .filter((v): v is OtherVolume => v !== null),
    [book.villageId, language],
  );

  const villageMap = getVillageMap(book.villageId);
  const mapHref = canAccessVillageMap(villageMap) ? `/map/${book.villageId}` : undefined;

  const scrollToId = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      el.focus({ preventScroll: true });
    },
    [reduce],
  );

  const jump = useCallback(
    (id: string) => {
      if (mode !== 'read' && id !== 'book-cover') {
        onModeChange('read');
        // Chờ các chương được dựng lại rồi mới cuộn.
        requestAnimationFrame(() => requestAnimationFrame(() => scrollToId(id)));
      } else {
        scrollToId(id);
      }
    },
    [mode, onModeChange, scrollToId],
  );

  const changeMode = useCallback(
    (next: BookMode) => {
      onModeChange(next);
      requestAnimationFrame(() => requestAnimationFrame(() => scrollToId('book-content')));
    },
    [onModeChange, scrollToId],
  );

  // Theo dõi chương đang đọc.
  useEffect(() => {
    if (mode !== 'read') return;
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'));
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActiveId(entry.target.id);
      },
      { rootMargin: '-35% 0px -60% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [mode, language]);

  const navProps = {
    chapters: navLinks,
    activeId,
    onJump: jump,
    language,
    onLanguageChange: setLanguage,
    mode,
    onModeChange: changeMode,
    onItinerary,
    onBooking,
    experienceDone,
  };

  return (
    <div className={`${s.book} ${bookFontVariables}`} lang={toUiLang(language)}>
      <ReadingProgress />

      <BookCover
        book={book}
        language={language}
        chapters={links}
        onStart={() => jump('chapter-portrait')}
        onListen={hasAudio ? () => jump('chapter-voices') : undefined}
        onJump={jump}
      />

      <div id="book-content" tabIndex={-1} className={`${s.paper} ${s.chapter} relative pt-4 lg:pt-0`}>
        <ChapterBar {...navProps} />

        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:grid lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-14 lg:px-14 xl:grid-cols-[230px_minmax(0,1fr)] xl:gap-20">
          <aside className="hidden lg:block">
            <ChapterRail {...navProps} />
          </aside>

          <main className="min-w-0">
            {mode === 'read' ? (
              chapters.map((ch, i) => (
                <ChapterSection
                  key={ch.key}
                  id={ch.id}
                  index={i}
                  kicker={ch.kicker}
                  title={ch.title}
                  chapter={ch.chapter}
                  language={language}
                  artisan={book.artisan}
                  runningHead={runningHead}
                  prev={links[i - 1]}
                  next={links[i + 1] ?? closingLink}
                  onJump={jump}
                  onListen={ch.key === 'portrait' && hasAudio ? () => jump('chapter-voices') : undefined}
                />
              ))
            ) : (
              <section aria-labelledby="book-experience-title" className="py-16 sm:py-20">
                <header className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-[#68432C]/20 pb-8">
                  <div>
                    <p className={`${s.fUi} text-[11px] font-semibold uppercase tracking-[0.32em] text-[#68432C]`}>
                      {ui.experienceMode} · {villageName}
                    </p>
                    <h2 id="book-experience-title" className={`${s.fDisplay} mt-3 text-[clamp(2.1rem,4.6vw,3.6rem)] font-bold leading-[1.05] text-[#21150F]`}>
                      {ui.experienceTitle}
                    </h2>
                    <p className={`${s.fSerif} mt-3 text-[1.3rem] italic text-[#68432C]`}>{ui.experienceHint}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => changeMode('read')}
                    className={`${s.fUi} inline-flex min-h-11 items-center gap-2 border border-[#21150F]/30 px-5 text-[12px] font-semibold uppercase tracking-[0.2em] text-[#21150F] transition hover:border-[#21150F]`}
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden />
                    {ui.backToBook}
                  </button>
                </header>
                <div className={`${s.fUi} text-[#21150F]`}>{experience}</div>
              </section>
            )}
          </main>
        </div>
      </div>

      {mode === 'read' && (
        <BookClosing
          language={language}
          runningHead={`${vol} · ${villageName}`}
          otherVolumes={otherVolumes}
          onBackToTop={() => jump('book-cover')}
          onBooking={onBooking}
          onVR={book.hasVR360 ? () => setVrOpen(true) : undefined}
          mapHref={mapHref}
        />
      )}

      <VRDialog open={vrOpen} onClose={closeVr} label={ui.vr} closeLabel={ui.closeVr} />
    </div>
  );
}
