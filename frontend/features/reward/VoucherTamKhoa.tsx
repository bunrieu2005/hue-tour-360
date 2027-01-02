'use client';

/** Màn hình hiện ở /rewards khi KHOA_VOUCHER = true (data/tinhNang.ts) */

import Link from 'next/link';
import { Lock } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { useLanguage } from '@/context/LanguageContext';

const CHU = {
  vi: { tieuDe: 'Voucher đang tạm khóa', moTa: 'Phần này chưa sẵn sàng. Trong lúc chờ, mời bạn ghé thăm các làng nghề Huế.', nut: 'Khám phá làng nghề' },
  en: { tieuDe: 'Vouchers are on hold', moTa: "This section isn't ready yet. In the meantime, come and explore Hue's craft villages.", nut: 'Explore villages' },
  ja: { tieuDe: 'クーポンは現在ご利用いただけません', moTa: 'このページは準備中です。その間、フエの工芸村をお楽しみください。', nut: '工芸村を探す' },
};

export default function VoucherTamKhoa() {
  const { language } = useLanguage();
  const t = CHU[language === 'en' || language === 'ja' ? language : 'vi'];

  return (
    <div className="min-h-screen bg-[#0E0602] text-white">
      <Navbar currentPage="rewards" />
      <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 pb-16 pt-36 text-center">
        <Lock aria-hidden="true" className="mb-6 h-12 w-12 text-amber-400" />
        <h1 className="mb-4 text-3xl font-bold leading-tight text-amber-100 sm:text-4xl">{t.tieuDe}</h1>
        <p className="mb-8 text-lg leading-relaxed text-stone-300">{t.moTa}</p>
        <Link
          href="/home"
          className="rounded-xl bg-amber-500 px-6 py-3 text-base font-bold text-stone-950 transition-colors hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
        >
          {t.nut}
        </Link>
      </main>
    </div>
  );
}
