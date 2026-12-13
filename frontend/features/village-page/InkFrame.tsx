'use client';

/**
 * Khung ảnh kiểu dấu in ván khắc: ảnh vuông 1:1 → lớp giấy kem mỏng → viền mực
 * mép lem. Bộ lọc SVG (feTurbulence + feDisplacementMap) CHỈ áp lên lớp viền,
 * ảnh bên trong không bị méo. Dùng lại được cho chân dung của mọi làng.
 *
 * Màu/độ lem: --frame-ink, --frame-paper, --frame-shadow, --frame-rough (app/globals.css)
 */

import { useEffect, useId, useState, type ReactNode } from 'react';
import f from './InkFrame.module.css';

const DEFAULT_ROUGH = 5;

export default function InkFrame({ children }: { children: ReactNode }) {
  const filterId = `ink-edge-${useId().replace(/:/g, '')}`;
  const [rough, setRough] = useState(DEFAULT_ROUGH);

  // SVG không đọc được biến CSS trong thuộc tính scale → đọc --frame-rough một lần
  useEffect(() => {
    const v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--frame-rough'));
    if (Number.isFinite(v)) setRough(v);
  }, []);

  return (
    <div className={f.frame}>
      <svg aria-hidden="true" focusable="false" className={f.defs}>
        <filter id={filterId} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
          {/* mép lem: dịch chuyển viền theo nhiễu tần số thấp */}
          <feTurbulence type="fractalNoise" baseFrequency="0.04 0.09" numOctaves="3" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale={rough} xChannelSelector="R" yChannelSelector="G" result="edge" />
          {/* mực ăn không đều: lốm đốm nhẹ như dấu in */}
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="3" result="grain" />
          <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -1.6 0 0 0 1.45" result="mask" />
          <feComposite in="edge" in2="mask" operator="in" />
        </filter>
      </svg>

      <div className={f.paper}>
        <div className={f.photo}>{children}</div>
      </div>
      <span aria-hidden="true" className={f.ink} style={{ filter: `url(#${filterId})` }} />
    </div>
  );
}
