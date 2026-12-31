'use client';

/**
 * CUỐN SÁCH CÂU CHUYỆN LÀNG NGHỀ (id="cau-chuyen")
 *
 * Cấu trúc trang (không đổi): bìa trước → [ảnh | chữ] × n → [bản đồ | thông tin] → bìa sau.
 * Vị trí `f` = số tờ đã lật (0 = bìa trước … leaves = bìa sau), dùng chung cho mọi màn hình.
 *
 * Trên trang chỉ hiện sổ đóng; bấm vào thì sổ mở toàn màn hình trong <dialog> (nền mờ, che navbar).
 * Bấm ảnh trong sổ: ảnh phóng to trong một <dialog> thứ hai. Esc / bấm ra ngoài để đóng.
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
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type AnimationEvent,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type TouchEvent,
} from 'react';
import Image from 'next/image';
import {
  BookOpen,
  Brush,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MapPin,
  Navigation,
  Route,
  Users,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { VisitInfoItem, Village } from '@/data/villages';
import { buildStoryPages, type StoryPage } from '@/data/storybook/storyPages';
import { getVillagePoster } from '@/data/storybook/bookImages';
import { useFlipSound } from './useFlipSound';
import st from './StoryBook.module.css';
import SectionBackdrop from './SectionBackdrop';

/** Sự kiện phát ra mỗi lần lật trang (khối nghệ nhân nghe để dừng audio). */
export const STORY_FLIP_EVENT = 'huecraft:story-flip';

const SIZES_SPREAD = '(max-width: 1560px) 48vw, 750px';
/** trang có 2 ảnh: mỗi ảnh nhỏ hơn */
const SIZES_PAIR = '(max-width: 767px) 92vw, (max-width: 1560px) 32vw, 500px';
const SIZES_SINGLE = '(max-width: 767px) 92vw, 460px';
const SWIPE_MIN_PX = 48;
const MAX_STACK = 3;

const VISIT_ICONS: Record<VisitInfoItem['icon'], typeof MapPin> = {
  people: Users,
  distance: Route,
  activity: Brush,
  season: CalendarDays,
};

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
    directions: 'Chỉ đường',
    noMap: 'Chưa có ảnh bản đồ',
    endTitle: 'Hết chương làng nghề.',
    endHint: 'Cuộn xuống để trải nghiệm',
    mapLabel: 'Bản đồ',
    openBook: 'Mở sổ',
    resume: 'Đọc tiếp',
    close: 'Đóng sổ',
    zoom: 'Phóng to ảnh',
    closePhoto: 'Đóng ảnh',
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
    directions: 'Get directions',
    noMap: 'No map image yet',
    endTitle: 'End of the village chapter.',
    endHint: 'Scroll down to experience',
    mapLabel: 'Map',
    openBook: 'Open the book',
    resume: 'Continue reading',
    close: 'Close the book',
    zoom: 'Enlarge photo',
    closePhoto: 'Close photo',
  },
};

type BookPage =
  | { kind: 'cover' }
  | { kind: 'image'; page: StoryPage }
  | { kind: 'text'; page: StoryPage }
  | { kind: 'map' }
  | { kind: 'info' }
  | { kind: 'back' };

