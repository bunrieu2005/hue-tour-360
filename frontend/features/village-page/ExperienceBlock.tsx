'use client';

/**
 * BƯỚC VÀO LÀNG NGHỀ: cuốn sổ bên trái (book, id="cau-chuyen"), bốn tranh bên phải (id="trai-nghiem")
 * Bốn tranh vuông treo sào tre: 360° · làm thử · lộ trình · đặt lịch (khung tranh: components/tranh-treo).
 * Mục chưa làm xong hiện "Sắp mở", bấm vào thì có thông báo. Muốn mở khóa:
 *   - 360°: đặt hasVR360: true trong data/editorial của làng
 *   - làm thử: thêm loại hoạt động vào ACTIVITY_READY (và gắn giao diện trong features/tour/VillageTour.tsx)
 * Đổi ảnh, hình vẽ của làng: data/tranh-lang.ts.
 */

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, Lock } from 'lucide-react';
import type { Village } from '@/data/villages';
import { TRANH_LANG } from '@/data/tranh-lang';
import TranhTreo, { hinhLang, type TamTranh } from '@/components/tranh-treo/TranhTreo';
import VRDialog from '@/features/editorial/VRDialog';
import s from './VillagePage.module.css';
import e from './ExperienceBlock.module.css';
import SectionBackdrop from './SectionBackdrop';

/** Hoạt động thủ công đã có giao diện chơi được (xem VillageTour). */
const ACTIVITY_READY: Village['activity']['type'][] = ['painting', 'sequencing', 'incense'];

const ACTIVITY_DESC: Record<Village['activity']['type'], { vi: string; en: string }> = {
  painting: {
    vi: 'Quét mực lên ván khắc, in ra giấy rồi tự tay tô màu, ngay trên màn hình.',
    en: 'Ink the woodblock, print it on paper, then colour it in, right on your screen.',
  },
  sequencing: {
    vi: 'Nhuộm cuống tre, đục cánh, xâu hoa rồi buộc thành một cành, ngay trên màn hình.',
    en: 'Dye the stems, cut the petals, thread the blossoms and tie a branch, right on your screen.',
  },
  incense: {
    vi: 'Chọn vị, nhào bột, lăn hương rồi đem phơi nắng, ngay trên màn hình.',
    en: 'Blend, knead, roll and sun-dry your own incense, right on your screen.',
  },
  crafting: {
    vi: 'Xếp từng lớp lá, chọn câu thơ để làm một chiếc nón bài thơ.',
    en: 'Layer the leaves and pick a verse to make a poem hat.',
  },
  pottery: {
    vi: 'Nặn một chiếc bình từ khối đất, từng bước trên bàn xoay.',
    en: 'Shape a pot from a lump of clay, step by step on the wheel.',
  },
  weaving: {
    vi: 'Chọn màu sợi và dệt lại một mẫu hoa văn zèng.',
    en: 'Pick thread colours and weave a zeng pattern.',
  },
};

const COPY = {
  vi: {
    heading: 'Bước vào làng nghề',
    vr: 'Tham quan 360°',
    vrDesc: 'Dạo quanh xưởng nghề như đang có mặt tại làng.',
    vrName: 'Vào xưởng',
    vrCta: ['Vào', 'xem'] as [string, string],
    closeVr: 'Đóng tham quan 360°',
    open: ['Làm', 'thử'] as [string, string],
    openSub: 'Tự tay làm thử',
    itinerary: 'Lộ trình một buổi sáng',
    itineraryDesc: 'Từ 7h30 đến 11h30: về làng, gặp nghệ nhân, làm thử rồi mang thành phẩm về.',
    itineraryName: 'Lộ trình',
    itinerarySub: 'Một buổi sáng',
    itineraryCta: ['Xem', 'ngay'] as [string, string],
    booking: 'Đặt lịch trải nghiệm',
    bookingDesc: 'Hẹn nghệ nhân để tự tay làm nghề tại xưởng.',
    bookingName: 'Đặt lịch',
    bookingSub: 'Hẹn nghệ nhân',
    bookingCta: ['Hẹn', 'ngay'] as [string, string],
    done: ['Đã', 'làm'] as [string, string],
    soon: ['Sắp', 'mở'] as [string, string],
    lockTitle: (muc: string) => `${muc} chưa mở`,
    lockText: (lang: string) => `Nhóm HueCraft đang chuẩn bị phần này cho ${lang}. Trong lúc chờ, mời bạn xem thử ở Làng Sình, nơi đã có đủ tham quan 360° và tô tranh.`,
    lockGo: 'Sang Làng Sình',
    lockClose: 'Để sau',
  },
  en: {
    heading: 'Step into the village',
    vr: '360° tour',
    vrDesc: 'Walk through the workshop as if you were there.',
    vrName: 'Visit',
    vrCta: ['Step', 'in'] as [string, string],
    closeVr: 'Close 360° tour',
    open: ['Try', 'it'] as [string, string],
    openSub: 'Try it by hand',
    itinerary: 'A morning in the village',
    itineraryDesc: '7:30 to 11:30: meet the artisan, try the craft and take home what you make.',
    itineraryName: 'Itinerary',
    itinerarySub: 'One morning',
    itineraryCta: ['See', 'it'] as [string, string],
    booking: 'Book an experience',
    bookingDesc: 'Arrange a hands-on session with the artisan.',
    bookingName: 'Book',
    bookingSub: 'Meet the artisan',
    bookingCta: ['Book', 'now'] as [string, string],
    done: ['All', 'done'] as [string, string],
    soon: ['Open', 'soon'] as [string, string],
    lockTitle: (muc: string) => `${muc}: not open yet`,
    lockText: (lang: string) => `The HueCraft team is still preparing this for ${lang}. Meanwhile, try Sinh Village, where the 360° tour and the painting activity are ready.`,
    lockGo: 'Go to Sinh Village',
    lockClose: 'Maybe later',
  },
};

