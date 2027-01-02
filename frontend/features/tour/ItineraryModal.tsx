'use client';

/**
 * LỘ TRÌNH MỘT BUỔI SÁNG – con đường giấy qua năm chặng, hình dựng 2.5D
 * Nội dung ở data/itinerary.ts. Màn hình rộng: đường chạy ngang; điện thoại: đường chạy dọc bên trái.
 */

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, X } from 'lucide-react';
import { getItinerary } from '@/data/itinerary';
import type { MapVillage } from '@/features/village-map/mapData';
import s from './ItineraryModal.module.css';

const COPY = {
  vi: {
    title: (v: string) => `Một buổi sáng ở ${v}`,
    time: 'Từ 7h30 đến 11h30, đi và về trong buổi.',
    cta: 'Đặt lịch buổi này',
    close: 'Đóng lộ trình',
  },
  en: {
    title: (v: string) => `A morning in ${v}`,
    time: '7:30 to 11:30, there and back in one morning.',
    cta: 'Book this morning',
    close: 'Close itinerary',
  },
};

interface ItineraryModalProps {
  open: boolean;
  lang: 'vi' | 'en';
  place: MapVillage;
  onClose: () => void;
  onBook: () => void;
}

export default function ItineraryModal(props: ItineraryModalProps) {
  return props.open ? <Bang {...props} /> : null;
}

const DUONG = 'M-20 236C60 262 130 262 216 222S400 150 540 214S760 262 864 206S1020 170 1100 196';

function Bang({ lang, place, onClose, onBook }: ItineraryModalProps) {
  const t = COPY[lang];
  const calm = useReducedMotion();
  const ref = useRef<HTMLDialogElement>(null);

  // <dialog> gốc của trình duyệt lo sẵn phím Esc và giữ phím Tab ở trong khung
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const dialog = ref.current;
    dialog?.showModal();
    return () => {
      dialog?.close();
      document.body.style.overflow = prev;
      before?.focus?.({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="itinerary-title"
      className={s.dialog}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onPointerDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className={s.sheet}>
        <button type="button" onClick={onClose} aria-label={t.close} className={s.close}><X aria-hidden="true" size={22} /></button>

        <header className={s.head}>
          <h3 id="itinerary-title" className={s.title}>{t.title(place.name[lang])}</h3>
          <p>{t.time}</p>
        </header>

        <div className={s.land}>
          <div className={s.view} aria-hidden="true">
            <Image src="/ban-do/nui2.webp" alt="" width={877} height={525} className={s.hillA} />
            <Image src="/ban-do/nui1.webp" alt="" width={877} height={525} className={s.hillB} />
            <Image src="/ban-do/may1.webp" alt="" width={621} height={285} className={s.cloud} />
            <div className={s.space}><div className={s.ground} /></div>
            <svg viewBox="0 0 1080 300" preserveAspectRatio="none" className={s.road}>
              <path d={DUONG} stroke="#2a1b12" strokeWidth="42" />
              <path d={DUONG} stroke="#f3dfae" strokeWidth="36" />
              <path d={DUONG} stroke="#a77b3c" strokeWidth="3" strokeDasharray="16 13" />
            </svg>
            <Image src="/ban-do/tre.webp" alt="" width={413} height={541} className={s.treeA} />
            <Image src="/ban-do/cau.webp" alt="" width={413} height={541} className={s.treeB} />
          </div>

          <ol className={s.steps}>
            {getItinerary(place.id).map((step, i) => {
              const art = step.art ?? { src: `/ban-do/${place.art}.webp`, w: 685, h: 685 };
              return (
                <li key={step.title.vi}>
                  <div className={s.stand} aria-hidden="true">
                    <motion.div
                      className={s.pop}
                      style={{ transformPerspective: 800 }}
                      initial={calm ? false : { rotateX: -80, opacity: 0 }}
                      animate={{ rotateX: 0, opacity: 1 }}
                      transition={{ delay: 0.15 + i * 0.13, type: 'spring', stiffness: 140, damping: 14 }}
                    >
                      <Image src={art.src} alt="" width={art.w} height={art.h} />
                    </motion.div>
                  </div>
                  <div className={s.text}>
                    <p className={s.time}>{step.time[lang]}</p>
                    <h4>{step.title[lang]}</h4>
                    <p>{step.desc[lang]}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <footer className={s.foot}>
          <button
            type="button"
            className={s.main}
            onClick={() => {
              onClose();
              onBook();
            }}
          >
            {t.cta}
            <ArrowRight aria-hidden="true" size={19} />
          </button>
        </footer>
      </div>
    </dialog>
  );
}
