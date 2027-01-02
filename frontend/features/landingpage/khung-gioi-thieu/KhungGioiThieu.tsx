'use client';

/**
 * POSTER GIỚI THIỆU Ở ĐẦU TRANG CHỦ (bên phải tiêu đề)
 * Kiểu poster của ứng dụng: nền màu dịu, một câu ngắn, điện thoại hiện màn hình thật của web.
 *
 * - Sửa chữ, màu nền, đường dẫn: mảng POSTER bên dưới.
 * - Ảnh màn hình: public/trang-chu-gioi-thieu/ (đổi giao diện trang làng thì chụp lại).
 * - Tự chuyển sau THOI_GIAN giây; dừng khi rê chuột, dùng bàn phím hoặc khung ở ngoài màn hình.
 * - Điện thoại: vuốt ngang. Khách bật "giảm chuyển động": không tự chạy.
 */

import { useEffect, useRef, useState, type CSSProperties, type TouchEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Language } from '@/context/LanguageContext';
import s from './KhungGioiThieu.module.css';

const THOI_GIAN = 4;
const ANH = '/trang-chu-gioi-thieu';
const FANPAGE = 'https://www.facebook.com/profile.php?id=61555166211945';

type Lang = 'vi' | 'en' | 'ja';
type Chu = [cau: string, nut: string];

interface Poster {
  id: string;
  /** cách xếp chữ và điện thoại */
  kieu: 'ngang' | 'phai' | 'trai' | 'giua';
  nen: string;
  mau: string;
  href: string;
  /** ảnh màn hình; tấm fanpage tự dựng nên không có */
  man?: Record<'vi' | 'en', string>;
  chu: Record<Lang, Chu>;
}

const POSTER: Poster[] = [
  {
    id: 'fanpage',
    kieu: 'giua',
    nen: '#fbf0cd',
    mau: '#4d2b1b',
    href: FANPAGE,
    chu: {
      vi: ['Theo dõi HueCraft trên Facebook', 'Mở fanpage'],
      en: ['Follow HueCraft on Facebook', 'Open our page'],
      ja: ['FacebookでHueCraftをフォロー', 'ページを開く'],
    },
  },
  {
    id: '360',
    kieu: 'ngang',
    nen: '#dfe9da',
    mau: '#2c4a38',
    href: '/village/sinh-painting#trai-nghiem',
    man: { vi: `${ANH}/man-360.webp`, en: `${ANH}/man-360.webp` },
    chu: {
      vi: ['Ghé xưởng tranh Làng\u00a0Sình qua tour 360°', 'Vào xem'],
      en: ['Step inside the Sinh print workshop in 360°', 'Take a look'],
      ja: ['シン村の版画工房を360°で訪ねる', '見てみる'],
    },
  },
  {
    id: 'cau-chuyen',
    kieu: 'phai',
    nen: '#f8e1d6',
    mau: '#75382a',
    href: '/village/thanh-tien-paper-flower#cau-chuyen',
    man: { vi: `${ANH}/man-so-vi.webp`, en: `${ANH}/man-so-en.webp` },
    chu: {
      vi: ['Lật sổ, đọc chuyện làng hoa', 'Mở sổ'],
      en: ['Turn the pages of a paper flower village', 'Read it'],
      ja: ['紙花の村の物語をめくる', '本を開く'],
    },
  },
  {
    id: 'nghe-nhan',
    kieu: 'trai',
    nen: '#e7e0f1',
    mau: '#46376b',
    href: '/village/thuy-xuan-incense#nghe-nhan',
    man: { vi: `${ANH}/man-gap-nghe-nhan-vi.webp`, en: `${ANH}/man-gap-nghe-nhan-en.webp` },
    chu: {
      vi: ['Gặp những người giữ nghề', 'Gặp mệ Tuyết'],
      en: ['Meet the people who keep the craft', 'Say hello'],
      ja: ['伝統を守る人に会う', '職人に会う'],
    },
  },
];

