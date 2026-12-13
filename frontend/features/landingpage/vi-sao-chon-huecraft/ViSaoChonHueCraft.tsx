'use client';

/**
 * SECTION "VÌ SAO CHỌN HUECRAFT" – TRANG CHỦ
 * Hiện ngay sau section vòng xoay (xem LanguageSelection.tsx).
 * Sửa chữ: mảng DIEM_NOI_BAT và TIEU_DE bên dưới. Sửa biểu tượng: icons.tsx
 */

import { motion, useReducedMotion } from 'motion/react';
import type { Language } from '@/context/LanguageContext';
import {
  Icon360,
  IconBanDo,
  IconDaNgonNgu,
  IconDaThietBi,
  IconDatLich,
  IconDoiQua,
  IconGinGiuDiSan,
  IconNonKeChuyen,
  IconSachNguon,
  IconThuLamNghe,
  type FeatureIcon,
} from './icons';
import s from './ViSaoChonHueCraft.module.css';

type Lang = 'vi' | 'en' | 'ja';
type Text = Record<Lang, string>;

/* Tiêu đề viết tay + dòng phụ */
const TIEU_DE: Record<Lang, { chinh: string; phu: string }> = {
  vi: {
    chinh: 'Vì sao chọn HueCraft?',
    phu: 'Mười điều nhỏ làm nên một hành trình trọn vẹn về với làng nghề xứ Huế',
  },
  en: {
    chinh: 'Why choose HueCraft?',
    phu: "Ten small reasons for a fuller journey into Hue's craft villages",
  },
  ja: {
    chinh: 'HueCraftを選ぶ理由',
    phu: 'フエの工芸村をめぐる旅を、より豊かにする10の理由',
  },
};

const DIEM_NOI_BAT: { icon: FeatureIcon; text: Text }[] = [
  {
    icon: IconNonKeChuyen,
    text: {
      vi: 'Nghệ nhân tự kể câu chuyện làng nghề',
      en: 'Artisans tell their village stories in their own voice',
      ja: '職人が自ら語る工芸村の物語',
    },
  },
  {
    icon: Icon360,
    text: {
      vi: 'Trải nghiệm 360° ngay tại từng làng',
      en: '360° experience in every village',
      ja: '各村で楽しむ360°体験',
    },
  },
  {
    icon: IconSachNguon,
    text: {
      vi: 'Nội dung chân thực, biên soạn có nguồn',
      en: 'Authentic, well-sourced content',
      ja: '出典に基づく確かな内容',
    },
  },
  {
    icon: IconBanDo,
    text: {
      vi: 'Bản đồ và lộ trình tham quan rõ ràng',
      en: 'Clear maps and visiting routes',
      ja: 'わかりやすい地図と見学ルート',
    },
  },
  {
    icon: IconDatLich,
    text: {
      vi: 'Đặt lịch trải nghiệm thực tế cùng nghệ nhân',
      en: 'Book real hands-on sessions with artisans',
      ja: '職人との実体験を予約',
    },
  },
  {
    icon: IconThuLamNghe,
    text: {
      vi: 'Tự tay thử làm nghề ngay trên web',
      en: 'Try the craft yourself right on the web',
      ja: 'ウェブ上で手仕事を体験',
    },
  },
  {
    icon: IconDoiQua,
    text: {
      vi: 'Hoàn thành hành trình, đổi quà và voucher',
      en: 'Complete the journey, redeem gifts and vouchers',
      ja: '旅を終えてギフトとクーポンに交換',
    },
  },
  {
    icon: IconDaNgonNgu,
    text: {
      vi: 'Đọc được bằng nhiều ngôn ngữ',
      en: 'Available in multiple languages',
      ja: '多言語に対応',
    },
  },
  {
    icon: IconGinGiuDiSan,
    text: {
      vi: 'Đồng hành gìn giữ di sản làng nghề Huế',
      en: "Help preserve Hue's craft heritage",
      ja: 'フエの工芸遺産を守る仲間に',
    },
  },
  {
    icon: IconDaThietBi,
    text: {
      vi: 'Dùng mượt trên điện thoại và máy tính',
      en: 'Smooth on phones and computers',
      ja: 'スマホでもPCでも快適',
    },
  },
];

interface ViSaoChonHueCraftProps {
  language?: Language | string;
  /** Gắn liền với section vòng xoay phía trên: bỏ bo góc/viền, nền nối tiếp */
  noiTiep?: boolean;
}

export default function ViSaoChonHueCraft({ language = 'vi', noiTiep = false }: ViSaoChonHueCraftProps) {
  const lang: Lang = language === 'en' || language === 'ja' ? language : 'vi';
  const giamCD = useReducedMotion();
  const tieuDe = TIEU_DE[lang];

  return (
    <section id="vi-sao-huecraft" aria-labelledby="vi-sao-huecraft-title" className={`${s.khung} ${noiTiep ? s.noiTiep : ''} scroll-mt-24`}>
      <motion.header
        className={s.dauMuc}
        initial={giamCD ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
      >
        <h2 id="vi-sao-huecraft-title" className={`${s.tieuDe} ${lang === 'ja' ? s.tieuDeJa : ''}`}>
          {tieuDe.chinh}
        </h2>

        {/* nét gạch viết tay dưới tiêu đề */}
        <svg className={s.netGach} viewBox="0 0 320 24" aria-hidden="true" preserveAspectRatio="none">
          <path
            d="M6 15 C 60 6, 120 4, 180 9 S 280 17, 314 8"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M40 20 C 100 13, 170 13, 250 17"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity=".55"
          />
        </svg>

        <p className={s.phuDe}>{tieuDe.phu}</p>
      </motion.header>

      <ul className={s.luoi}>
        {DIEM_NOI_BAT.map(({ icon: Icon, text }, i) => (
          <motion.li
            key={text.vi}
            className={s.muc}
            initial={giamCD ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: (i % 5) * 0.08, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <Icon className={s.icon} />
            <p className={s.nhan}>{text[lang]}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
