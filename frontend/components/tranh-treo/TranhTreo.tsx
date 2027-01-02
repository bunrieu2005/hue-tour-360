'use client';

/**
 * TRANH VUÔNG TREO SÀO TRE – dùng chung cho "Tự tay làm thử" (trang chủ) và "Bước vào làng nghề" (trang làng).
 * Mỗi tấm: tên lớn, một dòng nhỏ, con dấu, hình cắt giấy. Cả tấm là một liên kết (href) hoặc một nút (onClick).
 * Bốn tấm thì xếp hai hàng, hai sào; điện thoại thì một sào dài vuốt ngang.
 * Vị trí và cỡ hình tính theo % bề ngang tấm tranh.
 */

import type { CSSProperties, ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import type { Van } from '@/data/tranh-lang';
import HoaVan from './HoaVan';
import s from './TranhTreo.module.css';

export interface Hinh {
  src: string;
  /** cỡ gốc của ảnh */
  co: [number, number];
  rong: number;
  trai?: number;
  phai?: number;
  day: number;
  /** ảnh thay vào khi rê chuột (người thợ vẫy tay) */
  noi?: string;
}

export interface TamTranh {
  id: string;
  ten: string;
  phu: string;
  /** chữ trên con dấu, hai dòng */
  dau: [string, string];
  /** xong = dấu đỏ; khoa = dấu xám, tranh nhạt màu */
  trangThai?: 'xong' | 'khoa';
  /** câu đầy đủ cho trình đọc màn hình */
  nhan: string;
  van: Van;
  nen: string;
  dam: string;
  chu?: string;
  /** ảnh thật 3:2 dán trong tranh; các hình vẽ đè lên trên */
  anh?: string;
  hinh: Hinh[];
  href?: string;
  onClick?: () => void;
}

/** Cách xếp quen thuộc: người thợ bên trái, sản phẩm của làng bên phải */
export const hinhLang = (art: string, tho?: string): Hinh[] => [
  { src: art, co: [685, 685], rong: tho ? 59 : 57, ...(tho ? { phai: 4.5 } : { trai: 21.5 }), day: 5.5 },
  ...(tho ? [{ src: `${tho}.webp`, noi: `${tho}-noi.webp`, co: [461, 614] as [number, number], rong: 41, trai: 4.6, day: 5 }] : []),
];

const phanTram = (n?: number) => (n === undefined ? undefined : `${n}%`);

function Tam({ t }: { t: TamTranh }) {
  const ruot: ReactNode = (
    <>
      <span className={s.giay}><HoaVan van={t.van} className={s.van} /></span>
      {t.anh && <span className={s.anh}><Image src={t.anh} alt="" fill sizes="(max-width: 999px) 70vw, 300px" /></span>}
      {t.hinh.map((h) => (
        <span key={h.src} className={`${s.hinh} ${h.noi ? s.tho : ''}`} style={{ width: phanTram(h.rong), left: phanTram(h.trai), right: phanTram(h.phai), bottom: phanTram(h.day) }}>
          <Image src={h.src} alt="" width={h.co[0]} height={h.co[1]} sizes="(max-width: 999px) 50vw, 240px" />
          {h.noi && <Image src={h.noi} alt="" width={h.co[0]} height={h.co[1]} sizes="(max-width: 999px) 50vw, 240px" className={s.chao} />}
        </span>
      ))}
      <span className={s.ten}>{t.ten}</span>
      <span className={s.phu}>{t.phu}</span>
      <span className={s.dau}>{t.dau[0]}<br />{t.dau[1]}</span>
    </>
  );
  const chung = {
    'aria-label': t.nhan,
    'data-trang-thai': t.trangThai,
    className: s.tranh,
    style: { '--nen': t.nen, '--dam': t.dam, '--chu': t.chu ?? '#fdf0cf' } as CSSProperties,
  };
  return t.href ? <Link href={t.href} {...chung}>{ruot}</Link> : <button type="button" onClick={t.onClick} {...chung}>{ruot}</button>;
}

export default function TranhTreo({ tranh }: { tranh: TamTranh[] }) {
  const calm = useReducedMotion();
  return (
    <div className={s.cuon} data-so={tranh.length}>
      <div className={s.day} style={{ '--so': tranh.length } as CSSProperties}>
        <Image src="/game/saotre.webp" alt="" width={1965} height={99} sizes="1320px" className={s.sao} />
        {tranh.length === 4 && <Image src="/game/saotre.webp" alt="" width={1965} height={99} sizes="700px" className={`${s.sao} ${s.sao2}`} />}
        <ul className={s.list}>
          {tranh.map((t, i) => (
            // theo dõi cả ô chứ không theo dõi tấm tranh: lúc còn cuộn lên tranh quá mỏng, trình duyệt dễ bỏ sót
            <motion.li key={t.id} initial={calm ? false : 'cuon'} whileInView="tha" viewport={{ once: true, amount: 0.25 }}>
              <motion.div
                className={s.treo}
                style={{ transformPerspective: 1000 }}
                variants={{ cuon: { rotateX: -85, opacity: 0 }, tha: { rotateX: 0, opacity: 1 } }}
                transition={{ delay: i * 0.13, type: 'spring', stiffness: 90, damping: 11 }}
              >
                <Tam t={t} />
              </motion.div>
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}
