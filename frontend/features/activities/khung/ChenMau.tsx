'use client';

/** Hàng chén màu: cột bên phải trên màn hình ngang, một hàng phía trên khi màn hình dọc. */

import type { Chu, Lang } from './KhungTro';
import s from '../lam-tranh/LamTranh.module.css';

export interface Mau<T extends string = string> { id: T; hex: string; ten: Chu; /** màu lấy từ đâu */ tu?: Chu }

export default function ChenMau<T extends string>({ label, lang, items, value, onChange }: { label: string; lang: Lang; items: Mau<T>[]; value: T; onChange: (id: T) => void }) {
  const from = lang === 'vi' ? 'từ' : 'from';
  return (
    <div role="radiogroup" aria-label={label} className={s.palette}>
      {items.map((m) => (
        <button key={m.id} type="button" role="radio" aria-checked={value === m.id} aria-label={m.tu ? `${m.ten[lang]}, ${from} ${m.tu[lang]}` : m.ten[lang]} className={s.cup} onClick={() => onChange(m.id)}>
          <svg viewBox="0 0 80 62" aria-hidden="true">
            <path d="M5 20C7 46 22 57 40 57C58 57 73 46 75 20Z" fill="#fdf6e3" stroke="#2a1b12" strokeWidth="3.4" />
            <path d="M13 35C28 42 52 42 67 35" fill="none" stroke="#3a6c93" strokeWidth="2.6" />
            <ellipse cx="40" cy="20" rx="35" ry="11" fill="#fdf6e3" stroke="#2a1b12" strokeWidth="3.4" />
            <ellipse cx="40" cy="21" rx="28" ry="7.4" fill={m.hex} stroke="#2a1b12" strokeWidth="2.2" />
          </svg>
          <b data-full={!m.tu || undefined}>{m.ten[lang]}</b>
          {m.tu && <small>{from} {m.tu[lang]}</small>}
        </button>
      ))}
    </div>
  );
}
