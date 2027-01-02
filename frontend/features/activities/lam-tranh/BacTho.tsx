'use client';

/** Nhân vật hướng dẫn đứng trong cảnh, nói bằng bong bóng chữ chạy dần. Chạm vào bong bóng để hiện hết câu. */

import { useEffect, useState, type ReactNode } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import s from './LamTranh.module.css';

const MS_MOI_CHU = 26;

interface BacThoProps {
  ten: string;
  loi: string;
  ngheLai: string;
  /** hai hình: im lặng, đang nói */
  hinh: [string, string];
  /** đang chào đầu trò chơi: đứng to hơn */
  chao: boolean;
  onNgheLai: () => void;
  children: ReactNode;
}

export default function BacTho({ ten, loi, ngheLai, hinh, chao, onNgheLai, children }: BacThoProps) {
  const calm = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (calm) {
      setN(loi.length);
      return;
    }
    setN(0);
    const id = setInterval(() => setN((k) => {
      if (k >= loi.length) clearInterval(id);
      return Math.min(k + 1, loi.length);
    }), MS_MOI_CHU);
    return () => clearInterval(id);
  }, [loi, calm]);

  const noi = n < loi.length;
  return (
    <div className={s.guide} data-chao={chao || undefined}>
      <motion.button
        type="button"
        className={s.bac}
        aria-label={`${ten}. ${ngheLai}`}
        title={ngheLai}
        disabled={chao}
        onClick={onNgheLai}
        initial={calm ? false : { x: -260, rotate: -6 }}
        animate={{ x: 0, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 90, damping: 14 }}
      >
        {/* xếp chồng hai hình, chỉ đổi độ mờ để không chớp khi đổi */}
        {hinh.map((src, i) => (
          <Image key={src} src={src} alt="" width={461} height={614} draggable={false} data-show={(i === 1) === noi || undefined} data-noi={noi || undefined} />
        ))}
      </motion.button>
      <div className={s.bubble}>
        <p className={s.who}>{ten}</p>
        <p className={s.srOnly} aria-live="polite">{loi}</p>
        {/* phần chưa chạy tới vẫn chiếm chỗ nên bong bóng không giật */}
        <p className={s.say} aria-hidden="true" onClick={() => setN(loi.length)}>
          {loi.slice(0, n)}<span>{loi.slice(n)}</span>
        </p>
        <div className={s.actions}>{children}</div>
      </div>
    </div>
  );
}
