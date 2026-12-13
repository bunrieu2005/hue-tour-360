'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { BookOpen, CalendarDays, ChevronDown, Map as MapIcon, Palette } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { Language } from '@/context/LanguageContext';
import { getUiCopy } from './i18n';
import type { ChapterLink } from './BookCover';
import s from './EditorialBook.module.css';

export type BookMode = 'read' | 'experience';

const LANGS: { code: Language; label: string; name: string }[] = [
  { code: 'vi', label: 'VI', name: 'Tiếng Việt' },
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'ja', label: 'JP', name: '日本語' },
];

interface ChapterNavProps {
  chapters: ChapterLink[];
  activeId: string;
  onJump: (id: string) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  mode: BookMode;
  onModeChange: (mode: BookMode) => void;
  onItinerary: () => void;
  onBooking: () => void;
  experienceDone?: boolean;
}

function LanguageSwitch({ language, onChange, label }: { language: Language; onChange: (l: Language) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex gap-1">
      {LANGS.map((l) => {
        const active = language === l.code || (l.code === 'vi' && language === 'sign');
        return (
          <button
            key={l.code}
            type="button"
            lang={l.code}
            title={l.name}
            aria-pressed={active}
            onClick={() => onChange(l.code)}
            className={`${s.fUi} min-h-9 min-w-10 border px-2 text-[11px] font-semibold tracking-[0.15em] transition ${
              active ? 'border-[#21150F] bg-[#21150F] text-[#FFF9EF]' : 'border-[#68432C]/25 text-[#68432C] hover:border-[#68432C]'
            }`}
          >
            {l.label}
          </button>
        );
      })}
    </div>
  );
}

