'use client';

/**
 * CARD LÀNG NGHỀ TRÊN TRANG CHỦ, hiện theo lượt: 3 làng, rồi tới 3 làng tiếp theo.
 *
 * - Vạch chỉ lượt bên dưới tự chạy đầy trong THOI_GIAN giây, đầy thì sang lượt kế.
 * - Tạm dừng khi rê chuột vào card, khi dùng bàn phím, hoặc khi phần này ở ngoài màn hình.
 * - Điện thoại: một dải card vuốt ngang, không tự chạy.
 * - Khách bật "giảm chuyển động": không tự chạy, bấm vạch để đổi lượt.
 */

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { BookOpen, CheckCircle2, Compass } from 'lucide-react';
import type { Language } from '@/context/LanguageContext';
import { villages, type Village } from '@/data/villages';
import { getVillagePoster } from '@/data/storybook/bookImages';
import s from './LangNgheLuot.module.css';

const MOI_LUOT = 3;
const THOI_GIAN = 6;

const CAC_LUOT: Village[][] = Array.from({ length: Math.ceil(villages.length / MOI_LUOT) }, (_, i) =>
  villages.slice(i * MOI_LUOT, (i + 1) * MOI_LUOT),
);

const COPY = {
  vi: { xem: 'Xem chi tiết làng nghề', vr: 'Trải nghiệm 360°', luot: 'Chọn nhóm làng nghề' },
  en: { xem: 'View village details', vr: 'Experience in 360°', luot: 'Choose a group of villages' },
  ja: { xem: '工芸村の詳細を見る', vr: '360°体験', luot: '工芸村のグループを選ぶ' },
};

interface LangNgheLuotProps {
  language: Language;
  completedVillages?: string[];
  onOpenVR: (villageId: string) => void;
}

export default function LangNgheLuot({ language, completedVillages = [], onOpenVR }: LangNgheLuotProps) {
  const t = COPY[language === 'sign' ? 'vi' : language];
  const ten = (v: Village) => (language === 'vi' || language === 'sign' ? v.name.vi : v.name.en);

  const khungRef = useRef<HTMLDivElement>(null);
  const [luot, setLuot] = useState(0);
  const [daHien, setDaHien] = useState(false);
  const [trongManHinh, setTrongManHinh] = useState(false);

  useEffect(() => {
    const el = khungRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setTrongManHinh(e.isIntersecting);
        if (e.isIntersecting) setDaHien(true);
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={khungRef} className={s.khung} data-hien={daHien || undefined} data-chay={trongManHinh || undefined}>
      <div className={s.san}>
        {CAC_LUOT.map((nhom, i) => (
          <ul key={i} className={s.luot} data-vitri={i === luot ? 'dang' : i < luot ? 'truoc' : 'sau'}>
            {nhom.map((v, j) => {
              const poster = getVillagePoster(v);
              return (
                <li key={v.id} className={s.o} style={{ '--j': j } as CSSProperties}>
                  <article className={s.card}>
                    <Link href={`/village/${v.id}`} className={s.anh} aria-label={ten(v)}>
                      {poster && (
                        <Image src={poster} alt="" fill sizes="(max-width: 639px) 82vw, (max-width: 1279px) 32vw, 400px" draggable={false} />
                      )}
                    </Link>
                    <div className={s.nut}>
                      <Link href={`/village/${v.id}`} title={t.xem} aria-label={`${t.xem}: ${ten(v)}`}>
                        {completedVillages.includes(v.id) ? <CheckCircle2 aria-hidden="true" size={20} /> : <BookOpen aria-hidden="true" size={20} />}
                      </Link>
                      <button type="button" onClick={() => onOpenVR(v.id)} title={t.vr} aria-label={`${t.vr}: ${ten(v)}`}>
                        <Compass aria-hidden="true" size={20} />
                      </button>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        ))}
      </div>

      <div className={s.vach} role="group" aria-label={t.luot}>
        {CAC_LUOT.map((nhom, i) => (
          <button key={i} type="button" onClick={() => setLuot(i)} aria-pressed={i === luot} aria-label={nhom.map(ten).join(', ')}>
            <span>
              {i === luot && (
                <i key={luot} style={{ animationDuration: `${THOI_GIAN}s` }} onAnimationEnd={() => setLuot((l) => (l + 1) % CAC_LUOT.length)} />
              )}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