const ANH_PAGE = [
  '/hoagiaythanhtien-img/bao-hoa-giay-3.webp',
  '/huongthuyxuan-img/bao-huong-thuy-xuan-8.webp',
  '/tranhlangsinh-img/bao-lang-sinh-9.webp',
];

const NHAN: Record<Lang, { khung: string; tabMoi: string }> = {
  vi: { khung: 'Giới thiệu HueCraft', tabMoi: 'mở trong tab mới' },
  en: { khung: 'What HueCraft offers', tabMoi: 'opens in a new tab' },
  ja: { khung: 'HueCraftのご紹介', tabMoi: '新しいタブで開きます' },
};

/** màn hình fanpage: ảnh bìa, logo và tên page */
function ManFanpage() {
  return (
    <span className={s.page} aria-hidden="true">
      <span className={s.bia}>
        <Image src={`${ANH}/fanpage-bia.webp`} alt="" fill priority sizes="320px" draggable={false} />
      </span>
      <Image className={s.logo} src={`${ANH}/fanpage-logo.webp`} alt="" width={202} height={202} priority draggable={false} />
      <b>HueCraft</b>
      <span className={s.luoi}>
        {ANH_PAGE.map((src) => (
          <span key={src}>
            <Image src={src} alt="" fill sizes="110px" draggable={false} />
          </span>
        ))}
      </span>
    </span>
  );
}

export default function KhungGioiThieu({ language }: { language: Language }) {
  const lang: Lang = language === 'sign' ? 'vi' : language;
  const khungRef = useRef<HTMLElement>(null);
  const vuotX = useRef<number | null>(null);
  const [dang, setDang] = useState(0);
  const [trongManHinh, setTrongManHinh] = useState(false);

  useEffect(() => {
    const el = khungRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setTrongManHinh(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const doi = (buoc: number) => setDang((i) => (i + buoc + POSTER.length) % POSTER.length);

  const vuotXong = (e: TouchEvent) => {
    if (vuotX.current === null) return;
    const dx = e.changedTouches[0].clientX - vuotX.current;
    vuotX.current = null;
    if (Math.abs(dx) > 45) doi(dx < 0 ? 1 : -1);
  };

  return (
    <section ref={khungRef} className={s.vo} aria-label={NHAN[lang].khung} data-chay={trongManHinh || undefined} data-ngon={lang}>
      <div
        className={s.khung}
        onTouchStart={(e) => {
          vuotX.current = e.touches[0].clientX;
        }}
        onTouchEnd={vuotXong}
        onTouchCancel={() => {
          vuotX.current = null;
        }}
      >
        {POSTER.map((p, i) => {
          const [cau, nut] = p.chu[lang];
          const ngoai = p.href.startsWith('http');
          return (
            <Link
              key={p.id}
              href={p.href}
              className={s.tam}
              style={{ '--nen': p.nen, '--mau': p.mau } as CSSProperties}
              data-kieu={p.kieu}
              data-dang={i === dang || undefined}
              draggable={false}
              {...(ngoai && { target: '_blank', rel: 'noopener noreferrer' })}
            >
              <span className={s.chu}>
                <strong>{cau}</strong>
                <span className={s.nut}>
                  {nut}
                  <ArrowRight aria-hidden="true" />
                  {ngoai && <span className="sr-only"> ({NHAN[lang].tabMoi})</span>}
                </span>
              </span>
              <span className={s.may}>
                <span className={s.man}>
                  {p.man ? (
                    <Image
                      src={p.man[lang === 'vi' ? 'vi' : 'en']}
                      alt=""
                      fill
                      sizes={p.kieu === 'ngang' ? '520px' : '260px'}
                      draggable={false}
                    />
                  ) : (
                    <ManFanpage />
                  )}
                </span>
              </span>
            </Link>
          );
        })}
      </div>

      <div className={s.cham}>
        {POSTER.map((p, i) => (
          <button key={p.id} type="button" onClick={() => setDang(i)} aria-pressed={i === dang} aria-label={p.chu[lang][0]}>
            <span>{i === dang && <i style={{ animationDuration: `${THOI_GIAN}s` }} onAnimationEnd={() => doi(1)} />}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