interface ZoomPhoto {
  src: string;
  alt: string;
  caption?: string;
  size: [number, number];
}
/** Mở ảnh phóng to; null = ảnh không bấm được (bìa sổ trên trang). */
const ZoomContext = createContext<{ open: (photo: ZoomPhoto) => void; label: string } | null>(null);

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
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [reading, setReading] = useState(false);
  const [zoom, setZoom] = useState<ZoomPhoto | null>(null);
  const touchRef = useRef<{ x: number; y: number } | null>(null);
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

  /* ---------- Mở / đóng sổ toàn màn hình ---------- */
  const goRef = useRef(go);
  goRef.current = go;
  const atCoverRef = useRef(true);
  atCoverRef.current = f === 0;

  useEffect(() => {
    if (!reading) return;
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // lần đầu mở: hiện bìa một nhịp rồi tự lật sang trang đầu
    const timer = atCoverRef.current ? window.setTimeout(() => goRef.current(1), 420) : undefined;
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [reading]);

  const openReader = () => {
    setReading(true);
    // cảm ứng (không có rê chuột): khởi động âm thanh sau khi sổ đã bắt đầu nổi lên
    window.setTimeout(sound.prime, 120);
  };
  const closeReader = useCallback(() => dialogRef.current?.close(), []);
  const onReaderClosed = () => {
    setReading(false);
    setZoom(null);
    setAnim(null);
    // đang lật dở thì coi như đã tới trang đích; đọc hết sổ thì lần sau mở lại từ bìa
    setF((cur) => {
      const at = anim?.to ?? cur;
      return at >= leaves ? 0 : at;
    });
  };
  /** Bấm vào khoảng trống quanh sổ để đóng. */
  const onBackdrop = (e: MouseEvent) => {
    if (e.target === e.currentTarget) closeReader();
  };
  /** Link ở bìa sau: đóng sổ rồi mới cuộn tới phần trải nghiệm. */
  const goExperience = (e: MouseEvent) => {
    if (!(e.target as HTMLElement).closest('a[href="#trai-nghiem"]')) return;
    e.preventDefault();
    closeReader();
    window.setTimeout(() => document.getElementById('trai-nghiem')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }), 60);
  };

  // điện thoại: sang trang mới thì về đầu trang
  useEffect(() => {
    dialogRef.current?.scrollTo(0, 0);
  }, [f]);

  /* ---------- Nạp tiếng lật khi sách vào màn hình ---------- */
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setEverInView(true);
      },
      { rootMargin: '600px 0px' } // sớm hơn một chút để tiếng sẵn sàng trước khi bấm
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* ---------- Phím ←/→ khi đang đọc ---------- */
  useEffect(() => {
    if (!reading || zoom) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') go(f + 1);
      else if (e.key === 'ArrowLeft') go(f - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [reading, zoom, go, f]);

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
  const zoomApi = useMemo(() => ({ open: setZoom, label: t.zoom }), [t.zoom]);

  const page = (i: number, side: Side, still = false) =>
    i >= 0 && i < pages.length ? (
      <PageView key={i} page={pages[i]} no={i} side={side} village={village} name={name} lang={lang} fade={reduce} still={still} />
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

      {/* ================= Trên trang: sổ đóng ================= */}
      <div ref={stageRef} className={st.stage}>
        {/* khởi động âm thanh mất tới ~250 ms ở lần đầu: làm khi rê chuột tới, không đợi lúc bấm */}
        <div className={st.closedBook} onMouseEnter={sound.prime}>
          <PageView page={pages[0]} no={0} side="single" village={village} name={name} lang={lang} fade={false} />
          <button type="button" className={st.openArea} onClick={openReader} aria-label={`${t.openBook}: ${name}`} />
        </div>
        <button type="button" className={st.openBtn} onClick={openReader} onMouseEnter={sound.prime}>
          <BookOpen aria-hidden="true" width={18} height={18} />
          {f > 0 ? t.resume : t.openBook}
        </button>
      </div>

      {/* ================= Sổ mở toàn màn hình ================= */}
      <dialog
        ref={dialogRef}
        className={st.reader}
        aria-label={`${t.kicker}: ${name}`}
        onClose={(e) => e.target === e.currentTarget && onReaderClosed()}
        onClick={onBackdrop}
      >
      {reading && (
      <ZoomContext.Provider value={zoomApi}>
      <button type="button" className={st.close} onClick={closeReader} aria-label={t.close} title={t.close}>
        <X aria-hidden="true" width={22} height={22} />
      </button>
      <div className={`${st.stage} ${st.readerStage}`} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} onClick={goExperience}>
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
                  {page(leafFront, 'right', true)}
                  <div className={st.shade} />
                </div>
                <div className={`${st.face} ${st.faceBack}`}>
                  {page(leafBack, 'left', true)}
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
      {/* tải sẵn ảnh các tờ kế bên để khi lật ảnh đã có, không bị chớp */}
      <div className={st.preload} aria-hidden="true">
        {[b - 1, b + 1, b + 2].map((n) => {
          const next = pages[2 * n - 1];
          if (next?.kind !== 'image' || !next.page.image) return null;
          const { image, imageSize, secondImage } = next.page;
          const photos = [{ src: image, size: imageSize }, ...(secondImage ? [secondImage] : [])];
          return photos.map(({ src, size }) => (
            <Image
              key={src + n}
              src={src}
              alt=""
              width={size?.[0] ?? 1800}
              height={size?.[1] ?? 1200}
              sizes={secondImage ? SIZES_PAIR : single ? SIZES_SINGLE : SIZES_SPREAD}
              loading="eager"
            />
          ));
        })}
      </div>
      {zoom && <Lightbox photo={zoom} closeLabel={t.closePhoto} onClose={() => setZoom(null)} />}
      </ZoomContext.Provider>
      )}
      </dialog>
    </section>
  );
}

