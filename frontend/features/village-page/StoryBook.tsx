'use client';

/**
 * CUỐN SÁCH CÂU CHUYỆN LÀNG NGHỀ (id="cau-chuyen")
 *
 * Cấu trúc trang (không đổi): bìa trước → [ảnh | chữ] × n → [bản đồ | thông tin] → bìa sau.
 * Vị trí `f` = số tờ đã lật (0 = bìa trước … leaves = bìa sau), dùng chung cho mọi màn hình.
 *
 * Máy tính : hai trang, lật 3D quanh gáy bằng CSS (chỉ transform + opacity), mỗi lần một tờ.
 * Điện thoại (<768px): mỗi lần một trang – ảnh trên, chữ dưới; vuốt ngang để lật.
 * prefers-reduced-motion: cross-fade ngắn.
 * Điều khiển: mũi tên tròn sát mép sách, thanh chấm (bấm để nhảy trang), phím ←/→, vuốt.
 * Không bắt sự kiện wheel.
 *
 * Giao diện : StoryBook.module.css (màu lấy từ biến --book-* ở :root, app/globals.css)
 * Âm thanh  : useFlipSound.ts
 * Dữ liệu   : data/storybook/storyPages.ts · Ảnh: data/storybook/bookImages.ts
 */

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type AnimationEvent,
  type CSSProperties,
  type TouchEvent,
} from 'react';
import Image from 'next/image';
import { ChevronDown, ChevronLeft, ChevronRight, ExternalLink, MapPin, Volume2, VolumeX } from 'lucide-react';
import type { Village } from '@/data/villages';
import { buildStoryPages, type StoryPage } from '@/data/storybook/storyPages';
import { getVillagePoster } from '@/data/storybook/bookImages';
import { useFlipSound } from './useFlipSound';
import st from './StoryBook.module.css';
import SectionBackdrop from './SectionBackdrop';

/** Sự kiện phát ra mỗi lần lật trang (khối nghệ nhân nghe để dừng audio). */
export const STORY_FLIP_EVENT = 'huecraft:story-flip';

const SWIPE_MIN_PX = 48;
const MAX_STACK = 3;

type Lang = 'vi' | 'en';
type Side = 'left' | 'right' | 'single';

const COPY = {
  vi: {
    kicker: 'Câu chuyện làng nghề',
    series: 'HueCraft · Câu chuyện làng nghề',
    noImage: 'Chưa có ảnh',
    prev: 'Trang trước',
    next: 'Trang sau',
    goTo: (a: number, b: number) => `Tới trang ${a} trên ${b}`,
    progress: 'Tiến trình đọc sách',
    soundOn: 'Tắt tiếng lật trang',
    soundOff: 'Bật tiếng lật trang',
    infoTitle: 'Thông tin tham quan',
    address: 'Địa chỉ',
    openMap: 'Mở Google Maps',
    noMap: 'Chưa có ảnh bản đồ',
    endTitle: 'Hết chương làng nghề.',
    endHint: 'Cuộn xuống để trải nghiệm',
    mapLabel: 'Bản đồ',
  },
  en: {
    kicker: 'The village story',
    series: 'HueCraft · Craft village stories',
    noImage: 'No image yet',
    prev: 'Previous page',
    next: 'Next page',
    goTo: (a: number, b: number) => `Go to page ${a} of ${b}`,
    progress: 'Reading progress',
    soundOn: 'Mute page-flip sound',
    soundOff: 'Unmute page-flip sound',
    infoTitle: 'Visiting information',
    address: 'Address',
    openMap: 'Open Google Maps',
    noMap: 'No map image yet',
    endTitle: 'End of the village chapter.',
    endHint: 'Scroll down to experience',
    mapLabel: 'Map',
  },
};

type BookPage =
  | { kind: 'cover' }
  | { kind: 'image'; page: StoryPage }
  | { kind: 'text'; page: StoryPage }
  | { kind: 'map' }
  | { kind: 'info' }
  | { kind: 'back' };

interface StoryBookProps {
  village: Village;
  lang: Lang;
}

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [query]);
  return matches;
}

