'use client';

/**
 * FOOTER TRANG CHỦ – HUECRAFT
 * Sửa thông tin liên hệ: hằng LIEN_HE bên dưới.
 */

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Compass, Gift, Landmark, Mail, MapPin, Phone, Globe } from 'lucide-react';
import type { Language } from '@/context/LanguageContext';
import { villages } from '@/data/villages';
import s from './FooterHueCraft.module.css';

type Lang = 'vi' | 'en' | 'ja';

/* ============ THÔNG TIN LIÊN HỆ ============ */
const LIEN_HE = {
  website: 'HueCraft',
  diaChi: {
    vi: '01 Điện Biên Phủ, Thành phố Huế, Việt Nam',
    en: '01 Dien Bien Phu Street, Hue City, Vietnam',
    ja: 'ベトナム・フエ市 ディエンビエンフー通り01番',
  },
  banDoUrl: 'https://www.google.com/maps/search/?api=1&query=01+%C4%90i%E1%BB%87n+Bi%C3%AAn+Ph%E1%BB%A7%2C+Hu%E1%BA%BF',
  nguoiLienHe: 'Minh Nguyệt',
  vaiTro: { vi: 'Nhà sáng lập', en: 'Founder', ja: '創設者' },
  dienThoai: '0789 852 610',
  dienThoaiTel: '+84789852610',
  email: 'huecraft@gmail.com',
};

const COPY = {
  vi: {
    moTa: 'Nền tảng số đưa bạn về với các làng nghề truyền thống Huế — nghe nghệ nhân kể chuyện, dạo quanh xưởng nghề qua 360° và tự tay thử làm nghề.',
    lienHe: 'Thông tin liên hệ',
    website: 'Trang web',
    diaChi: 'Địa chỉ',
    nguoiLienHe: 'Người liên hệ',
    email: 'Thư điện tử',
    khamPha: 'Khám phá',
    banDo: 'Bản đồ 360°',
    langNghe: (n: number) => `${n} làng nghề`,
    phanThuong: 'Phần thưởng',
    banQuyen: 'Bảo lưu mọi quyền.',
    camKet: 'Dự án Di sản Văn hóa Huế • Trải nghiệm số thân thiện và dễ tiếp cận',
    xemBanDo: 'Xem trên Google Maps',
  },
  en: {
    moTa: "A digital gateway to Hue's traditional craft villages — hear artisans tell their stories, walk through workshops in 360° and try the craft yourself.",
    lienHe: 'Contact information',
    website: 'Website',
    diaChi: 'Address',
    nguoiLienHe: 'Contact',
    email: 'Email',
    khamPha: 'Explore',
    banDo: '360° Map',
    langNghe: (n: number) => `${n} craft villages`,
    phanThuong: 'Rewards',
    banQuyen: 'All rights reserved.',
    camKet: 'Hue Cultural Heritage Project • A friendly, accessible digital experience',
    xemBanDo: 'View on Google Maps',
  },
  ja: {
    moTa: 'フエの伝統工芸村へつながるデジタルの入口。職人の語りを聞き、360°で工房を歩き、手仕事を体験できます。',
    lienHe: 'お問い合わせ',
    website: 'ウェブサイト',
    diaChi: '住所',
    nguoiLienHe: '連絡先',
    email: 'メール',
    khamPha: '探索',
    banDo: '360°マップ',
    langNghe: (n: number) => `${n}つの工芸村`,
    phanThuong: '特典',
    banQuyen: 'All rights reserved.',
    camKet: 'フエ文化遺産プロジェクト • 誰にでもやさしいデジタル体験',
    xemBanDo: 'Google マップで見る',
  },
};

interface FooterHueCraftProps {
  language?: Language | string;
}

