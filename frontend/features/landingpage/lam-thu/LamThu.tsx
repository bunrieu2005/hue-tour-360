'use client';

/**
 * GIỚI THIỆU "LÀM THỬ" TRÊN TRANG CHỦ – ba tấm tranh vuông treo trên sào tre, rất ít chữ.
 * Bấm vào tấm nào thì sang làng đó và trò làm thử mở ra ngay (đường dẫn có #lam-thu, xem ExperienceBlock).
 * Thêm làng mới: thêm một mục vào TRANH (hình vẽ lấy ở data/tranh-lang.ts).
 */

import TranhTreo, { hinhLang } from '@/components/tranh-treo/TranhTreo';
import { TRANH_LANG } from '@/data/tranh-lang';
import s from './LamThu.module.css';

type Ngon = 'vi' | 'en' | 'ja';

const COPY: Record<Ngon, { title: string; cta: [string, string]; done: [string, string] }> = {
  vi: { title: 'Tự tay làm thử', cta: ['Làm', 'thử'], done: ['Đã', 'làm'] },
  en: { title: 'Try it by hand', cta: ['Try', 'it'], done: ['All', 'done'] },
  ja: { title: '手仕事を体験', cta: ['体験', 'する'], done: ['体験', '済み'] },
};

const TRANH: { id: string; nen: string; dam: string; chu?: string; ja: string; lang: Record<Ngon, string> }[] = [
  { id: 'sinh-painting', nen: '#b5382a', dam: '#8f2a1f', ja: '版画', lang: { vi: 'Làng Sình', en: 'Sinh Village', ja: 'シン村' } },
  { id: 'thanh-tien-paper-flower', nen: '#e6ad3c', dam: '#c98a1d', chu: '#2a1b12', ja: '紙の花', lang: { vi: 'Thanh Tiên', en: 'Thanh Tien', ja: 'タインティエン' } },
  { id: 'thuy-xuan-incense', nen: '#2f6b66', dam: '#1f4f4c', ja: 'お香', lang: { vi: 'Thủy Xuân', en: 'Thuy Xuan', ja: 'トゥイスアン' } },
];

export default function LamThu({ language, completedVillages }: { language: string; completedVillages: string[] }) {
  const lang: Ngon = language === 'en' || language === 'ja' ? language : 'vi';
  const t = COPY[lang];
  const noi = (chu: [string, string]) => chu.join(lang === 'ja' ? '' : ' ');

  return (
    <section id="lam-thu-nghe" aria-labelledby="lam-thu-nghe-title" className={s.khung}>
      <h2 id="lam-thu-nghe-title">{t.title}</h2>
      <TranhTreo
        tranh={TRANH.map(({ id, nen, dam, chu, ja, lang: noiO }) => {
          const { art, tho, van, viec } = TRANH_LANG[id];
          const ten = lang === 'ja' ? ja : viec[lang];
          const xong = completedVillages.includes(id);
          return {
            id, nen, dam, chu, van, ten,
            phu: noiO[lang],
            dau: xong ? t.done : t.cta,
            trangThai: xong ? 'xong' : undefined,
            nhan: `${noi(t.cta)}: ${ten}, ${noiO[lang]}${xong ? ` (${noi(t.done)})` : ''}`,
            hinh: hinhLang(art, tho),
            href: `/village/${id}#lam-thu`,
          };
        })}
      />
    </section>
  );
}
