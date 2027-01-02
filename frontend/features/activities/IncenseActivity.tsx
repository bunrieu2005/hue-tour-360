'use client';

/**
 * LÀM MỘT BÓ HƯƠNG THỦY XUÂN – cảnh giấy dựng 2.5D
 * Năm bước: nhuộm chân → chọn vị → nhào bột → lăn hương → phơi nắng (nguồn ghi ở lam-huong/loiThoai.ts).
 * Bước nào cũng có nút bấm thay cho thao tác kéo, dùng được bằng bàn phím.
 */

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import KhungTro, { useLoiChao, type Chu, type TroProps } from './khung/KhungTro';
import ChenMau, { type Mau } from './khung/ChenMau';
import NhungMau from './khung/NhungMau';
import SanKhau, { Hinh, MUC, Nut, type Keo } from './khung/SanKhau';
import { LOI } from './lam-huong/loiThoai';
import s from './lam-tranh/LamTranh.module.css';
import k from './khung/SanKhau.module.css';

const MAU: Mau[] = [
  { id: 'do', hex: '#c0392b', ten: { vi: 'Đỏ', en: 'Red' } },
  { id: 'vang', hex: '#e9b23a', ten: { vi: 'Vàng', en: 'Yellow' } },
  { id: 'xanh', hex: '#5d8a4c', ten: { vi: 'Xanh', en: 'Green' } },
  { id: 'tim', hex: '#7d5196', ten: { vi: 'Tím', en: 'Purple' } },
  { id: 'hong', hex: '#d64e86', ten: { vi: 'Hồng', en: 'Pink' } },
];

/** chén vị, chỗ đặt trên sân khấu (góc trên bên trái) */
const VI: { id: string; ten: Chu; x: number; y: number; hex: string }[] = [
  { id: 'que', ten: { vi: 'Quế', en: 'Cinnamon' }, x: 10, y: 40, hex: '#b9683a' },
  { id: 'hoi', ten: { vi: 'Hoa hồi', en: 'Star anise' }, x: 179, y: 4, hex: '#6e4526' },
  { id: 'dinh', ten: { vi: 'Đinh hương', en: 'Clove' }, x: 348, y: 40, hex: '#8a3f22' },
  { id: 'thaoqua', ten: { vi: 'Thảo quả', en: 'Black cardamom' }, x: 20, y: 306, hex: '#4b2815' },
  { id: 'hoabuoi', ten: { vi: 'Hoa bưởi', en: 'Pomelo flower' }, x: 338, y: 306, hex: '#fff6df' },
];

const COPY = {
  vi: {
    region: 'Tự làm một bó hương Thủy Xuân',
    steps: ['Nhuộm chân', 'Chọn vị', 'Nhào bột', 'Lăn hương', 'Phơi nắng'],
    help: ['Nhúng giúp tôi', 'Chọn giúp tôi', 'Nhào giúp tôi', 'Lăn giúp tôi', 'Xòe giúp tôi'],
    dip: (n: number) => `Đã nhúng ${n}/3 lần`,
    pick: (n: number) => `Đã chọn ${n}/3 vị`,
    percent: ['Độ dẻo', 'Độ đều', 'Độ xòe'],
    palette: 'Màu chân hương',
    water: 'Nước',
    glue: 'Keo bời lời',
    chosen: 'đã chọn',
    mix: (a: string) => `Hương trầm, ${a}`,
    again: 'Làm bó khác',
    seal: ['Thủy', 'Xuân'],
  },
  en: {
    region: 'Make your own bundle of Thuy Xuan incense',
    steps: ['Dye', 'Blend', 'Knead', 'Roll', 'Sun-dry'],
    help: ['Dip it for me', 'Choose for me', 'Knead it for me', 'Roll it for me', 'Fan it for me'],
    dip: (n: number) => `Dipped ${n} of 3`,
    pick: (n: number) => `${n} of 3 chosen`,
    percent: ['Kneaded', 'Rolled', 'Opened'],
    palette: 'Colour for the feet',
    water: 'Water',
    glue: 'Bark glue',
    chosen: 'chosen',
    mix: (a: string) => `Agarwood, ${a}`,
    again: 'Make another',
    seal: ['Thuy', 'Xuan'],
  },
};

/** quãng kéo tay cần cho ba bước cuối, tính theo tọa độ sân khấu */
const QUANG = [0, 0, 2000, 1900, 620];

/** số ngẫu nhiên cố định cho hạt bột */
const HAT = Array.from({ length: 46 }, (_, i) => {
  const a = i * 2.4;
  const r = Math.sqrt((i + 0.5) / 46);
  return [Math.cos(a) * r, Math.sin(a) * r, i % 3] as const;
});