export default function FooterHueCraft({ language = 'vi' }: FooterHueCraftProps) {
  const lang: Lang = language === 'en' || language === 'ja' ? language : 'vi';
  const t = COPY[lang];
  const router = useRouter();
  const nam = new Date().getFullYear();

  const cuonToiLang = () => document.getElementById('villages')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer role="contentinfo" aria-label="HueCraft" className={s.footer}>
      <div className={s.vienVang} aria-hidden="true" />

      <div className={s.trong}>
        <div className={s.luoi}>
          {/* ---------- Thương hiệu ---------- */}
          <div>
            <div className={s.thuongHieu}>
              <div className={s.logo}>
                <Image src="/icon/icon-page.png" alt="" fill sizes="52px" className="object-contain" />
              </div>
              <p className={s.ten}>HueCraft</p>
            </div>
            <p className={s.moTa}>{t.moTa}</p>
          </div>

          {/* ---------- Liên hệ ---------- */}
          <div>
            <h2 className={s.tieuDeCot}>{t.lienHe}</h2>
            <address className="not-italic">
              <ul className={s.lienHe}>
                <li className={s.dong}>
                  <span className={s.oIcon} aria-hidden="true">
                    <Globe className="h-[18px] w-[18px]" />
                  </span>
                  <span>
                    <span className={s.nhan}>{t.website}</span>
                    <span className={s.giaTri}>{LIEN_HE.website}</span>
                  </span>
                </li>

                <li className={s.dong}>
                  <span className={s.oIcon} aria-hidden="true">
                    <MapPin className="h-[18px] w-[18px]" />
                  </span>
                  <span>
                    <span className={s.nhan}>{t.diaChi}</span>
                    <a
                      href={LIEN_HE.banDoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={t.xemBanDo}
                      className={`${s.giaTri} ${s.lienKet}`}
                    >
                      {LIEN_HE.diaChi[lang]}
                    </a>
                  </span>
                </li>

                <li className={s.dong}>
                  <span className={s.oIcon} aria-hidden="true">
                    <Phone className="h-[18px] w-[18px]" />
                  </span>
                  <span>
                    <span className={s.nhan}>{t.nguoiLienHe}</span>
                    <span className={s.giaTri}>
                      {LIEN_HE.nguoiLienHe} –{' '}
                      <a href={`tel:${LIEN_HE.dienThoaiTel}`} className={s.lienKet}>
                        {LIEN_HE.dienThoai}
                      </a>
                    </span>
                    <span className={s.phu}>{LIEN_HE.vaiTro[lang]}</span>
                  </span>
                </li>

                <li className={s.dong}>
                  <span className={s.oIcon} aria-hidden="true">
                    <Mail className="h-[18px] w-[18px]" />
                  </span>
                  <span>
                    <span className={s.nhan}>{t.email}</span>
                    <a href={`mailto:${LIEN_HE.email}`} className={`${s.giaTri} ${s.lienKet}`}>
                      {LIEN_HE.email}
                    </a>
                  </span>
                </li>
              </ul>
            </address>
          </div>

          {/* ---------- Khám phá ---------- */}
          <nav aria-label={t.khamPha}>
            <h2 className={s.tieuDeCot}>{t.khamPha}</h2>
            <ul className={s.menu}>
              <li>
                <button type="button" onClick={() => router.push('/map')} className={s.nutMenu}>
                  <Compass aria-hidden="true" className="h-4 w-4 text-[#d4aa59]" />
                  {t.banDo}
                </button>
              </li>
              <li>
                <button type="button" onClick={cuonToiLang} className={s.nutMenu}>
                  <Landmark aria-hidden="true" className="h-4 w-4 text-[#d4aa59]" />
                  {t.langNghe(villages.length)}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => router.push('/rewards')} className={s.nutMenu}>
                  <Gift aria-hidden="true" className="h-4 w-4 text-[#d4aa59]" />
                  {t.phanThuong}
                </button>
              </li>
            </ul>
          </nav>
        </div>

        <div className={s.cuoi}>
          <p>
            © {nam} HueCraft. {t.banQuyen}
          </p>
          <p>{t.camKet}</p>
        </div>
      </div>
    </footer>
  );
}
