'use client';

/**
 * KHỐI NGHỆ NHÂN (id="nghe-nhan") – nền kem, ảnh trong khung vòm.
 * Audio lời kể tự dừng khi khối ra khỏi màn hình hoặc khi lật trang sách.
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { Headphones, Pause } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import type { VillageEditorial } from '@/data/editorial/types';
import { pick } from '@/features/editorial/i18n';
import { STORY_FLIP_EVENT } from './StoryBook';
import s from './VillagePage.module.css';
import SectionBackdrop from './SectionBackdrop';
import InkFrame from './InkFrame';
import { getSectionBackground } from '@/data/villageBackgrounds';
import { HO_SO_NGHE_NHAN } from '@/data/ngheNhan';
import HoSoNgheNhan from './HoSoNgheNhan';

const COPY = {
  vi: {
    kicker: (craft: string) => `Người giữ nghề · ${craft}`,
    listen: 'Nghe lời kể',
    pause: 'Tạm dừng lời kể',
    soon: 'Lời kể sắp ra mắt',
    noPhoto: 'Chưa có ảnh nghệ nhân',
  },
  en: {
    kicker: (craft: string) => `Keeper of the craft · ${craft}`,
    listen: 'Listen to the story',
    pause: 'Pause the story',
    soon: 'Story audio coming soon',
    noPhoto: 'No artisan photo yet',
  },
};


/** Lấy file audio lời kể (nếu có) từ dữ liệu sách của làng. */
function findAudioSrc(book: VillageEditorial): string | undefined {
  for (const ch of Object.values(book.chapters)) {
    for (const b of ch?.blocks ?? []) {
      if (b.type === 'audio' && b.src) return b.src;
    }
  }
  return undefined;
}

function firstSentence(text: string): string {
  const m = text.match(/^[\s\S]*?[.!?…](\s|$)/);
  return (m ? m[0] : text).trim();
}

interface ArtisanHeroProps {
  book: VillageEditorial;
  lang: 'vi' | 'en';
}

/** Làng có hồ sơ trong data/ngheNhan.ts dùng giao diện mới, các làng khác giữ giao diện cũ. */
export default function ArtisanHero({ book, lang }: ArtisanHeroProps) {
  const hoSo = HO_SO_NGHE_NHAN[book.villageId];
  if (!hoSo) return <ArtisanHeroCu book={book} lang={lang} />;
  const { name, portrait } = book.artisan;
  return <HoSoNgheNhan villageId={book.villageId} hoSo={hoSo} ten={name} chanDung={portrait} lang={lang} />;
}

function ArtisanHeroCu({ book, lang }: ArtisanHeroProps) {
  const { language } = useLanguage();
  const t = COPY[lang];
  const reduce = useReducedMotion();
  // làng có ảnh nền → vầng sáng vàng phía sau giảm theo --bg-tint-opacity
  const hasBackdrop = Boolean(getSectionBackground(book.villageId, 'hero'));
  const sectionRef = useRef<HTMLElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [audioFailed, setAudioFailed] = useState(false);

  const audioSrc = findAudioSrc(book);
  const hasAudio = Boolean(audioSrc) && !audioFailed;
  const { artisan } = book;
  const portrait = artisan.portrait;
  const craft = pick(book.craft, language);
  const intro = firstSentence(pick(artisan.summary, language));
  const chips = [craft, pick(book.heritageTag, language)].filter(Boolean);

  const pause = useCallback(() => {
    audioRef.current?.pause();
  }, []);

  // Dừng khi khối ra khỏi màn hình
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) pause();
    });
    io.observe(el);
    return () => io.disconnect();
  }, [pause]);

  // Dừng khi người dùng lật trang sách
  useEffect(() => {
    window.addEventListener(STORY_FLIP_EVENT, pause);
    return () => window.removeEventListener(STORY_FLIP_EVENT, pause);
  }, [pause]);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) void a.play().catch(() => setAudioFailed(true));
    else a.pause();
  };

  return (
    <section
      ref={sectionRef}
      id="nghe-nhan"
      aria-labelledby="nghe-nhan-ten"
      className="relative isolate px-4 pb-14 pt-28 sm:px-8 sm:pt-32 lg:pb-16"
    >
      <SectionBackdrop villageId={book.villageId} part="hero" />
      {/* vầng sáng kem phía sau */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(60%_60%_at_30%_30%,rgba(212,170,89,0.18),transparent_70%)]${hasBackdrop ? ' opacity-[calc(var(--bg-tint-opacity)/0.55)]' : ''}`}
      />

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
        className={`${s.heroGrid} relative mx-auto max-w-6xl`}
      >
        {/* Ảnh trong khung viền mực in */}
        <InkFrame>
          {portrait ? (
            <Image
              src={portrait.src}
              alt={pick(portrait.alt, language) || artisan.name}
              fill
              priority
              sizes="(max-width: 767px) 92vw, 480px"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center p-6 text-center text-sm text-[#68432C]/70">
              {t.noPhoto}
            </div>
          )}
        </InkFrame>

        {/* Thông tin */}
        <div className="flex flex-col items-start text-left">
          <p className={`${s.heroKicker} text-xs font-semibold uppercase tracking-[0.25em]`}>{t.kicker(craft)}</p>

          <h2 id="nghe-nhan-ten" className={`${s.fDisplay} mt-3 text-4xl font-bold leading-[1.05] text-[#21150F] sm:text-5xl lg:text-6xl`}>
            {pick(artisan.title, language) && (
              <span className="mb-1 block text-lg font-medium italic text-[#68432C] sm:text-xl">
                {pick(artisan.title, language)}
              </span>
            )}
            {artisan.name}
          </h2>

          {intro && (
            <p className={`${s.fBody} mt-5 max-w-xl text-base leading-relaxed text-[#4a3526] sm:text-lg`}>{intro}</p>
          )}

          {chips.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {chips.map((c) => (
                <li
                  key={c}
                  className="rounded-full border border-[#D4AA59]/60 bg-[#FFF9EF] px-3 py-1 text-xs font-semibold text-[#68432C]"
                >
                  {c}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-8">
            {hasAudio ? (
              <>
                <button
                  type="button"
                  onClick={toggle}
                  aria-label={playing ? t.pause : t.listen}
                  className="inline-flex min-h-[44px] items-center gap-2.5 rounded-xl bg-[#68432C] px-5 py-3 text-sm font-semibold text-[#FFF9EF] shadow-md transition-colors hover:bg-[#21150F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AA59] focus-visible:ring-offset-2"
                >
                  {playing ? <Pause className="h-4 w-4" /> : <Headphones className="h-4 w-4" />}
                  {playing ? t.pause : t.listen}
                </button>
                <audio
                  ref={audioRef}
                  src={audioSrc}
                  preload="none"
                  onPlay={() => setPlaying(true)}
                  onPause={() => setPlaying(false)}
                  onEnded={() => setPlaying(false)}
                  onError={() => setAudioFailed(true)}
                />
              </>
            ) : (
              <button
                type="button"
                disabled
                className="inline-flex min-h-[44px] cursor-not-allowed items-center gap-2.5 rounded-xl border border-[#68432C]/25 bg-white/50 px-5 py-3 text-sm font-semibold text-[#68432C]/60"
              >
                <Headphones className="h-4 w-4" />
                {t.soon}
              </button>
            )}
          </div>
        </div>
      </motion.div>

    </section>
  );
}
