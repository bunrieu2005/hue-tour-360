/**
 * KHUNG BẢN ĐỒ trên trang chủ, dưới ba làng nổi bật. Bấm vào đâu trên khung cũng mở /home.
 * Hình xem trước: public/ban-do/xem-truoc.webp (chụp từ trang /home, nền trong suốt).
 */

import Image from 'next/image';
import Link from 'next/link';
import type { Language } from '@/context/LanguageContext';
import s from './MoBanDo.module.css';

const COPY = {
  vi: {
    tieuDe: 'Các làng nghề quanh xứ Huế',
    moTa: 'Mỗi làng một nghề, một câu chuyện. Mở bản đồ ra, thích làng nào thì ghé làng đó.',
  },
  en: {
    tieuDe: 'The craft villages around Hue',
    moTa: 'Each village has its own craft and its own story. Open the map and start wherever you like.',
  },
  ja: {
    tieuDe: 'フエの工芸村めぐり',
    moTa: '村ごとに、受け継がれてきた手仕事と物語があります。地図を開いて、気になる村からどうぞ。',
  },
};

export default function MoBanDo({ language }: { language: Language }) {
  const t = COPY[language === 'sign' ? 'vi' : language];
  return (
    <Link href="/home" className={s.khung}>
      <span className={s.chu}>
        <strong>{t.tieuDe}</strong>
        <span>{t.moTa}</span>
      </span>
      <Image className={s.anh} src="/ban-do/xem-truoc.webp" alt="" width={1600} height={827} sizes="(max-width: 1023px) 92vw, 720px" />
    </Link>
  );
}