/* =====================================================================
   ẢNH PHÓNG TO
   ===================================================================== */
function Lightbox({ photo, closeLabel, onClose }: { photo: ZoomPhoto; closeLabel: string; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (ref.current && !ref.current.open) ref.current.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      className={st.lightbox}
      aria-label={photo.alt}
      onClose={onClose}
      onClick={(e) => {
        e.stopPropagation(); // không để sổ phía sau đóng theo
        ref.current?.close();
      }}
    >
      <button type="button" className={st.close} aria-label={closeLabel} title={closeLabel}>
        <X aria-hidden="true" width={22} height={22} />
      </button>
      <figure className={st.zoomFigure}>
        <Image src={photo.src} alt={photo.alt} width={photo.size[0]} height={photo.size[1]} sizes="100vw" className={st.zoomImg} />
        {photo.caption && <figcaption className={st.zoomCaption}>{photo.caption}</figcaption>}
      </figure>
    </dialog>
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

/** Ảnh hiện trọn vẹn theo đúng tỉ lệ gốc (không cắt), khung viền ôm sát ảnh. */
function Photo({
  src,
  alt,
  empty,
  sizes,
  size = [1800, 1200],
  caption,
}: {
  src?: string;
  alt: string;
  empty: string;
  sizes: string;
  size?: [number, number];
  caption?: string;
}) {
  const zoom = useContext(ZoomContext);
  const openZoom = zoom && src ? () => zoom.open({ src, alt, caption, size }) : undefined;
  return (
    <div className={st.photo}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          width={size[0]}
          height={size[1]}
          sizes={sizes}
          loading={zoom ? 'eager' : 'lazy'}
          decoding={zoom ? 'sync' : 'async'} // trong sổ: vẽ ảnh cùng lúc với trang, không hiện trễ một nhịp
          className={`${st.photoImg} ${openZoom ? st.zoomable : ''}`}
          {...(openZoom && {
            role: 'button',
            tabIndex: 0,
            'aria-label': `${zoom?.label}: ${alt}`,
            onClick: openZoom,
            onKeyDown: (e: KeyboardEvent<HTMLImageElement>) => {
              if (e.key !== 'Enter' && e.key !== ' ') return;
              e.preventDefault();
              openZoom();
            },
          })}
        />
      ) : (
        <div className={st.empty}>{empty}</div>
      )}
    </div>
  );
}