export default function IncenseActivity(props: TroProps) {
  const [round, setRound] = useState(0);
  const [intro, setIntro] = useLoiChao('huecraft:lam-huong-da-chao');
  return <MotLuot key={round} {...props} intro={intro} onIntro={setIntro} onAgain={() => setRound((n) => n + 1)} />;
}

function MotLuot({ lang, onDone, onItinerary, onClose, intro, onIntro, onAgain }: TroProps & { intro: number; onIntro: (n: number) => void; onAgain: () => void }) {
  const t = COPY[lang];
  const calm = useReducedMotion();
  const [step, setStep] = useState(0);
  const [mau, setMau] = useState('do');
  const [nhung, setNhung] = useState(0);
  const [vi, setVi] = useState<string[]>([]);
  /** tiến độ 0..1 của bước nhào, lăn, phơi */
  const [p, setP] = useState(0);
  const [tay, setTay] = useState({ x: 240, y: 262 });
  const di = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const raf = useRef(0);
  useEffect(() => () => {
    clearTimeout(timer.current);
    cancelAnimationFrame(raf.current);
  }, []);
  const later = (fn: () => void, ms: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(fn, ms);
  };

  const hex = MAU.find((m) => m.id === mau)!.hex;
  const sang = (n: number) => {
    di.current = 0;
    setP(0);
    setTay({ x: 240, y: 262 });
    setStep(n);
    if (n === 5) onDone();
  };

  const nhungMotLan = () => {
    if (nhung >= 3) return;
    setNhung(nhung + 1);
    if (nhung + 1 === 3) later(() => sang(1), 1000);
  };
  const chon = (ids: string[]) => {
    if (vi.length >= 3) return;
    const moi = [...new Set([...vi, ...ids])].slice(0, 3);
    setVi(moi);
    if (moi.length === 3) later(() => sang(2), 1100);
  };

  const them = (d: number) => {
    if (di.current >= 1) return;
    di.current = Math.min(1, di.current + d / QUANG[step]);
    setP(di.current);
    if (di.current >= 1) later(() => sang(step + 1), step === 4 ? 500 : 900);
  };
  const keo = (e: Keo) => {
    setTay({ x: Math.max(70, Math.min(410, e.x)), y: Math.max(200, Math.min(330, e.y)) });
    if (e.giu) them(step === 2 ? Math.hypot(e.dx, e.dy) : Math.abs(e.dx));
  };
  /** nút "giúp tôi": tự chạy nốt phần còn lại */
  const tuLam = () => {
    cancelAnimationFrame(raf.current);
    if (calm) {
      them(QUANG[step]);
      return;
    }
    let truoc = performance.now();
    const chay = (now: number) => {
      const dt = Math.min(50, now - truoc);
      truoc = now;
      const a = now / 190;
      setTay(step === 2 ? { x: 240 + Math.cos(a) * 62, y: 262 + Math.sin(a) * 34 } : { x: 220 + Math.sin(a) * 110, y: 262 });
      them((QUANG[step] * dt) / 1500);
      if (di.current < 1) raf.current = requestAnimationFrame(chay);
    };
    raf.current = requestAnimationFrame(chay);
  };

  const onHelp = [nhungMotLan, () => chon(VI.map((v) => v.id).filter((id) => !vi.includes(id))), tuLam, tuLam, tuLam][step];
  const dem = step === 0 ? t.dip(nhung) : step === 1 ? t.pick(vi.length) : step < 5 ? `${t.percent[step - 2]} ${Math.round(p * 100)}%` : '';
  const het = step === 0 ? nhung >= 3 : step === 1 ? vi.length >= 3 : p >= 1;
  const daChon = VI.filter((v) => vi.includes(v.id));

  // bước lăn: cục bột dài dần và thon lại
  const dai = 58 + 200 * p;
  const day = 30 - 17 * p;
  // bước phơi: bó hương xòe dần
  const xoe = step === 5 ? 1 : p;
  const congThuc = t.mix(daChon.map((v) => v.ten[lang].toLowerCase()).join(', '));
  const nua = congThuc.length * 3.9 + 14;

  return (
    <KhungTro
      lang={lang}
      region={t.region}
      steps={t.steps}
      step={step}
      loi={LOI[lang]}
      hinh={['/game/lam-huong/mehuong.webp', '/game/lam-huong/mehuong-noi.webp']}
      dong={`${nhung}${mau}${vi}${p}`}
      intro={intro}
      onIntro={onIntro}
      onItinerary={onItinerary}
      onClose={onClose}
      again={t.again}
      onAgain={onAgain}
      mau={step === 0}
      actions={
        <>
          <button type="button" className={s.second} onClick={onHelp} disabled={het}>{t.help[step]}</button>
          <span className={s.count}>{dem}</span>
        </>
      }
    >
      {step === 0 && <NhungMau chau={`chau-${mau}`} hex={hex} lan={nhung} can={3} onNhung={nhungMotLan} />}

      {step === 1 && (
        <SanKhau>
          <Hinh src="lam-huong/khaybot" x={104} y={150} w={272} h={159} />
          {daChon.map((v, i) => (
            <motion.g key={v.id} initial={calm ? false : { x: v.x + 61 - 240, y: v.y + 30 - 200, opacity: 0.4 }} animate={{ x: 0, y: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 90, damping: 15 }}>
              {HAT.slice(0, 16).map(([a, b], j) => <circle key={j} cx={240 + (i - 1) * 46 + a * 26} cy={212 + b * 13 - (i === 1 ? 14 : 0)} r="4.4" fill={v.hex} stroke={MUC} strokeWidth="1.8" />)}
            </motion.g>
          ))}
          {VI.map((v) => {
            const co = vi.includes(v.id);
            return (
              <Nut key={v.id} label={`${v.ten[lang]}${co ? `, ${t.chosen}` : ''}`} disabled={co || vi.length >= 3} onClick={() => chon([v.id])}>
                <rect x={v.x} y={v.y} width="122" height="120" fill="transparent" />
                <g opacity={co ? 0.5 : 1}><Hinh src={`lam-huong/${v.id}`} x={v.x} y={v.y} w={122} h={100} /></g>
                <text x={v.x + 61} y={v.y + 116} className={k.chu}>{v.ten[lang]}{co ? ' ✓' : ''}</text>
              </Nut>
            );
          })}
        </SanKhau>
      )}

      {step === 2 && (
        <SanKhau onKeo={keo}>
          <rect width="480" height="440" fill="transparent" />
          {/* nước và keo nghiêng đổ vào khay khi bắt đầu nhào */}
          {([[92, t.water, '#a9cdc6', 1], [388, t.glue, '#d9a860', -1]] as const).map(([x, ten, c, d]) => (
            <g key={ten}>
              <g style={{ transform: `translate(${x}px, 84px) rotate(${p > 0 ? d * 52 : 0}deg)`, transition: calm ? 'none' : 'transform 0.6s ease' }}>
                <path d="M-40 -22C-37 20 -18 36 0 36C18 36 37 20 40 -22Z" fill="#fdf6e3" stroke={MUC} strokeWidth="4.5" strokeLinejoin="round" />
                <path d="M-30 4Q0 16 30 4" fill="none" stroke="#3a6c93" strokeWidth="3" />
                <ellipse cy="-22" rx="40" ry="12" fill="#fdf6e3" stroke={MUC} strokeWidth="4.5" />
                <ellipse cy="-21" rx="32" ry="8" fill={p > 0.06 ? '#eadfc4' : c} stroke={MUC} strokeWidth="2.4" />
              </g>
              <text x={x} y={154} className={k.chu}>{ten}</text>
            </g>
          ))}
          {/* khay gỗ nhìn từ trên */}
          <g stroke={MUC} strokeLinejoin="round">
            <path d="M44 288C44 372 130 424 240 424C350 424 436 372 436 288Z" fill="#8a5a34" strokeWidth="6" />
            <ellipse cx="240" cy="284" rx="196" ry="104" fill="#c48d57" strokeWidth="6" />
            <ellipse cx="240" cy="286" rx="170" ry="84" fill="#6b4327" strokeWidth="4" />
          </g>
          <g transform={`translate(${240 + (tay.x - 240) * 0.16} ${290 + (tay.y - 262) * 0.16})`} strokeLinecap="round">
            <ellipse rx={150 - 52 * p} ry={68 - 16 * p} fill={`color-mix(in srgb, #7d4a28 ${Math.round(p * 100)}%, #b98250)`} stroke={MUC} strokeWidth="4.5" />
            <ellipse cx={-14} cy={-12 - 8 * p} rx={104 - 40 * p} ry={38 - 12 * p} fill="#fff3d8" opacity={0.1 + 0.08 * p} />
            {HAT.map(([a, b, c], i) => <circle key={i} cx={a * (134 - 50 * p)} cy={b * (56 - 14 * p)} r={4 - 1.6 * p} fill={['#6e4526', daChon[i % 3]?.hex ?? '#b9683a', '#e0b27a'][c]} opacity={1 - p * 0.55} />)}
            {p > 0.25 && (
              <g fill="none" stroke="#4b2815" strokeWidth="4" opacity={(p - 0.25) * 1.3} transform={`rotate(${Math.sin(p * 30) * 9})`}>
                <path d="M-58 4C-30 -26 24 -30 54 -6M-40 22C-14 2 30 2 46 18M-20 -30C0 -38 20 -36 32 -28" />
              </g>
            )}
          </g>
          <ellipse cx={tay.x} cy={tay.y + 30} rx="30" ry="15" fill="none" stroke="#fff3d8" strokeWidth="4" strokeDasharray="9 8" opacity={p < 1 ? 0.9 : 0} />
        </SanKhau>
      )}

      {step === 3 && (
        <SanKhau onKeo={keo}>
          <rect width="480" height="440" fill="transparent" />
          <Hinh src="lam-huong/vanlan" x={-4} y={200} w={488} h={196} />
          <g transform={`translate(0 ${Math.sin(p * 46) * 5})`} strokeLinecap="round">
            <path d="M52 318L440 318" stroke={MUC} strokeWidth="9" />
            <path d="M52 318L440 318" stroke="#e6c88f" strokeWidth="5" />
            <path d="M318 318L440 318" stroke={hex} strokeWidth="5" />
            <rect x="44" y={318 - day / 2} width={dai} height={day} rx={day / 2} fill="#8a5630" stroke={MUC} strokeWidth="4" />
            <path d={`M${56} ${318 - day * 0.18}L${30 + dai} ${318 - day * 0.18}`} stroke="#c08a58" strokeWidth="3" strokeDasharray="16 9 5 9" />
          </g>
          {p < 1 && <g transform={`translate(${tay.x} 0)`}><Hinh src="lam-huong/banlan" x={-105} y={196} w={210} h={129} /></g>}
        </SanKhau>
      )}

      {step >= 4 && (
        <SanKhau onKeo={step === 4 ? keo : undefined} seal={step === 5 ? t.seal : undefined}>
          <rect width="480" height="440" fill="transparent" />
          <g transform="translate(66 56)">
            <g className={k.nang}>
              <circle r="58" fill="transparent" />
              {Array.from({ length: 12 }, (_, i) => <path key={i} d="M-5 -38L0 -56L5 -38Z" transform={`rotate(${i * 30})`} fill="#e9b23a" stroke={MUC} strokeWidth="2.8" strokeLinejoin="round" />)}
            </g>
            <circle r="31" fill="#e5843a" stroke={MUC} strokeWidth="4" />
          </g>
          <ellipse cx="240" cy="396" rx={70 + 70 * xoe} ry="13" fill={MUC} opacity="0.2" />
          <g strokeLinecap="round">
            {Array.from({ length: 41 }, (_, j) => {
              // vẽ từ hai mép vào giữa cho nan giữa nằm trên
              const i = j % 2 ? 40 - (j - 1) / 2 : j / 2;
              const u = (i - 20) / 20;
              const a = u * (7 + 70 * xoe);
              return (
                <g key={i} transform={`translate(240 318) rotate(${a})`}>
                  <path d="M0 0L0 -232" stroke={MUC} strokeWidth="9.4" />
                  <path d="M0 0L0 -128" stroke="#8a5630" strokeWidth="6" />
                  <path d="M0 -132L0 -232" stroke={hex} strokeWidth="5.4" />
                  <circle cy="-232" r="2.6" fill="#fdf6e3" />
                </g>
              );
            })}
            {Array.from({ length: 13 }, (_, i) => {
              const a = ((i - 6) / 6) * (5 + 17 * xoe);
              return <g key={i} transform={`translate(240 318) rotate(${a})`}><path d="M0 0L0 74" stroke={MUC} strokeWidth="10" /><path d="M0 0L0 74" stroke="#8a5630" strokeWidth="6.4" /></g>;
            })}
          </g>
          <path d="M214 304L266 304L264 330L216 330Z" fill="#b5382a" stroke={MUC} strokeWidth="4.5" strokeLinejoin="round" />
          {step === 5 && (
            <motion.g initial={calm ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: calm ? 0 : 0.3 }}>
              <path d={`M${194 - nua} 404L${192 + nua} 400L${195 + nua} 436L${190 - nua} 438Z`} fill="#fdf6e3" stroke={MUC} strokeWidth="3.6" strokeLinejoin="round" />
              <text x="193" y="425" className={k.nhan}>{congThuc}</text>
            </motion.g>
          )}
        </SanKhau>
      )}

      {step === 0 && nhung === 0 && <ChenMau label={t.palette} lang={lang} items={MAU} value={mau} onChange={setMau} />}
    </KhungTro>
  );
}
