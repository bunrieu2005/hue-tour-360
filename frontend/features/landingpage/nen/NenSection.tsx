/**
 * NỀN RIÊNG CHO TỪNG PHẦN TRANG CHỦ
 *
 * Bọc một phần nội dung, nền sẽ tràn hết chiều ngang màn hình phía sau phần đó
 * và mờ dần vào màu nền trang (#0E0602) ở mép trên/dưới để nối liền với phần kế tiếp.
 *
 * Cấu hình ảnh nền cho từng phần: features/landingpage/nen/nenTrangChu.ts
 */

import type { ReactNode } from 'react';
import type { NenConfig } from './nenTrangChu';

interface NenSectionProps {
  nen?: NenConfig;
  children: ReactNode;
  className?: string;
}

export default function NenSection({ nen, children, className = '' }: NenSectionProps) {
  if (!nen) return <div className={className}>{children}</div>;

  const {
    anh,
    doMo = 0.2,
    viTri = 'center',
    hoaTron = 'luminosity',
    anhSangTren = true,
    moMepTren = false,
    mepTren = '0px',
    mepDuoi = '0px',
  } = nen;

  return (
    <div className={`relative isolate ${className}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -z-10 w-screen -translate-x-1/2 overflow-hidden bg-[#0E0602]"
        style={{ top: `calc(-1 * ${mepTren})`, bottom: `calc(-1 * ${mepDuoi})` }}
      >
        <div
          className="absolute inset-0 bg-cover"
          style={{
            backgroundImage: `url('${anh}')`,
            backgroundPosition: viTri,
            opacity: doMo,
            mixBlendMode: hoaTron,
          }}
        />

        {anhSangTren && (
          <div className="absolute left-1/2 top-0 h-[650px] w-[1000px] max-w-full -translate-x-1/2 bg-gradient-to-b from-amber-600/15 via-red-950/20 to-transparent blur-3xl" />
        )}

        {/* mờ dần vào màu nền trang ở mép trên (phần giữa trang) */}
        {moMepTren && (
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#0E0602] to-transparent" />
        )}

        {/* mờ dần vào màu nền trang ở mép dưới */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0E0602] to-transparent" />
      </div>

      {children}
    </div>
  );
}