/** Google Maps nhúng; `still` = đang nằm trên tờ giấy lật, chỉ hiện khung chờ để không tải bản đồ hai lần. */
function LiveMap({ query, title, lang, still }: { query: string; title: string; lang: Lang; still: boolean }) {
  return (
    <div className={st.map}>
      <MapPin aria-hidden="true" width={28} height={28} className={st.mapWait} />
      {!still && (
        <iframe
          src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&z=15&hl=${lang}&output=embed`}
          title={title}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      )}
    </div>
  );
}

/** Phần ảnh của một trang trái (ảnh câu chuyện hoặc bản đồ). */
function PhotoPart({ page, sizes, village, name, lang, still = false }: Ctx & { page: BookPage; sizes: string; still?: boolean }) {
  const t = COPY[lang];
  const isMap = page.kind === 'map';
  const story = page.kind === 'image' ? page.page : undefined;
  const caption = isMap ? village.address : story?.imageCaption;
  const second = story?.secondImage;
  const photo = (
    <Photo
      src={isMap ? village.mapImage : story?.image}
      alt={isMap ? `${t.mapLabel} – ${name}` : (story?.imageCaption ?? story?.title ?? name)}
      empty={isMap ? t.noMap : t.noImage}
      sizes={second ? SIZES_PAIR : sizes}
      size={story?.imageSize}
      caption={caption}
    />
  );
  const upright = story?.imageSize && story.imageSize[1] > story.imageSize[0];
  return (
    <>
      <p className={st.label}>{isMap ? t.mapLabel : t.kicker}</p>
      {isMap && village.mapQuery ? (
        <LiveMap query={village.mapQuery} title={`${t.mapLabel} – ${name}`} lang={lang} still={still} />
      ) : (
        <div className={st.figure}>
          {second ? (
            <div className={`${st.pair} ${upright ? st.pairRow : ''}`}>
              {photo}
              <Photo src={second.src} alt={second.alt} empty={t.noImage} sizes={SIZES_PAIR} size={second.size} caption={second.alt} />
            </div>
          ) : (
            photo
          )}
          {caption && <p className={st.caption}>{caption}</p>}
        </div>
      )}
    </>
  );
}

function VisitRow({ Icon, label, value }: { Icon: typeof MapPin; label: string; value: string }) {
  return (
    <div className={st.visitRow}>
      <Icon aria-hidden="true" className={st.visitIcon} />
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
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
            story.text.split('\n').map((para, i) => (
              <p key={i} className={/^\d+\. /.test(para) ? st.step : undefined}>
                {para}
              </p>
            ))
          ) : (
            <>
              <p>{village.description[lang] ?? village.description.vi}</p>
              <dl className={st.visit}>
                {village.address && <VisitRow Icon={MapPin} label={t.address} value={village.address} />}
                {village.visitInfo?.map((item) => (
                  <VisitRow key={item.icon} Icon={VISIT_ICONS[item.icon]} label={item.label[lang]} value={item.value[lang]} />
                ))}
              </dl>
              <div className={st.actions}>
                {village.mapQuery && (
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(village.mapQuery)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${st.link} ${st.linkPrimary}`}
                  >
                    <Navigation aria-hidden="true" width={14} height={14} />
                    {t.directions}
                  </a>
                )}
                {(village.mapQuery || village.mapUrl) && (
                  <a
                    href={
                      village.mapQuery
                        ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(village.mapQuery)}`
                        : village.mapUrl
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className={st.link}
                  >
                    {t.openMap}
                    <ExternalLink aria-hidden="true" width={14} height={14} />
                  </a>
                )}
              </div>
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
  /** trang nằm trên tờ đang lật */
  still?: boolean;
}

function PageView({ page, no, side, village, name, lang, fade, still }: PageViewProps) {
  const t = COPY[lang];
  const paperSide = side === 'left' ? st.paperLeft : side === 'right' ? st.paperRight : st.paperSingle;
  const sizes = side === 'single' ? SIZES_SINGLE : SIZES_SPREAD;
  const fadeClass = fade ? st.fade : '';

  if (page.kind === 'cover') {
    return (
      <div className={`${st.paper} ${paperSide} ${st.paperCover} ${fadeClass}`}>
        <div className={`${st.inner} ${st.coverInner}`}>
          <p className={st.label}>{t.series}</p>
          <Photo src={getVillagePoster(village)} alt={name} empty={t.noImage} sizes={sizes} size={[1587, 2245]} />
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
          <PhotoPart page={page} sizes={sizes} village={village} name={name} lang={lang} still={still} />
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
        <PhotoPart page={left} sizes={SIZES_SINGLE} village={village} name={name} lang={lang} />
        <div style={{ height: 18 }} />
        <TextPart page={right} village={village} name={name} lang={lang} withLabel={false} />
        <p className={st.pageNo}>— {no} —</p>
      </div>
    </div>
  );
}