export default function StoryBook({ village, lang }: StoryBookProps) {
  const t = COPY[lang];
  const reduce = useMediaQuery('(prefers-reduced-motion: reduce)');
  const single = useMediaQuery('(max-width: 767px)');
  const stageRef = useRef<HTMLDivElement>(null);
  const touchRef = useRef<{ x: number; y: number } | null>(null);
  const [inView, setInView] = useState(false);
  const [everInView, setEverInView] = useState(false);
  const sound = useFlipSound(everInView);
  const playFlip = sound.play;

  /* ---------- Danh sách trang (luôn chẵn: bìa sau rơi vào trang trái) ---------- */
  const pages = useMemo<BookPage[]>(() => {
    const story = buildStoryPages(village, lang);
    const list: BookPage[] = [{ kind: 'cover' }];
    for (const p of story) list.push({ kind: 'image', page: p }, { kind: 'text', page: p });
    list.push({ kind: 'map' }, { kind: 'info' }, { kind: 'back' });
    return list;
  }, [village, lang]);

  const leaves = pages.length / 2;

  /* ---------- Trạng thái ---------- */
  const [f, setF] = useState(0);
  const [anim, setAnim] = useState<null | { from: number; to: number }>(null);
  const [lastDir, setLastDir] = useState<1 | -1>(1);

  useEffect(() => {
    setF(0);
    setAnim(null);
  }, [pages]);

  const busy = anim !== null;

  const go = useCallback(
    (to: number) => {
      if (busy || to === f || to < 0 || to > leaves) return;
      window.dispatchEvent(new Event(STORY_FLIP_EVENT));
      playFlip(to > f ? 1 : -1); // bắt đầu cùng lúc trang bắt đầu xoay; tiến/lùi khác tiếng
      setLastDir(to > f ? 1 : -1);
      if (single || reduce) setF(to);
      else setAnim({ from: f, to });
    },
    [busy, f, leaves, single, reduce, playFlip]
  );

  const onLeafEnd = (e: AnimationEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget || !anim) return; // bỏ qua animation của lớp bóng
    setF(anim.to);
    setAnim(null);
  };

  /* ---------- Phím ←/→ khi sách trong màn hình ---------- */
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setInView(e.isIntersecting);
        if (e.isIntersecting) setEverInView(true);
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') go(f + 1);
      else if (e.key === 'ArrowLeft') go(f - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [inView, go, f]);

  /* ---------- Vuốt ngang ---------- */
  const onTouchStart = (e: TouchEvent) => {
    const p = e.touches[0];
    touchRef.current = { x: p.clientX, y: p.clientY };
  };
  const onTouchEnd = (e: TouchEvent) => {
    const start = touchRef.current;
    touchRef.current = null;
    if (!start) return;
    const p = e.changedTouches[0];
    const dx = p.clientX - start.x;
    const dy = p.clientY - start.y;
    if (Math.abs(dx) < SWIPE_MIN_PX || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    go(f + (dx < 0 ? 1 : -1));
  };

  /* ---------- Tính trang đang hiện ---------- */
  const a = anim?.from ?? f;
  const b = anim?.to ?? f;
  const forward = b >= a;
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  // trang tĩnh bên dưới đã là trang đích; tờ đang lật che lên rồi xoay đi
  const leftIdx = 2 * lo - 1;
  const rightIdx = 2 * hi;
  const leafFront = 2 * lo;
  const leafBack = 2 * hi - 1;

  const closedClass = b === 0 ? st.closedFront : b === leaves ? st.closedBack : '';
  const stackLeft = b > 0 ? Math.min(MAX_STACK, Math.ceil((MAX_STACK * b) / leaves)) : 0;
  const stackRight = b < leaves ? Math.min(MAX_STACK, Math.ceil((MAX_STACK * (leaves - b)) / leaves)) : 0;

  const name = village.name[lang] ?? village.name.vi;
  const total = leaves + 1;

  const page = (i: number, side: Side) =>
    i >= 0 && i < pages.length ? (
      <PageView key={i} page={pages[i]} no={i} side={side} village={village} name={name} lang={lang} fade={reduce} />
    ) : null;

  const arrows = (
    <>
      <button
        type="button"
        className={`${st.arrow} ${st.arrowPrev}`}
        onClick={() => go(f - 1)}
        disabled={busy || f <= 0}
        aria-label={t.prev}
      >
        <ChevronLeft aria-hidden="true" width={22} height={22} />
      </button>
      <button
        type="button"
        className={`${st.arrow} ${st.arrowNext}`}
        onClick={() => go(f + 1)}
        disabled={busy || f >= leaves}
        aria-label={t.next}
      >
        <ChevronRight aria-hidden="true" width={22} height={22} />
      </button>
    </>
  );

  return (
    <section id="cau-chuyen" aria-label={t.kicker} className={st.section}>
      <SectionBackdrop villageId={village.id} part="book" />
      <div ref={stageRef} className={st.stage} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        {single ? (
          /* ================= ĐIỆN THOẠI: một trang ================= */
          <div className={`${st.book} ${st.single}`}>
            <div
              key={f}
              aria-live="polite"
              className={`${st.singlePage} ${f === 0 || f === leaves ? st.singleCover : ''} ${
                reduce ? st.fade : lastDir === 1 ? st.slideNext : st.slidePrev
              }`}
            >
              {f === 0 ? (
                page(0, 'single')
              ) : f === leaves ? (
                page(pages.length - 1, 'single')
              ) : (
                <MobileSpread
                  left={pages[2 * f - 1]}
                  right={pages[2 * f]}
                  no={2 * f}
                  village={village}
                  name={name}
                  lang={lang}
                />
              )}
            </div>
            <div className={st.ribbon} aria-hidden="true" />
            {arrows}
          </div>
        ) : (
          /* ================= MÁY TÍNH: hai trang ================= */
          <div className={`${st.book} ${closedClass}`}>
            <div className={st.ribbon} aria-hidden="true" />

            <div className={`${st.side} ${st.sideLeft} ${hi > 0 ? '' : st.sideHidden}`}>
              <Stack count={stackLeft} />
              <div className={st.slot} aria-live="polite">
                {page(leftIdx, 'left')}
              </div>
            </div>

            <div className={`${st.side} ${st.sideRight} ${lo < leaves ? '' : st.sideHidden}`}>
              <Stack count={stackRight} />
              <div className={st.slot} aria-live="polite">
                {page(rightIdx, 'right')}
              </div>
            </div>

            <div className={`${st.gutter} ${b === 0 || b === leaves ? st.gutterHidden : ''}`} aria-hidden="true" />

            {anim && (
              <div
                aria-hidden="true"
                className={`${st.leaf} ${forward ? st.leafFwd : st.leafBack}`}
                onAnimationEnd={onLeafEnd}
              >
                <div className={st.face}>
                  {page(leafFront, 'right')}
                  <div className={st.shade} />
                </div>
                <div className={`${st.face} ${st.faceBack}`}>
                  {page(leafBack, 'left')}
                  <div className={st.shade} />
                </div>
              </div>
            )}

            {arrows}
          </div>
        )}

        {/* ================= Thanh chấm tiến trình + loa ================= */}
        <div className={st.controls}>
          <ol className={st.dots} aria-label={t.progress}>
            {Array.from({ length: total }, (_, i) => (
              <li key={i} style={{ display: 'contents' }}>
                <button
                  type="button"
                  className={`${st.dot} ${i === b ? st.dotActive : ''}`}
                  onClick={() => go(i)}
                  disabled={busy}
                  aria-label={t.goTo(i + 1, total)}
                  aria-current={i === b ? 'page' : undefined}
                />
              </li>
            ))}
          </ol>

          <button
            type="button"
            className={`${st.sound} ${sound.enabled ? '' : st.soundOff}`}
            onClick={sound.toggle}
            aria-pressed={sound.enabled}
            aria-label={sound.enabled ? t.soundOn : t.soundOff}
            title={sound.enabled ? t.soundOn : t.soundOff}
          >
            {sound.enabled ? (
              <Volume2 aria-hidden="true" width={18} height={18} />
            ) : (
              <VolumeX aria-hidden="true" width={18} height={18} />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
   CHỒNG TRANG (độ dày)
   ===================================================================== */
function Stack({ count }: { count: number }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} aria-hidden="true" className={st.stack} style={{ '--i': count - i } as CSSProperties} />
      ))}
    </>
  );
}

