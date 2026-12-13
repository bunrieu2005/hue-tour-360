'use client';

import { Feather, Headphones, Info, UserRound } from 'lucide-react';
import type { Language } from '@/context/LanguageContext';
import type { EditorialArtisan, EditorialBlock } from '@/data/editorial/types';
import { fixViHtml } from '@/utils/vnText';
import ArtisanAudio from './ArtisanAudio';
import BookFigure from './BookFigure';
import Gallery from './Gallery';
import Reveal from './Reveal';
import { getUiCopy, pick, pickedLang } from './i18n';
import s from './EditorialBook.module.css';

type Tone = 'paper' | 'ink';

export interface BlockContext {
  language: Language;
  tone: Tone;
  artisan: EditorialArtisan;
  /** Có lời kể audio trong sách — để hiện liên kết "Nghe lời kể" ở khối chân dung. */
  onListen?: () => void;
}

const COLUMN = 'mx-auto w-full max-w-[68ch]';

const colors = (tone: Tone) =>
  tone === 'ink'
    ? { heading: 'text-[#FFF9EF]', body: 'text-[#FFF9EF]/80', muted: 'text-[#FFF9EF]/60', accent: 'text-[#D4AA59]', rule: 'border-[#D4AA59]/25' }
    : { heading: 'text-[#21150F]', body: 'text-[#21150F]/85', muted: 'text-[#68432C]', accent: 'text-[#68432C]', rule: 'border-[#68432C]/20' };

