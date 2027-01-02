'use client';

/**
 * KHUNG CHUNG CỦA CÁC TRÒ LÀM THỬ: thanh năm bước, cảnh làng phía sau, mặt chiếu, nhân vật nói chuyện.
 * Mỗi làng chỉ cần đưa cảnh của từng bước (children), nút bấm (actions) và lời thoại (loi).
 */

import { useEffect, useState, type HTMLAttributes, type ReactNode, type Ref } from 'react';
import Image from 'next/image';
import { ArrowRight, RotateCcw, X } from 'lucide-react';
import BacTho from '../lam-tranh/BacTho';
import s from '../lam-tranh/LamTranh.module.css';

export type Lang = 'vi' | 'en';
export type Chu = Record<Lang, string>;

export interface LoiThoai {
  ten: string;
  ngheLai: string;
  /** chữ trên nút đi tiếp trong lời chào */
  tiep: string;
  chao: string[];
  /** sáu câu: năm bước + làm xong */
  buoc: string[];
  /** năm câu nhắc khi khách đứng yên */
  nhac: string[];
}

/** Ba việc trang làng giao cho mọi trò */
export interface TroProps {
  lang: Lang;
  /** làm xong bước cuối */
  onDone: () => void;
  onItinerary: () => void;
  onClose: () => void;
}

const COPY = {
  vi: { begin: 'Bắt đầu thôi', skip: 'Bỏ qua', itinerary: 'Xem lộ trình', close: 'Đóng, về trang làng' },
  en: { begin: 'Let’s start', skip: 'Skip', itinerary: 'See the itinerary', close: 'Close and go back to the village' },
};

/** đứng yên bao lâu thì nhân vật nhắc */
const NHAC_SAU = 14000;

/** Lời chào chỉ tự hiện ở lần chơi đầu tiên trên máy này; -1 là đã chào xong. */
export function useLoiChao(key: string): [number, (n: number) => void] {
  const [intro, setIntro] = useState(() => (localStorage.getItem(key) ? -1 : 0));
  return [intro, (n) => {
    setIntro(n);
    if (n < 0) localStorage.setItem(key, '1');
  }];
}

interface KhungTroProps {
  lang: Lang;
  region: string;
  steps: string[];
  /** 0..4 = năm bước, 5 = xong */
  step: number;
  loi: LoiThoai;
  /** hình nhân vật: im lặng, đang nói */
  hinh: [string, string];
  /** đổi mỗi khi khách động tay, để đếm lại giờ nhắc */
  dong: unknown;
  intro: number;
  onIntro: (n: number) => void;
  onItinerary: () => void;
  onClose: () => void;
  again: string;
  onAgain: () => void;
  /** bước này có hàng chén màu */
  mau?: boolean;
  actions: ReactNode;
  sceneRef?: Ref<HTMLDivElement>;
  sceneProps?: HTMLAttributes<HTMLDivElement>;
  children: ReactNode;
}

export default function KhungTro({ lang, region, steps, step, loi, hinh, dong, intro, onIntro, onItinerary, onClose, again, onAgain, mau, actions, sceneRef, sceneProps, children }: KhungTroProps) {
  const t = COPY[lang];
  const [nhac, setNhac] = useState(false);
  const talking = intro >= 0;
  useEffect(() => {
    setNhac(false);
    if (talking || step === 5) return;
    const id = setTimeout(() => setNhac(true), NHAC_SAU);
    return () => clearTimeout(id);
  }, [talking, step, dong]);

  const line = talking ? loi.chao[intro] : nhac && step < 5 ? loi.nhac[step] : loi.buoc[step];
  const lastIntro = intro === loi.chao.length - 1;

  return (
    <section aria-label={region} className={s.wrap}>
      <div className={s.top}>
        <ol className={s.steps}>
          {steps.map((name, i) => (
            <li key={name} data-on={i === step || undefined} data-done={i < step || undefined} aria-current={i === step ? 'step' : undefined}>
              <i aria-hidden="true">{i + 1}</i>
              <span>{name}</span>
            </li>
          ))}
        </ol>
        <button type="button" className={s.close} onClick={onClose} aria-label={t.close}><X aria-hidden="true" size={24} /></button>
      </div>

      <div ref={sceneRef} className={s.scene} data-step={step} data-mau={mau || undefined} data-talking={talking || undefined} {...sceneProps}>
        {/* phía sau: cảnh làng cắt giấy */}
        <div aria-hidden="true" className={s.far}>
          <Image src="/ban-do/nui1.webp" alt="" width={877} height={525} className={s.hillA} />
          <Image src="/ban-do/nui2.webp" alt="" width={877} height={525} className={s.hillB} />
          <Image src="/ban-do/may1.webp" alt="" width={621} height={285} className={s.cloud} />
          <Image src="/ban-do/nha.webp" alt="" width={493} height={365} className={s.house} />
          <Image src="/ban-do/tre.webp" alt="" width={413} height={541} className={s.bamboo} />
          <Image src="/ban-do/cau.webp" alt="" width={413} height={541} className={s.palm} />
        </div>
        {children}
      </div>

      <BacTho ten={loi.ten} loi={line} ngheLai={loi.ngheLai} hinh={hinh} chao={talking} onNgheLai={() => onIntro(0)}>
        {talking ? (
          <>
            <button type="button" className={s.main} onClick={() => onIntro(lastIntro ? -1 : intro + 1)}>
              {lastIntro ? t.begin : loi.tiep}
              <ArrowRight aria-hidden="true" size={18} />
            </button>
            {!lastIntro && <button type="button" className={s.skip} onClick={() => onIntro(-1)}>{t.skip}</button>}
          </>
        ) : step === 5 ? (
          <>
            <button type="button" className={s.main} onClick={onItinerary}>{t.itinerary}<ArrowRight aria-hidden="true" size={18} /></button>
            <button type="button" className={s.second} onClick={onAgain}><RotateCcw aria-hidden="true" size={17} />{again}</button>
          </>
        ) : actions}
      </BacTho>
    </section>
  );
}