/* =====================================================================
   CÁC MẢNH NỘI DUNG DÙNG CHUNG
   ===================================================================== */
interface Ctx {
  village: Village;
  name: string;
  lang: Lang;
}

function Photo({ src, alt, empty, sizes }: { src?: string; alt: string; empty: string; sizes: string }) {
  return (
    <div className={st.photo}>
      {src ? <Image src={src} alt={alt} fill sizes={sizes} className={st.photoImg} /> : <div className={st.empty}>{empty}</div>}
    </div>
  );
}

/** Phần ảnh của một trang trái (ảnh câu chuyện hoặc bản đồ). */
function PhotoPart({ page, sizes, village, name, lang }: Ctx & { page: BookPage; sizes: string }) {
  const t = COPY[lang];
  const isMap = page.kind === 'map';
  const story = page.kind === 'image' ? page.page : undefined;
  const caption = isMap ? village.address : story?.imageCaption;
  return (
    <>
      <p className={st.label}>{isMap ? t.mapLabel : t.kicker}</p>
      <Photo
        src={isMap ? village.mapImage : story?.image}
        alt={isMap ? `${t.mapLabel} – ${name}` : (story?.title ?? name)}
        empty={isMap ? t.noMap : t.noImage}
        sizes={sizes}
      />
      {caption && <p className={st.caption}>{caption}</p>}
    </>
  );
}

