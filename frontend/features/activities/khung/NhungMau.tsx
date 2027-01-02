'use client';

/** BƯỚC NHÚNG MÀU dùng chung: kéo bó tre xuống chậu rồi nhấc lên, đủ số lần thì xong. Chạm một cái cũng nhúng. */

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import SanKhau, { Hinh, MUC } from './SanKhau';

const SAU = 185;
const MAT_NUOC = 322;
const QUE = [-27, -21.6, -16.2, -10.8, -5.4, 0, 5.4, 10.8, 16.2, 21.6, 27];

interface NhungMauProps {
  chau: string;
  hex: string;
  /** đã nhúng mấy lần trên tổng số */
  lan: number;
  can: number;
  onNhung: () => void;
}

export default function NhungMau({ chau, hex, lan, can, onNhung }: NhungMauProps) {
  const calm = useReducedMotion();
  const [y, setY] = useState(0);
  const [keo, setKeo] = useState(false);
  /** phải nhấc bó tre lên rồi mới tính lần nhúng tiếp theo */
  const san = useRef(true);
  const now = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const toi = (v: number) => {
    now.current = Math.max(0, Math.min(SAU, v));
    setY(now.current);
    if (now.current > SAU * 0.86 && san.current) {
      san.current = false;
      if (lan < can) onNhung();
    }
    if (now.current < SAU * 0.5) san.current = true;
  };

  return (
    <SanKhau
      onKeo={(p) => {
        if (!p.giu) return;
        clearTimeout(timer.current);
        setKeo(true);
        toi(now.current + p.dy);
      }}
      onTha={(cham) => {
        setKeo(false);
        if (cham) {
          toi(SAU);
          timer.current = setTimeout(() => toi(0), 480);
        } else toi(0);
      }}
    >
      <rect width="480" height="440" fill="transparent" />
      <Hinh src={`lam-huong/${chau}`} x={100} y={262} w={288} h={176} />
      {y > 92 && <ellipse cx="244" cy={MAT_NUOC} rx="46" ry="9" fill="none" stroke="#fff3d8" strokeWidth="3" opacity="0.8" />}
      <clipPath id="nm-nuoc"><rect x="0" y="-240" width="480" height={240 + MAT_NUOC} /></clipPath>
      <g clipPath="url(#nm-nuoc)">
        <g style={{ transform: `translateY(${y}px)`, transition: keo || calm ? 'none' : 'transform 0.38s cubic-bezier(0.3, 0.9, 0.4, 1)' }}>
          {QUE.map((x) => (
            <g key={x} strokeLinecap="round">
              <path d={`M${244 + x * 1.35} 28L${244 + x} 230`} stroke={MUC} strokeWidth="6.6" />
              <path d={`M${244 + x * 1.35} 28L${244 + x} 230`} stroke="#e6c88f" strokeWidth="3.6" />
              <path d={`M${244 + x * 1.16} 137L${244 + x} 230`} stroke={hex} strokeWidth="3.8" opacity={lan ? 0.25 + (0.75 * lan) / can : 0} style={{ transition: 'opacity 0.3s' }} />
            </g>
          ))}
          <path d="M208 66L280 66L279 84L209 84Z" fill="#b5382a" stroke={MUC} strokeWidth="4" strokeLinejoin="round" />
        </g>
      </g>
      {lan === 0 && y === 0 && (
        <g aria-hidden="true" fill="none" stroke="#b5382a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M322 150L322 226M308 210L322 228L336 210"><animateTransform attributeName="transform" type="translate" values="0 0;0 14;0 0" dur="1.5s" repeatCount="indefinite" /></path>
        </g>
      )}
    </SanKhau>
  );
}