function ModeSwitch({ mode, onChange, label, readLabel, expLabel, done }: { mode: BookMode; onChange: (m: BookMode) => void; label: string; readLabel: string; expLabel: string; done?: boolean }) {
  const items: { key: BookMode; text: string; Icon: typeof BookOpen }[] = [
    { key: 'read', text: readLabel, Icon: BookOpen },
    { key: 'experience', text: expLabel, Icon: Palette },
  ];
  return (
    <div role="group" aria-label={label} className="grid grid-cols-2 border border-[#68432C]/25">
      {items.map(({ key, text, Icon }) => (
        <button
          key={key}
          type="button"
          aria-pressed={mode === key}
          onClick={() => onChange(key)}
          className={`${s.fUi} flex min-h-10 items-center justify-center gap-2 px-2 text-[12px] font-semibold transition ${
            mode === key ? 'bg-[#21150F] text-[#FFF9EF]' : 'text-[#68432C] hover:bg-[#68432C]/10'
          }`}
        >
          <Icon className="h-3.5 w-3.5" aria-hidden />
          {text}
          {key === 'experience' && done && <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-emerald-500" />}
        </button>
      ))}
    </div>
  );
}

function ActionLinks({ onItinerary, onBooking, itinerary, booking }: { onItinerary: () => void; onBooking: () => void; itinerary: string; booking: string }) {
  const cls = `${s.fUi} group flex min-h-10 w-full items-center gap-3 text-left text-[13px] font-semibold text-[#21150F] transition hover:text-[#68432C]`;
  return (
    <div className="space-y-1">
      <button type="button" onClick={onItinerary} className={cls}>
        <MapIcon className="h-4 w-4 text-[#68432C]" aria-hidden />
        <span className="border-b border-transparent group-hover:border-current">{itinerary}</span>
      </button>
      <button type="button" onClick={onBooking} className={cls}>
        <CalendarDays className="h-4 w-4 text-[#68432C]" aria-hidden />
        <span className="border-b border-transparent group-hover:border-current">{booking}</span>
      </button>
    </div>
  );
}

function ChapterList({ chapters, activeId, onJump, mode }: { chapters: ChapterLink[]; activeId: string; onJump: (id: string) => void; mode: BookMode }) {
  return (
    <ol className="space-y-0.5">
      {chapters.map((ch) => {
        const active = mode === 'read' && ch.id === activeId;
        return (
          <li key={ch.id}>
            <a
              href={`#${ch.id}`}
              onClick={(e) => {
                e.preventDefault();
                onJump(ch.id);
              }}
              aria-current={active ? 'location' : undefined}
              className={`group relative flex items-baseline gap-3 py-2 pl-4 transition ${active ? 'text-[#21150F]' : 'text-[#68432C]/75 hover:text-[#21150F]'}`}
            >
              <span
                aria-hidden
                className={`absolute left-0 top-1/2 h-[70%] w-[2px] -translate-y-1/2 transition ${active ? 'bg-[#D4AA59]' : 'bg-transparent group-hover:bg-[#68432C]/30'}`}
              />
              <span className={`${s.fDisplay} w-7 shrink-0 text-[0.95rem] font-bold ${active ? 'text-[#68432C]' : ''}`}>{ch.number}</span>
              <span className={`${s.fUi} text-[13px] leading-snug ${active ? 'font-semibold' : ''}`}>{ch.title}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}

/** Mục lục cố định bên trái (desktop ≥ 1024px). */
export function ChapterRail(props: ChapterNavProps) {
  const ui = getUiCopy(props.language);
  return (
    <nav aria-label={ui.contents} className={`${s.noScrollbar} sticky top-[108px] max-h-[calc(100vh-128px)] overflow-y-auto pb-8 pt-16`}>
      <p className={`${s.fUi} mb-4 text-[10.5px] font-semibold uppercase tracking-[0.34em] text-[#68432C]`}>{ui.contents}</p>
      <ChapterList chapters={props.chapters} activeId={props.activeId} onJump={props.onJump} mode={props.mode} />

      <div className={`${s.ornament} my-7 text-[10px]`} aria-hidden>
        ◆
      </div>

      <ModeSwitch
        mode={props.mode}
        onChange={props.onModeChange}
        label={ui.modeLabel}
        readLabel={ui.readMode}
        expLabel={ui.experienceMode}
        done={props.experienceDone}
      />
      <div className="mt-5">
        <ActionLinks onItinerary={props.onItinerary} onBooking={props.onBooking} itinerary={ui.itinerary} booking={ui.booking} />
      </div>
      <div className="mt-7">
        <p className={`${s.fUi} mb-2 text-[10.5px] uppercase tracking-[0.3em] text-[#68432C]/80`}>{ui.language}</p>
        <LanguageSwitch language={props.language} onChange={props.onLanguageChange} label={ui.language} />
      </div>
    </nav>
  );
}

/** Thanh chương thu gọn dính dưới Navbar (mobile/tablet < 1024px). */
export function ChapterBar(props: ChapterNavProps) {
  const ui = getUiCopy(props.language);
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);

  const current = props.chapters.find((c) => c.id === props.activeId);
  const total = props.chapters.filter((c) => /^\d+$/.test(c.number)).length;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  const jump = (id: string) => {
    setOpen(false);
    props.onJump(id);
  };

  return (
    <div ref={wrapRef} className="sticky top-[84px] z-40 px-3 sm:top-[94px] sm:px-6 lg:hidden">
      <div className="mx-auto max-w-3xl border border-[#68432C]/20 bg-[#FFF9EF]/95 shadow-[0_8px_30px_-12px_rgba(33,21,15,0.35)] backdrop-blur">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={open ? ui.closeMenu : ui.openMenu}
          onClick={() => setOpen((v) => !v)}
          className="flex min-h-12 w-full items-center gap-3 px-4 text-left"
        >
          {props.mode === 'experience' ? (
            <>
              <Palette className="h-4 w-4 text-[#68432C]" aria-hidden />
              <span className={`${s.fUi} flex-1 truncate text-[13px] font-semibold text-[#21150F]`}>{ui.experienceMode}</span>
            </>
          ) : (
            <>
              <span className={`${s.fDisplay} text-[1rem] font-bold text-[#68432C]`}>
                {current && /^\d+$/.test(current.number) ? `${current.number}/${String(total).padStart(2, '0')}` : ui.contents}
              </span>
              <span className={`${s.fUi} flex-1 truncate text-[13px] font-semibold text-[#21150F]`}>{current?.title ?? ''}</span>
            </>
          )}
          <ChevronDown className={`h-4 w-4 text-[#68432C] transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden />
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={panelId}
              key="panel"
              initial={reduce ? false : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="max-h-[65vh] space-y-5 overflow-y-auto border-t border-[#68432C]/15 px-4 pb-5 pt-3">
                <nav aria-label={ui.contents}>
                  <ChapterList chapters={props.chapters} activeId={props.activeId} onJump={jump} mode={props.mode} />
                </nav>
                <ModeSwitch
                  mode={props.mode}
                  onChange={(m) => {
                    setOpen(false);
                    props.onModeChange(m);
                  }}
                  label={ui.modeLabel}
                  readLabel={ui.readMode}
                  expLabel={ui.experienceMode}
                  done={props.experienceDone}
                />
                <ActionLinks
                  onItinerary={() => {
                    setOpen(false);
                    props.onItinerary();
                  }}
                  onBooking={() => {
                    setOpen(false);
                    props.onBooking();
                  }}
                  itinerary={ui.itinerary}
                  booking={ui.booking}
                />
                <LanguageSwitch language={props.language} onChange={props.onLanguageChange} label={ui.language} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
