'use client';

/**
 * LÀM MỘT CÀNH HOA GIẤY THANH TIÊN – cảnh giấy dựng 2.5D
 * Năm bước: nhuộm cuống → đục cánh → tạo nếp → xâu hoa → buộc cành (nguồn ghi ở lam-hoa/loiThoai.ts).
 * Bước nào cũng có nút bấm thay cho thao tác kéo, dùng được bằng bàn phím.
 */

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import KhungTro, { useLoiChao, type TroProps } from './khung/KhungTro';
import ChenMau, { type Mau } from './khung/ChenMau';
import NhungMau from './khung/NhungMau';
import SanKhau, { Hinh, MUC, Nut } from './khung/SanKhau';
import { BongHoa, CANH, LopCanh, Nhuy, canhD } from './lam-hoa/Hoa';
import { LOI } from './lam-hoa/loiThoai';
import s from './lam-tranh/LamTranh.module.css';

const MAU: Mau[] = [
  { id: 'do', hex: '#c8402f', ten: { vi: 'Đỏ', en: 'Red' } },
  { id: 'vang', hex: '#edb93c', ten: { vi: 'Vàng', en: 'Yellow' } },
  { id: 'hong', hex: '#ea94a8', ten: { vi: 'Hồng', en: 'Pink' } },
  { id: 'tim', hex: '#8a5fa8', ten: { vi: 'Tím', en: 'Purple' } },
  { id: 'cam', hex: '#e5843a', ten: { vi: 'Cam', en: 'Orange' } },
];
const hexOf = (id?: string) => MAU.find((m) => m.id === id)?.hex ?? '#fdf6e3';
const XANH = '#3f7a46';

const COPY = {
  vi: {
    region: 'Tự làm một cành hoa giấy Thanh Tiên',
    steps: ['Nhuộm cuống', 'Đục cánh', 'Tạo nếp', 'Xâu hoa', 'Buộc cành'],
    help: ['Nhúng giúp tôi', 'Đục một lớp', 'Vuốt giúp tôi', 'Xâu lớp này', 'Gắn hết giúp tôi'],
    count: [
      (n: number) => `Đã nhúng ${n}/2 lần`,
      (n: number) => `Đã có ${n}/3 lớp`,
      (n: number) => `Đã vuốt ${n}/24 cánh`,
      (n: number) => `Đã xâu ${n}/3 lớp`,
      (n: number) => `Đã gắn ${n}/8 bông`,
    ],
    palette: 'Màu giấy',
    chisel: 'Đục vào tờ giấy',
    layer: ['Lớp lớn', 'Lớp vừa', 'Lớp nhỏ'],
    thread: 'xâu vào cuống',
    slot: (lon: boolean, n: number, co: boolean) => `${lon ? 'Bông lớn' : 'Bông nhỏ'} ${n}${co ? ', đã gắn' : ', còn trống'}`,
    again: 'Làm cành khác',
    seal: ['Thanh', 'Tiên'],
  },
  en: {
    region: 'Make your own Thanh Tien paper flower branch',
    steps: ['Dye stems', 'Cut petals', 'Crease', 'Thread', 'Tie branch'],
    help: ['Dip it for me', 'Cut one layer', 'Crease them for me', 'Thread this layer', 'Add them all'],
    count: [
      (n: number) => `Dipped ${n} of 2`,
      (n: number) => `${n} of 3 layers`,
      (n: number) => `${n} of 24 petals`,
      (n: number) => `${n} of 3 threaded`,
      (n: number) => `${n} of 8 blossoms`,
    ],
    palette: 'Paper colours',
    chisel: 'Chisel the sheet',
    layer: ['Large layer', 'Middle layer', 'Small layer'],
    thread: 'thread onto the stem',
    slot: (lon: boolean, n: number, co: boolean) => `${lon ? 'Large' : 'Small'} blossom ${n}, ${co ? 'added' : 'empty'}`,
    again: 'Make another',
    seal: ['Thanh', 'Tien'],
  },
};

