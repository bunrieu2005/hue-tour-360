'use client';

/**
 * SECTION VÒNG XOAY – TRANG CHỦ
 * Hiện ngay sau danh sách card làng nghề (xem LanguageSelection.tsx).
 *
 * Ảnh dùng (public/trang-chu-hero/):
 *   1-vong-xoay-huecraft.webp       – vòng xoay (đã cắt tròn, nền trong suốt)
 *   2-nen-song-huong.webp           – nền cầu Trường Tiền, Kinh thành, chùa Thiên Mụ
 *   3-dai-san-pham-lang-nghe.webp   – dải sản phẩm làng nghề phía trước (nền trong suốt)
 * Chỉnh kích thước/vị trí vòng trong HeroVongXoay.module.css (phần BIẾN CHỈNH TAY).
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import type { Language } from '@/context/LanguageContext';
import s from './HeroVongXoay.module.css';

const ANH = {
  vong: '/trang-chu-hero/1-vong-xoay-huecraft.webp',
  nen: '/trang-chu-hero/2-nen-song-huong.webp',
  truoc: '/trang-chu-hero/3-dai-san-pham-lang-nghe.webp',
  logo: '/icon/icon-page.png',
};
const SO_ANH = 3;

const COPY = {
  vi: { label: 'Giới thiệu HueCraft' },
  en: { label: 'About HueCraft' },
  ja: { label: 'HueCraftについて' },
};

type Phase = 'cho' | 'vao' | 'xong';

interface HeroVongXoayProps {
  language?: Language | string;
  /** Gắn liền với section bên dưới: bỏ bo góc/viền, mép dưới mờ vào nền giấy */
  noiTiep?: boolean;
}

export default function HeroVongXoay({ language = 'vi', noiTiep = false }: HeroVongXoayProps) {
  const t = language === 'en' ? COPY.en : language === 'ja' ? COPY.ja : COPY.vi;
  const heroRef = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState<Phase>('cho');
  const [daThay, setDaThay] = useState(false);
  const [soAnhTai, setSoAnhTai] = useState(0);

  const anhTaiXong = useCallback(() => setSoAnhTai((n) => n + 1), []);

  /* Giảm chuyển động: hiện ngay. Ngược lại chờ cuộn tới section */
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase('xong');
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDaThay(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  /* Đã cuộn tới: chạy hiệu ứng khi ảnh tải xong, tối đa chờ 2.5s */
  useEffect(() => {
    if (!daThay || phase !== 'cho') return;
    if (soAnhTai >= SO_ANH) {
      setPhase('vao');
      return;
    }
    const id = window.setTimeout(() => setPhase('vao'), 2500);
    return () => window.clearTimeout(id);
  }, [daThay, soAnhTai, phase]);

  /* Parallax theo chuột: chỉ khi có chuột và không giảm chuyển động */
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const lop = Array.from(hero.querySelectorAll<HTMLElement>('[data-px]')).map((el) => ({
      el,
      k: Number(el.dataset.px),
    }));
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let raf = 0;

    const ve = () => {
      x += (tx - x) * 0.07;
      y += (ty - y) * 0.07;
      for (const { el, k } of lop) {
        el.style.transform = `translate3d(${(x * k).toFixed(2)}px, ${(y * k).toFixed(2)}px, 0)`;
      }
      raf = Math.abs(tx - x) > 0.001 || Math.abs(ty - y) > 0.001 ? requestAnimationFrame(ve) : 0;
    };
    const chay = () => {
      if (!raf) raf = requestAnimationFrame(ve);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = hero.getBoundingClientRect();
      tx = -(((e.clientX - r.left) / r.width) * 2 - 1); // -1..1, ngược hướng chuột
      ty = -(((e.clientY - r.top) / r.height) * 2 - 1);
      chay();
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      chay();
    };

    hero.addEventListener('pointermove', onMove);
    hero.addEventListener('pointerleave', onLeave);
    return () => {
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const phaseClass = phase === 'cho' ? s.cho : phase === 'vao' ? s.vao : '';

  return (
    <div className={s.vo}>
    <section ref={heroRef} aria-label={t.label} className={`${s.hero} ${noiTiep ? s.noiTiep : ''} ${phaseClass}`}>
      {/* Lớp 1: nền */}
      <div className={`${s.lop} ${s.bg}`} aria-hidden="true">
        <div data-px="4" className={`${s.khung} ${s.px}`}>
          <Image
            src={ANH.nen}
            alt=""
            fill
            sizes="100vw"
            onLoad={anhTaiXong}
            className={`${s.anh} ${s.anhPhu}`}
          />
        </div>
      </div>

      {/* Lớp 2: vầng sáng */}
      <div className={`${s.lop} ${s.vangSang}`} aria-hidden="true" />

      {/* Lớp 3: vòng xoay */}
      <div className={`${s.lop} ${s.vongViTri}`} aria-hidden="true">
        <div data-px="6" className={`${s.khung} ${s.px}`}>
          <div className={s.vongVao}>
            <div className={s.vong}>
              <Image
                src={ANH.vong}
                alt=""
                fill
                sizes="(max-width: 767px) 96vw, 640px"
                draggable={false}
                onLoad={anhTaiXong}
                className={s.anh}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Lớp 4: dải sản phẩm làng nghề phía trước */}
      <div className={`${s.lop} ${s.truoc}`} aria-hidden="true">
        <div data-px="14" className={`${s.khung} ${s.px}`}>
          <Image
            src={ANH.truoc}
            alt=""
            fill
            sizes="(max-width: 767px) 170vw, 100vw"
            onLoad={anhTaiXong}
            className={`${s.anh} ${s.anhPhu}`}
          />
        </div>
      </div>

      {/* Mép dưới mờ vào nền giấy (khi gắn liền section bên dưới) */}
      {noiTiep && <div className={`${s.lop} ${s.moDuoi}`} aria-hidden="true" />}

      {/* Giữa vòng: chỉ logo */}
      <div className={s.giua}>
        <div className={s.logo}>
          <Image src={ANH.logo} alt="HueCraft" fill sizes="(max-width: 767px) 40vw, 200px" className="object-contain" />
        </div>
      </div>
    </section>
    </div>
  );
}