export default function BlockRenderer({ block, ctx }: { block: EditorialBlock; ctx: BlockContext }) {
  const { language, tone } = ctx;
  const c = colors(tone);

  switch (block.type) {
    case 'lead':
      return (
        <Reveal className={COLUMN}>
          <p lang={pickedLang(block.text, language)} className={`${s.dropcap} text-[1.2rem] leading-[1.8] sm:text-[1.32rem] ${c.heading}`}>
            {pick(block.text, language)}
          </p>
        </Reveal>
      );

    case 'paragraph':
      return (
        <Reveal className={COLUMN}>
          <p lang={pickedLang(block.text, language)} className={`text-[1.06rem] leading-[1.9] ${c.body}`}>
            {pick(block.text, language)}
          </p>
        </Reveal>
      );

    case 'heading':
      return (
        <Reveal className={COLUMN}>
          {block.kicker && <p className={`${s.fUi} mb-2 text-[11px] uppercase tracking-[0.28em] ${c.accent}`}>{pick(block.kicker, language)}</p>}
          <h3 className={`${s.fDisplay} text-[1.75rem] font-bold leading-tight sm:text-[2.1rem] ${c.heading}`}>{pick(block.text, language)}</h3>
        </Reveal>
      );

    case 'quote':
      if (block.size === 'lg') {
        return (
          <Reveal className="mx-auto w-full max-w-4xl text-center">
            <figure>
              <span aria-hidden className={`${s.fDisplay} block text-[5rem] leading-[0.6] text-[#D4AA59]`}>
                “
              </span>
              <blockquote
                lang={pickedLang(block.text, language)}
                className={`${s.fSerif} mt-4 text-[clamp(1.75rem,4.2vw,3.1rem)] font-medium italic leading-[1.22] ${c.heading}`}
              >
                {pick(block.text, language)}
              </blockquote>
              {block.attribution && (
                <figcaption className={`${s.fUi} mt-8 text-[12px] uppercase tracking-[0.28em] ${c.accent}`}>{pick(block.attribution, language)}</figcaption>
              )}
            </figure>
          </Reveal>
        );
      }
      return (
        <Reveal className={COLUMN}>
          <figure className="border-l-2 border-[#D4AA59] pl-6 sm:pl-8">
            <blockquote
              lang={pickedLang(block.text, language)}
              className={`${s.fSerif} text-[1.55rem] font-medium italic leading-[1.35] sm:text-[1.9rem] ${c.heading}`}
            >
              “{pick(block.text, language)}”
            </blockquote>
            {block.attribution && (
              <figcaption className={`${s.fUi} mt-4 text-[11.5px] uppercase tracking-[0.24em] ${c.accent}`}>{pick(block.attribution, language)}</figcaption>
            )}
          </figure>
        </Reveal>
      );

    case 'figure':
      return (
        <Reveal className={block.layout === 'wide' ? 'w-full' : COLUMN}>
          <BookFigure
            image={block.image}
            language={language}
            tone={tone}
            sizes={block.layout === 'wide' ? '(min-width: 1024px) 900px, 100vw' : '(min-width: 768px) 680px, 100vw'}
          />
        </Reveal>
      );

    case 'feature': {
      const reverse = block.reverse;
      return (
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
          <Reveal className={reverse ? 'md:order-2' : ''}>
            <BookFigure image={block.image} language={language} tone={tone} aspect="4 / 5" sizes="(min-width: 768px) 45vw, 100vw" />
          </Reveal>
          <Reveal className={reverse ? 'md:order-1' : ''} delay={0.1}>
            {block.kicker && (
              <p className={`${s.fUi} mb-3 flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] ${c.accent}`}>
                <span aria-hidden className="h-px w-8 bg-[#D4AA59]" />
                {pick(block.kicker, language)}
              </p>
            )}
            <h3 className={`${s.fDisplay} text-[1.9rem] font-bold leading-[1.1] sm:text-[2.4rem] ${c.heading}`}>{pick(block.heading, language)}</h3>
            <div className="mt-5 space-y-4">
              {block.body.map((p, i) => (
                <p key={i} lang={pickedLang(p, language)} className={`text-[1.04rem] leading-[1.85] ${c.body}`}>
                  {pick(p, language)}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      );
    }

    case 'timeline':
      return (
        <Reveal className={COLUMN}>
          {block.title && <h3 className={`${s.fDisplay} mb-8 text-[1.7rem] font-bold leading-tight ${c.heading}`}>{pick(block.title, language)}</h3>}
          <ol className={`relative border-l ${c.rule} pl-0`}>
            {block.items.map((item, i) => (
              <li key={i} className="relative pb-8 pl-8 last:pb-0 sm:grid sm:grid-cols-[9.5rem_1fr] sm:gap-6 sm:pl-10">
                <span aria-hidden className="absolute -left-[5px] top-[0.55rem] h-[9px] w-[9px] rotate-45 bg-[#D4AA59]" />
                <p className={`${s.fDisplay} text-[1.15rem] font-bold leading-snug ${c.accent}`}>{pick(item.when, language)}</p>
                <p className={`mt-1 text-[1.02rem] leading-[1.8] sm:mt-0 ${c.body}`}>{pick(item.text, language)}</p>
              </li>
            ))}
          </ol>
          {block.note && (
            <p className={`${s.fUi} mt-8 flex items-start gap-2 text-[12.5px] italic ${c.muted}`}>
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
              {pick(block.note, language)}
            </p>
          )}
        </Reveal>
      );

    case 'steps':
      return (
        <div>
          {block.title && (
            <Reveal className="mb-8 flex items-end justify-between gap-4">
              <h3 className={`${s.fDisplay} text-[1.8rem] font-bold leading-tight sm:text-[2.2rem] ${c.heading}`}>{pick(block.title, language)}</h3>
            </Reveal>
          )}
          <ol className="grid gap-x-10 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
            {block.items.map((item, i) => (
              <Reveal as="li" key={i} delay={Math.min(i * 0.06, 0.3)} className={`border-t ${c.rule} pb-6 pt-5`}>
                <span className={`${s.fDisplay} ${s.outlineNumber} block text-[2.8rem] font-bold leading-none`}>{String(i + 1).padStart(2, '0')}</span>
                <p lang={pickedLang(item, language)} className={`mt-3 text-[1rem] leading-[1.75] ${c.body}`}>
                  {pick(item, language)}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      );

    case 'gallery':
      return (
        <div>
          {block.title && (
            <Reveal className="mb-6">
              <h3 className={`${s.fDisplay} text-[1.6rem] font-bold leading-tight sm:text-[1.9rem] ${c.heading}`}>{pick(block.title, language)}</h3>
            </Reveal>
          )}
          <Gallery images={block.images} language={language} tone={tone} />
        </div>
      );

    case 'notes':
      return (
        <Reveal className={COLUMN}>
          <dl className="grid gap-x-10 sm:grid-cols-2">
            {block.items.map((item, i) => (
              <div key={i} className={`border-t ${c.rule} py-5`}>
                <dt className={`${s.fUi} text-[11px] font-semibold uppercase tracking-[0.26em] ${c.accent}`}>{pick(item.label, language)}</dt>
                <dd lang={pickedLang(item.text, language)} className={`mt-2 text-[1rem] leading-[1.75] ${c.body}`}>
                  {pick(item.text, language)}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      );

    case 'audio':
      return <ArtisanAudio src={block.src} title={block.title} spokenLanguage={block.spokenLanguage} transcript={block.transcript} language={language} />;

    case 'video':
      return (
        <Reveal className="w-full">
          <figure>
            <video controls preload="none" poster={block.poster} className="aspect-video w-full bg-black">
              <source src={block.src} />
            </video>
            {block.caption && <figcaption className={`${s.fUi} mt-3 text-[12.5px] ${c.muted}`}>{pick(block.caption, language)}</figcaption>}
          </figure>
        </Reveal>
      );

    case 'html': {
      const html = language === 'en' ? block.html.en : language === 'ja' ? block.html.ja : block.html.vi;
      if (!html) {
        return block.fallback ? (
          <Reveal className={COLUMN}>
            <p lang={pickedLang(block.fallback, language)} className={`text-[1.06rem] leading-[1.9] ${c.body}`}>
              {pick(block.fallback, language)}
            </p>
          </Reveal>
        ) : null;
      }
      return <div className={`${s.articleHtml} mx-auto`} dangerouslySetInnerHTML={{ __html: fixViHtml(html) }} />;
    }

    case 'profile':
      return <ProfileBlock ctx={ctx} />;

    case 'pending':
      return <PendingNote language={language} tone={tone} text={block.text ? pick(block.text, language) : undefined} />;

    default:
      return null;
  }
}

export function PendingNote({ language, tone, text }: { language: Language; tone: Tone; text?: string }) {
  const c = colors(tone);
  return (
    <div role="status" className={`${COLUMN} flex items-start gap-4 border border-dashed ${tone === 'ink' ? 'border-[#D4AA59]/40' : 'border-[#68432C]/30'} px-5 py-5`}>
      <Feather className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AA59]" aria-hidden />
      <p className={`${s.fUi} text-[0.95rem] leading-relaxed ${c.muted}`}>{text ?? getUiCopy(language).pending}</p>
    </div>
  );
}

function ProfileBlock({ ctx }: { ctx: BlockContext }) {
  const { language, artisan, tone, onListen } = ctx;
  const ui = getUiCopy(language);
  const c = colors(tone);

  const facts = [
    artisan.age ? { label: ui.age, value: String(artisan.age) } : null,
    artisan.yearsOfExperience
      ? { label: ui.years, value: ui.yearsValue(artisan.yearsOfExperience) }
      : artisan.experienceText
        ? { label: ui.years, value: pick(artisan.experienceText, language) }
        : null,
    artisan.hometown ? { label: ui.hometown, value: pick(artisan.hometown, language) } : null,
  ].filter((f): f is { label: string; value: string } => Boolean(f));

  return (
    <div className="grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14 lg:gap-20">
      <Reveal>
        {artisan.portrait ? (
          <div className="relative">
            <span aria-hidden className="absolute -right-3 -top-3 hidden h-full w-full border border-[#D4AA59]/70 sm:block" />
            <BookFigure
              image={{
                ...artisan.portrait,
                caption: artisan.portrait.caption ?? {
                  vi: `${pick(artisan.title, 'vi')} ${artisan.name}`.trim(),
                  en: `${pick(artisan.title, 'en')} ${artisan.name}`.trim(),
                },
              }}
              language={language}
              tone={tone}
              aspect="3 / 4"
              sizes="(min-width: 768px) 38vw, 100vw"
              className="relative"
            />
          </div>
        ) : (
          <div className="flex aspect-[3/4] flex-col items-center justify-center gap-3 border border-dashed border-[#68432C]/30 text-center">
            <UserRound className="h-14 w-14 text-[#68432C]/50" aria-hidden />
            <p className={`${s.fUi} px-6 text-sm ${c.muted}`}>{ui.pendingShort}</p>
          </div>
        )}
      </Reveal>

      <Reveal delay={0.1} className="self-center">
        {artisan.title && <p className={`${s.fUi} text-[11px] uppercase tracking-[0.32em] ${c.accent}`}>{pick(artisan.title, language)}</p>}
        <h3 className={`${s.fDisplay} mt-2 text-[clamp(2.4rem,5vw,4rem)] font-extrabold leading-[1] ${c.heading}`}>{artisan.name}</h3>

        {facts.length > 0 && (
          <dl className={`mt-8 grid grid-cols-2 border-y ${c.rule} sm:grid-cols-3`}>
            {facts.map((f, i) => (
              <div key={f.label} className={`py-4 pr-4 ${i > 0 ? `sm:border-l ${c.rule} sm:pl-5` : ''}`}>
                <dt className={`${s.fUi} text-[10.5px] uppercase tracking-[0.24em] ${c.muted}`}>{f.label}</dt>
                <dd className={`${s.fDisplay} mt-1 text-[1.35rem] font-bold leading-tight ${c.heading}`}>{f.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {artisan.summary && (
          <p lang={pickedLang(artisan.summary, language)} className={`${s.dropcap} mt-8 text-[1.08rem] leading-[1.85] ${c.body}`}>
            {pick(artisan.summary, language)}
          </p>
        )}

        {artisan.quote && (
          <blockquote
            lang={pickedLang(artisan.quote, language)}
            className={`${s.fSerif} mt-8 border-l-2 border-[#D4AA59] pl-6 text-[1.6rem] font-medium italic leading-[1.3] sm:text-[1.9rem] ${c.heading}`}
          >
            “{pick(artisan.quote, language)}”
          </blockquote>
        )}

        {onListen && (
          <button
            type="button"
            onClick={onListen}
            className={`${s.fUi} group mt-8 inline-flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.2em] ${c.accent}`}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AA59] transition group-hover:bg-[#D4AA59] group-hover:text-[#21150F]">
              <Headphones className="h-4 w-4" aria-hidden />
            </span>
            <span className="border-b border-transparent transition group-hover:border-current">{ui.listen}</span>
          </button>
        )}
      </Reveal>
    </div>
  );
}
