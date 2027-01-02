'use client';

/**
 * SÂN KHẤU SVG 480×440 đặt trên mặt chiếu. Mọi hình trong một bước dùng chung hệ tọa độ này
 * nên tự co theo màn hình. Bước nào cần kéo thì truyền onKeo.
 */

import { useRef, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import s from '../lam-tranh/LamTranh.module.css';
import k from './SanKhau.module.css';

export const MUC = '#2a1b12';

export interface Keo {
  x: number;
  y: number;
  /** đi được bao xa từ lần báo trước */
  dx: number;
  dy: number;
  /** đang giữ tay; false = chuột chỉ lướt qua */
  giu: boolean;
}
interface SanKhauProps {
  onKeo?: (p: Keo) => void;
  /** nhấc tay; cham = chỉ chạm chứ không kéo */
  onTha?: (cham: boolean) => void;
  seal?: string[];
  children: ReactNode;
}

export default function SanKhau({ onKeo, onTha, seal, children }: SanKhauProps) {
  const calm = useReducedMotion();
  const svg = useRef<SVGSVGElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const far = useRef(0);

  const at = (e: PointerEvent) => {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.current!.getScreenCTM()!.inverse());
    return { x: p.x, y: p.y };
  };
  const end = () => {
    if (!last.current) return;
    last.current = null;
    onTha?.(far.current < 6);
  };
  const keo = onKeo && {
    onPointerDown: (e: PointerEvent) => {
      svg.current!.setPointerCapture(e.pointerId);
      const p = at(e);
      last.current = p;
      far.current = 0;
      onKeo({ ...p, dx: 0, dy: 0, giu: true });
    },
    onPointerMove: (e: PointerEvent) => {
      const p = at(e);
      const from = last.current;
      const dx = from ? p.x - from.x : 0;
      const dy = from ? p.y - from.y : 0;
      if (from) {
        far.current += Math.hypot(dx, dy);
        last.current = p;
      }
      onKeo({ ...p, dx, dy, giu: Boolean(from) });
    },
    onPointerUp: end,
    onPointerCancel: end,
  };

  return (
    <>
      <div className={s.space} aria-hidden="true"><div className={s.mat} /></div>
      <div className={k.stage}>
        <svg ref={svg} viewBox="0 0 480 440" className={k.svg} data-keo={Boolean(onKeo) || undefined} data-san {...keo}>{children}</svg>
        {seal && (
          <motion.div aria-hidden="true" className={s.seal} initial={calm ? false : { opacity: 0, scale: 2.4, rotate: 14 }} animate={{ opacity: 1, scale: 1, rotate: -12 }} transition={{ delay: calm ? 0 : 0.45, type: 'spring', stiffness: 300, damping: 18 }}>
            {seal[0]}<br />{seal[1]}
          </motion.div>
        )}
      </div>
    </>
  );
}

/** Nút bấm vẽ trong SVG, dùng được bằng bàn phím */
export function Nut({ label, onClick, moi, disabled, children }: { label: string; onClick: () => void; /** nhấp nhô mời bấm */ moi?: boolean; disabled?: boolean; children: ReactNode }) {
  return (
    <g
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label={label}
      aria-disabled={disabled || undefined}
      className={k.nut}
      onClick={disabled ? undefined : onClick}
      onKeyDown={(e: KeyboardEvent) => {
        if (disabled || (e.key !== 'Enter' && e.key !== ' ')) return;
        e.preventDefault();
        onClick();
      }}
    >
      <g className={moi ? k.moi : undefined}>{children}</g>
    </g>
  );
}

/** Hình cắt giấy trong public/game, đặt theo góc trên bên trái */
export const Hinh = ({ src, x, y, w, h }: { src: string; x: number; y: number; w: number; h: number }) => (
  <image href={`/game/${src}.webp`} x={x} y={y} width={w} height={h} className={k.hinh} />
);