interface ExperienceBlockProps {
  village: Village;
  lang: 'vi' | 'en';
  hasVR360: boolean;
  /** cuốn sổ câu chuyện, đặt cạnh bốn tranh */
  book: ReactNode;
  /** Giao diện hoạt động làm thử, mở toàn màn hình; gọi close để đóng */
  activity?: (close: () => void) => ReactNode;
  activityDone?: boolean;
  onItinerary: () => void;
  onBooking: () => void;
}

export default function ExperienceBlock({
  village,
  lang,
  hasVR360,
  book,
  activity,
  activityDone = false,
  onItinerary,
  onBooking,
}: ExperienceBlockProps) {
  const t = COPY[lang];
  const [vrOpen, setVrOpen] = useState(false);
  const closeVr = useCallback(() => setVrOpen(false), []);

  // Trò làm thử nổi toàn màn hình. Mở rồi thì giữ nguyên bên trong, lỡ đóng mở lại vẫn còn bức tranh đang làm dở
  const gameRef = useRef<HTMLDialogElement>(null);
  const [gameReady, setGameReady] = useState(false);
  const [gameOpen, setGameOpen] = useState(false);
  const openGame = () => {
    setGameReady(true);
    setGameOpen(true);
    gameRef.current?.showModal();
  };
  const closeGame = useCallback(() => {
    gameRef.current?.close();
    setGameOpen(false); // mở khóa cuộn ngay, để cửa sổ mở kế tiếp (lộ trình) tự khóa lại đúng cách
  }, []);
  useEffect(() => {
    if (!gameOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [gameOpen]);

  // Tới từ nút "Làm thử" ở trang chủ (#lam-thu): mở trò luôn, đóng lại thì khách đang ở đúng phần trải nghiệm
  useEffect(() => {
    if (window.location.hash !== '#lam-thu' || !gameRef.current) return;
    window.history.replaceState(window.history.state, '', '#trai-nghiem');
    document.getElementById('trai-nghiem')?.scrollIntoView();
    setGameReady(true);
    setGameOpen(true);
    gameRef.current.showModal();
  }, []);

  // Thông báo "chưa mở": dùng <dialog> gốc của trình duyệt (tự lo phím Esc, tiêu điểm, lớp phủ)
  const lockRef = useRef<HTMLDialogElement>(null);
  const [lockedItem, setLockedItem] = useState('');
  const showLock = (muc: string) => {
    setLockedItem(muc);
    lockRef.current?.showModal();
  };

  const ve = TRANH_LANG[village.id];
  const activityTitle = village.activity.title[lang] ?? village.activity.title.vi;
  const hasActivity = Boolean(activity) && ACTIVITY_READY.includes(village.activity.type);

  const nhan = (ten: string, moTa: string, dau: [string, string]) => `${ten}. ${moTa} (${dau.join(' ')})`;
  const dauLam = !hasActivity ? t.soon : activityDone ? t.done : t.open;
  const dauVr = hasVR360 ? t.vrCta : t.soon;

  const tranh: TamTranh[] = [
    {
      id: 'vr', ten: t.vrName, phu: t.vr, dau: dauVr, nhan: nhan(t.vr, t.vrDesc, dauVr),
      trangThai: hasVR360 ? undefined : 'khoa',
      van: 'tia', nen: '#2f6b66', dam: '#25574f',
      anh: ve?.anh?.vr,
      hinh: ve?.anh
        ? [{ src: '/ban-do/nha.webp', co: [493, 365], rong: 39, trai: 4, day: 4 }]
        : [
          { src: '/ban-do/cau.webp', co: [413, 541], rong: 31, trai: 5, day: 13 },
          { src: '/ban-do/tre.webp', co: [413, 541], rong: 31, phai: 5, day: 11 },
          { src: '/ban-do/nha.webp', co: [493, 365], rong: 67, trai: 16.5, day: 6 },
        ],
      onClick: () => (hasVR360 ? setVrOpen(true) : showLock(t.vr)),
    },
    {
      id: 'activity', ten: ve?.viec[lang] ?? activityTitle, phu: t.openSub, dau: dauLam,
      nhan: nhan(activityTitle, ACTIVITY_DESC[village.activity.type][lang], dauLam),
      trangThai: !hasActivity ? 'khoa' : activityDone ? 'xong' : undefined,
      van: ve?.van ?? 'vay', nen: '#b5382a', dam: '#8f2a1f',
      anh: ve?.anh?.lam,
      hinh: ve?.anh
        ? [{ src: `${ve.tho}.webp`, noi: `${ve.tho}-noi.webp`, co: [461, 614], rong: 35, trai: 4, day: 4 }]
        : ve ? hinhLang(ve.art, ve.tho) : [],
      onClick: hasActivity ? openGame : () => showLock(activityTitle),
    },
    {
      id: 'itinerary', ten: t.itineraryName, phu: t.itinerarySub, dau: t.itineraryCta, nhan: nhan(t.itinerary, t.itineraryDesc, t.itineraryCta),
      van: 'duong', nen: '#e6ad3c', dam: '#c98a1d', chu: '#2a1b12',
      anh: ve?.anh?.loTrinh,
      hinh: ve?.anh
        ? [{ src: '/lo-trinh/xe.webp', co: [589, 374], rong: 46, trai: 4, day: 4 }]
        : [
          { src: '/ban-do/nui1.webp', co: [877, 525], rong: 70, phai: 4, day: 24 },
          { src: '/lo-trinh/xe.webp', co: [589, 374], rong: 66, trai: 8, day: 6 },
        ],
      onClick: onItinerary,
    },
    {
      id: 'booking', ten: t.bookingName, phu: t.bookingSub, dau: t.bookingCta, nhan: nhan(t.booking, t.bookingDesc, t.bookingCta),
      van: 'hoa', nen: '#5a3d73', dam: '#46305b',
      anh: ve?.anh?.datLich,
      hinh: ve?.anh
        ? [{ src: '/lo-trinh/khaytra.webp', co: [525, 365], rong: 40, trai: 4, day: 4 }]
        : [
          { src: '/ban-do/nha.webp', co: [493, 365], rong: 58, phai: 5, day: 15 },
          { src: '/lo-trinh/khaytra.webp', co: [525, 365], rong: 44, trai: 6, day: 5 },
        ],
      onClick: onBooking,
    },
  ];

  return (
    <section aria-labelledby="trai-nghiem-title" className={e.section}>
      <div className={e.backdrop}>
        <SectionBackdrop villageId={village.id} part="materials" />
      </div>

      <div className={e.layout}>
        <h2 id="trai-nghiem-title" className={e.heading}>{t.heading}</h2>
        {book}
        <div id="trai-nghiem" className={e.tranh}><TranhTreo tranh={tranh} /></div>
      </div>

      {hasActivity && (
        <dialog ref={gameRef} id="lam-thu" aria-label={activityTitle} className={e.game} onClose={() => setGameOpen(false)}>
          {gameReady && activity?.(closeGame)}
        </dialog>
      )}

      <dialog
        ref={lockRef}
        aria-labelledby="trai-nghiem-khoa"
        className={e.lock}
        onClick={(ev) => ev.target === ev.currentTarget && ev.currentTarget.close()}
      >
        <div className={e.lockBody}>
          <Lock aria-hidden="true" className={e.lockIcon} />
          <h3 id="trai-nghiem-khoa" className={`${s.fDisplay} ${e.lockTitle}`}>{t.lockTitle(lockedItem)}</h3>
          <p className={e.lockText}>{t.lockText(village.name[lang].normalize('NFC'))}</p>
          <div className={e.lockActions}>
            <Link href="/village/sinh-painting#trai-nghiem" className={e.primary}>
              {t.lockGo}
              <ArrowRight aria-hidden="true" />
            </Link>
            <button type="button" className={e.lockClose} onClick={() => lockRef.current?.close()}>{t.lockClose}</button>
          </div>
        </div>
      </dialog>

      {hasVR360 && <VRDialog open={vrOpen} onClose={closeVr} label={t.vr} closeLabel={t.closeVr} />}
    </section>
  );
}