/** Phần chữ của một trang phải (nội dung câu chuyện hoặc thông tin tham quan). */
function TextPart({ page, village, lang, withLabel }: Ctx & { page: BookPage; withLabel: boolean }) {
  const t = COPY[lang];
  const story = page.kind === 'text' ? page.page : undefined;
  return (
    <>
      {withLabel && <p className={st.label}>{t.kicker}</p>}
      <h3 className={st.title}>{story ? story.title : t.infoTitle}</h3>
      <div className={st.rule} aria-hidden="true" />
      <div className={st.text}>
        <div className={st.textInner}>
          {story ? (
            story.text.split('\n').map((para, i) => <p key={i}>{para}</p>)
          ) : (
            <>
              <p>{village.description[lang] ?? village.description.vi}</p>
              {village.address && (
                <p className={st.meta}>
                  <MapPin aria-hidden="true" className={st.metaIcon} />
                  <span>
                    <strong>{t.address}: </strong>
                    {village.address}
                  </span>
                </p>
              )}
              {village.mapUrl && (
                <a href={village.mapUrl} target="_blank" rel="noopener noreferrer" className={st.link}>
                  {t.openMap}
                  <ExternalLink aria-hidden="true" width={14} height={14} />
                </a>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}

/* =====================================================================
   MỘT TRANG SÁCH (máy tính; bìa dùng cho cả điện thoại)
   ===================================================================== */
interface PageViewProps extends Ctx {
  page: BookPage;
  /** số trang (bìa trước = 0) */
  no: number;
  side: Side;
  fade: boolean;
}

function PageView({ page, no, side, village, name, lang, fade }: PageViewProps) {
  const t = COPY[lang];
  const paperSide = side === 'left' ? st.paperLeft : side === 'right' ? st.paperRight : st.paperSingle;
  const sizes = side === 'single' ? '(max-width: 767px) 92vw, 460px' : '(max-width: 1100px) 45vw, 480px';
  const fadeClass = fade ? st.fade : '';

  if (page.kind === 'cover') {
    return (
      <div className={`${st.paper} ${paperSide} ${st.paperCover} ${fadeClass}`}>
        <div className={`${st.inner} ${st.coverInner}`}>
          <p className={st.label}>{t.series}</p>
          <Photo src={getVillagePoster(village)} alt={name} empty={t.noImage} sizes={sizes} />
          <h3 className={st.coverName}>{name}</h3>
        </div>
      </div>
    );
  }

  if (page.kind === 'back') {
    return (
      <div className={`${st.paper} ${paperSide} ${st.paperCover} ${fadeClass}`}>
        <div className={`${st.inner} ${st.backInner}`}>
          <p className={st.backTitle}>{t.endTitle}</p>
          <a href="#trai-nghiem" className={st.backLink}>
            {t.endHint}
            <ChevronDown aria-hidden="true" width={20} height={20} className={st.bounce} />
          </a>
        </div>
      </div>
    );
  }

  const isPhoto = page.kind === 'image' || page.kind === 'map';
  return (
    <div className={`${st.paper} ${paperSide} ${fadeClass}`}>
      <div className={st.inner}>
        {isPhoto ? (
          <PhotoPart page={page} sizes={sizes} village={village} name={name} lang={lang} />
        ) : (
          <TextPart page={page} village={village} name={name} lang={lang} withLabel />
        )}
        <p className={st.pageNo}>— {no} —</p>
      </div>
    </div>
  );
}

/* =====================================================================
   ĐIỆN THOẠI: ảnh trên, chữ dưới trong cùng một trang
   ===================================================================== */
function MobileSpread({ left, right, no, village, name, lang }: Ctx & { left: BookPage; right: BookPage; no: number }) {
  return (
    <div className={`${st.paper} ${st.paperSingle}`}>
      <div className={st.inner}>
        <PhotoPart page={left} sizes="(max-width: 767px) 92vw, 460px" village={village} name={name} lang={lang} />
        <div style={{ height: 18 }} />
        <TextPart page={right} village={village} name={name} lang={lang} withLabel={false} />
        <p className={st.pageNo}>— {no} —</p>
      </div>
    </div>
  );
}