/** ba lớp: lớn, vừa, nhỏ */
const BK = [96, 74, 52];
/** chỗ ba lớp nằm khi tạo nếp */
const NEP = [[132, 170], [348, 128], [318, 322]];
/** chỗ ba lớp nằm chờ xâu */
const CHO = [[92, 334], [392, 330], [84, 178]];
const DAU = [240, 132];
/** chỗ tám bông trên cành: ba lớn, năm nhỏ */
const CANH_HOA: [number, number, number][] = [[240, 142, 52], [156, 186, 50], [324, 186, 50], [240, 50, 34], [130, 92, 34], [350, 92, 34], [70, 232, 34], [410, 232, 34]];
const trong = () => BK.map(() => Array<boolean>(CANH).fill(false));

export default function FlowerActivity(props: TroProps) {
  const [round, setRound] = useState(0);
  const [intro, setIntro] = useLoiChao('huecraft:lam-hoa-da-chao');
  return <MotLuot key={round} {...props} intro={intro} onIntro={setIntro} onAgain={() => setRound((n) => n + 1)} />;
}

function MotLuot({ lang, onDone, onItinerary, onClose, intro, onIntro, onAgain }: TroProps & { intro: number; onIntro: (n: number) => void; onAgain: () => void }) {
  const t = COPY[lang];
  const calm = useReducedMotion();
  const [step, setStep] = useState(0);
  const [nhung, setNhung] = useState(0);
  const [giay, setGiay] = useState('do');
  const [lop, setLop] = useState<string[]>([]);
  const [nhat, setNhat] = useState(0);
  const [nep, setNep] = useState(trong);
  const [que, setQue] = useState({ x: 236, y: 250 });
  const [xau, setXau] = useState(0);
  const [gan, setGan] = useState<number[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const later = (fn: () => void, ms: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(fn, ms);
  };

  const nhungMotLan = () => {
    if (nhung >= 2) return;
    setNhung(nhung + 1);
    if (nhung + 1 === 2) later(() => setStep(1), 1000);
  };

  const ducXong = () => {
    if (lop.length >= 3) return;
    setLop([...lop, giay]);
    setNhat(0);
    if (lop.length + 1 === 3) later(() => setStep(2), 900);
    // gợi ý màu khác cho lớp sau, khách vẫn đổi được
    else setGiay(MAU[(MAU.findIndex((m) => m.id === giay) + 1) % MAU.length].id);
  };
  const duc = () => (nhat >= 2 ? ducXong() : lop.length < 3 && setNhat(nhat + 1));

  const soNep = nep.flat().filter(Boolean).length;
  const vuot = (x: number, y: number) => {
    if (soNep === 24) return;
    const moi = nep.map((l, i) => l.map((co, j) => {
      if (co) return true;
      const a = (j * 2 * Math.PI) / CANH;
      const dx = NEP[i][0] + Math.sin(a) * BK[i] * 0.64 - x;
      const dy = NEP[i][1] - Math.cos(a) * BK[i] * 0.64 - y;
      return Math.hypot(dx, dy) < BK[i] * 0.2 + 9;
    }));
    const n = moi.flat().filter(Boolean).length;
    if (n === soNep) return;
    // còn sót một hai cánh thì cho qua, khỏi phải dò
    if (n >= 22) nepHet();
    else setNep(moi);
  };
  const nepHet = () => {
    setNep(BK.map(() => Array<boolean>(CANH).fill(true)));
    later(() => setStep(3), 900);
  };

  const xauLop = () => {
    if (xau >= 3) return;
    setXau(xau + 1);
    if (xau + 1 === 3) later(() => setStep(4), 1300);
  };

  const ganHoa = (ids: number[]) => {
    const moi = [...new Set([...gan, ...ids])];
    setGan(moi);
    if (moi.length === 8 && gan.length < 8) later(() => {
      setStep(5);
      onDone();
    }, 900);
  };

  const onHelp = [nhungMotLan, ducXong, nepHet, xauLop, () => ganHoa(CANH_HOA.map((_, i) => i))][step];
  const dem = [nhung, lop.length, soNep, xau, gan.length][step];
  const het = dem === [2, 3, 24, 3, 8][step];
  const mau = lop.map(hexOf);
  const spring = calm ? { duration: 0 } : { type: 'spring' as const, stiffness: 120, damping: 16 };

  return (
    <KhungTro
      lang={lang}
      region={t.region}
      steps={t.steps}
      step={step}
      loi={LOI[lang]}
      hinh={['/game/lam-hoa/chuhoa.webp', '/game/lam-hoa/chuhoa-noi.webp']}
      dong={`${nhung}${lop}${nhat}${soNep}${xau}${gan}`}
      intro={intro}
      onIntro={onIntro}
      onItinerary={onItinerary}
      onClose={onClose}
      again={t.again}
      onAgain={onAgain}
      mau={step === 1}
      actions={
        <>
          <button type="button" className={s.second} onClick={onHelp} disabled={het}>{t.help[step]}</button>
          <span className={s.count}>{t.count[step]?.(dem)}</span>
        </>
      }
    >
      {step === 0 && <NhungMau chau="chau-xanh" hex={XANH} lan={nhung} can={2} onNhung={nhungMotLan} />}

      {step === 1 && (
        <SanKhau>
          <Hinh src="lam-hoa/khuonduc" x={76} y={158} w={328} h={268} />
          {lop.length < 3 && (
            <Nut label={t.chisel} onClick={duc}>
              <motion.g key={`${lop.length}`} initial={calm ? false : { x: 120, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={spring}>
                <motion.g key={nhat} initial={nhat && !calm ? { y: 4 } : false} animate={{ y: 0 }} transition={{ type: 'spring', stiffness: 900, damping: 10 }}>
                  <path d="M154 216L328 214L344 358L136 360Z" fill={hexOf(giay)} stroke={MUC} strokeWidth="4" strokeLinejoin="round" />
                  <path d="M328 214L344 358L322 358L310 214Z" fill={MUC} opacity="0.1" />
                  <g transform="translate(240 288) scale(1 .78)">
                    {Array.from({ length: CANH }, (_, i) => {
                      const cat = i < Math.ceil((nhat * CANH) / 3);
                      return <path key={i} d={canhD(BK[lop.length] * 0.86)} transform={`rotate(${(i * 360) / CANH})`} fill={cat ? MUC : 'none'} fillOpacity={cat ? 0.16 : 0} stroke={cat ? MUC : '#fffaf0'} strokeWidth={cat ? 3.6 : 3} strokeDasharray={cat ? undefined : '7 6'} strokeLinejoin="round" />;
                    })}
                  </g>
                </motion.g>
              </motion.g>
              <motion.g
                initial={false}
                animate={{ x: 240 + Math.sin((nhat * 2 + 0.7) * 2.09 / 2) * BK[lop.length] * 0.8, y: 288 - Math.cos((nhat * 2 + 0.7) * 2.09 / 2) * BK[lop.length] * 0.62 }}
                transition={calm ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 22 }}
              >
                <g transform="rotate(14)"><Hinh src="lam-hoa/duc" x={-46} y={-170} w={92} h={178} /></g>
              </motion.g>
            </Nut>
          )}
          {lop.map((id, i) => (
            <motion.g key={i} initial={calm ? false : { x: 240, y: 288, scale: 1.3 }} animate={{ x: [104, 240, 362][i], y: 84, scale: 1 }} transition={spring}>
              <LopCanh r={BK[i] * 0.66} mau={hexOf(id)} nep={nep[i]} />
            </motion.g>
          ))}
        </SanKhau>
      )}

      {step === 2 && (
        <SanKhau onKeo={(p) => {
          setQue({ x: p.x, y: p.y });
          if (p.giu) vuot(p.x, p.y);
        }}>
          <rect width="480" height="440" fill="transparent" />
          {BK.map((r, i) => (
            <motion.g key={r} initial={calm ? false : { x: [104, 240, 362][i], y: 84, scale: 0.66 }} animate={{ x: NEP[i][0], y: NEP[i][1], scale: 1 }} transition={spring}>
              <LopCanh r={r} mau={mau[i]} nep={nep[i]} />
            </motion.g>
          ))}
          {soNep < 24 && <g transform={`translate(${que.x} ${que.y}) rotate(24)`} pointerEvents="none"><Hinh src="lam-hoa/quego" x={-36} y={-178} w={72} h={195} /></g>}
        </SanKhau>
      )}

      {step === 3 && (
        <SanKhau>
          <g strokeLinecap="round">
            <path d={`M${DAU[0]} ${DAU[1]}Q246 280 238 418`} fill="none" stroke={MUC} strokeWidth="11" />
            <path d={`M${DAU[0]} ${DAU[1]}Q246 280 238 418`} fill="none" stroke={XANH} strokeWidth="6" />
          </g>
          {BK.map((r, i) => {
            // xâu từ lớp nhỏ (2) tới lớp lớn (0)
            const roi = i >= 3 - xau;
            const toi = i === 2 - xau;
            return (
              <motion.g key={r} initial={false} animate={roi ? { x: DAU[0], y: DAU[1], scale: 1, rotate: i * 22.5 } : { x: CHO[i][0], y: CHO[i][1], scale: 0.8, rotate: 0 }} transition={calm ? { duration: 0 } : { type: 'spring', stiffness: 70, damping: 14 }}>
                {roi ? <LopCanh r={r} mau={mau[i]} nep /> : (
                  <Nut label={`${t.layer[i]}: ${t.thread}`} disabled={!toi} moi={toi} onClick={xauLop}><LopCanh r={r} mau={mau[i]} nep /></Nut>
                )}
              </motion.g>
            );
          })}
          <g transform={`translate(${DAU[0]} ${DAU[1]})`} pointerEvents="none"><Nhuy r={24} /></g>
        </SanKhau>
      )}

      {step >= 4 && (
        <SanKhau seal={step === 5 ? t.seal : undefined}>
          <g fill="none" strokeLinecap="round">
            {[MUC, XANH].map((c, k) => CANH_HOA.map(([x, y]) => <path key={`${c}${x}${y}`} d={`M240 326Q${240 + (x - 240) * 0.25} ${y + (326 - y) * 0.42} ${x} ${y}`} stroke={c} strokeWidth={k ? 4.6 : 9} />))}
            {[[186, 262, -50], [296, 262, 50], [206, 232, -24], [274, 232, 24]].map(([x, y, a]) => (
              <path key={x} d="M0 0C-16 -12 -15 -36 0 -48C15 -36 16 -12 0 0ZM0 -6L0 -36" transform={`translate(${x} ${y}) rotate(${a})`} fill="#5d8a4c" stroke={MUC} strokeWidth="3.4" strokeLinejoin="round" />
            ))}
          </g>
          <path d="M224 292L256 292L258 306L222 306Z" fill="#b5382a" stroke={MUC} strokeWidth="3.6" strokeLinejoin="round" />
          <Hinh src="lam-hoa/binhsu" x={152} y={282} w={176} h={156} />
          {[3, 4, 5, 6, 7, 1, 2, 0].map((i) => {
            const [x, y, r] = CANH_HOA[i];
            const co = gan.includes(i);
            const lon = i < 3;
            const hoa = (
              <motion.g initial={calm ? false : { scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={spring}>
                {/* đảo thứ tự màu cho cành khỏi đều tăm tắp */}
                <BongHoa r={r} mau={[0, 1, 2].map((k) => mau[(k + (lon ? 0 : 1 + (i % 2))) % 3])} />
              </motion.g>
            );
            return (
              <g key={i} transform={`translate(${x} ${y})`}>
                {step === 5 ? hoa : (
                  <Nut label={t.slot(lon, lon ? i + 1 : i - 2, co)} disabled={co} onClick={() => ganHoa([i])}>
                    {co ? hoa : <circle r={r * 0.82} fill="#fffaf0" fillOpacity="0.72" stroke="#b5382a" strokeWidth="3.4" strokeDasharray="8 7" />}
                  </Nut>
                )}
              </g>
            );
          })}
        </SanKhau>
      )}

      {step === 1 && <ChenMau label={t.palette} lang={lang} items={MAU} value={giay} onChange={setGiay} />}
    </KhungTro>
  );
}
