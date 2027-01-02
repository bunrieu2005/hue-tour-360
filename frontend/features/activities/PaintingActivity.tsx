'use client';

/**
 * LÀM TRANH GÀ LÀNG SÌNH – cảnh giấy dựng 2.5D
 * Năm bước theo đúng cách làm trong sổ: quét mực → đặt giấy → xoa giấy → tô màu → điểm nhãn.
 * Nét tranh ở lam-tranh/netGa.ts; đồ nghề vẽ bằng scripts/ve-ban-do.mjs (public/game/lam-tranh).
 * Chú Phước đứng trong cảnh, chào lần đầu rồi chỉ từng bước (lời thoại ở lam-tranh/loiThoai.ts).
 * Bước nào cũng có nút bấm thay cho thao tác kéo, dùng được bằng bàn phím.
 */

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { KHUNG, MAT, NET_PHU, VIEN_KHUNG, VUNG, type MauId } from './lam-tranh/netGa';
import KhungTro, { useLoiChao, type TroProps } from './khung/KhungTro';
import ChenMau, { type Mau } from './khung/ChenMau';
import { LOI } from './lam-tranh/loiThoai';
import s from './lam-tranh/LamTranh.module.css';

const MAU: Mau<MauId>[] = [
  { id: 'do', hex: '#c0392b', ten: { vi: 'Đỏ', en: 'Red' }, tu: { vi: 'rễ cây vang', en: 'sappan root' } },
  { id: 'vang', hex: '#e9b23a', ten: { vi: 'Vàng', en: 'Yellow' }, tu: { vi: 'hoa hòe', en: 'pagoda-tree flowers' } },
  { id: 'xanh', hex: '#5d8a4c', ten: { vi: 'Xanh', en: 'Green' }, tu: { vi: 'dành dành, lá mối', en: 'gardenia, moi leaves' } },
  { id: 'tim', hex: '#7d5196', ten: { vi: 'Tím', en: 'Purple' }, tu: { vi: 'hạt mồng tơi', en: 'Malabar spinach seeds' } },
  { id: 'cam', hex: '#dd7a2b', ten: { vi: 'Cam', en: 'Orange' }, tu: { vi: 'gạch non', en: 'soft brick' } },
];
const hexOf = (id?: MauId) => MAU.find((m) => m.id === id)?.hex;

const COPY = {
  vi: {
    region: 'Tự làm một bức tranh gà làng Sình',
    steps: ['Quét mực', 'Đặt giấy', 'Xoa giấy', 'Tô màu', 'Điểm nhãn'],
    help: ['Quét giúp tôi', 'Đặt giấy', 'Xoa giúp tôi', 'Tô nốt giúp tôi', 'Điểm nhãn'],
    toEye: 'Xong phần màu',
    count: (n: number, all: number) => `Đã tô ${n}/${all} phần`,
    palette: 'Chén màu',
    empty: 'chưa tô',
    again: 'Làm tờ khác',
    seal: ['Làng', 'Sình'],
    print: 'Bức tranh gà của bạn',
  },
  en: {
    region: 'Make your own Sinh rooster print',
    steps: ['Ink', 'Lay paper', 'Rub', 'Colour', 'Dot the eye'],
    help: ['Ink it for me', 'Lay the paper', 'Rub it for me', 'Finish colouring', 'Dot the eye'],
    toEye: 'Colours done',
    count: (n: number, all: number) => `${n} of ${all} parts coloured`,
    palette: 'Colour bowls',
    empty: 'not coloured',
    again: 'Make another',
    seal: ['Sinh', 'Village'],
    print: 'Your rooster print',
  },
};

/* ---------------- vết chổi: nhớ đường đã đi và những ô đã phủ ---------------- */
const COT = 6;
const HANG = 7;
const DU = 0.82;

function useVetChoi(active: boolean, onFull: () => void) {
  const [d, setD] = useState('');
  const [full, setFull] = useState(false);
  const cells = useRef(new Set<number>());
  const last = useRef<[number, number] | null>(null);
  const ended = useRef(false);

  const finish = () => {
    if (ended.current) return;
    ended.current = true;
    setFull(true);
    onFull();
  };
  const at = (e: PointerEvent<HTMLElement>): [number, number] => [
    Math.round((e.nativeEvent.offsetX / e.currentTarget.clientWidth) * 1000) / 10,
    Math.round((e.nativeEvent.offsetY / e.currentTarget.clientHeight) * 1200) / 10,
  ];
  const mark = ([x, y]: [number, number]) => {
    for (let c = 0; c < COT; c++) for (let h = 0; h < HANG; h++) {
      const dx = ((c + 0.5) / COT) * 100 - x;
      const dy = ((h + 0.5) / HANG) * 120 - y;
      if (dx * dx + dy * dy < 15 * 15) cells.current.add(h * COT + c);
    }
  };
  const go = (p: [number, number]) => {
    const from = last.current;
    const k = from ? Math.max(1, Math.ceil(Math.hypot(p[0] - from[0], p[1] - from[1]) / 8)) : 1;
    for (let i = 1; i <= k; i++) mark(from ? [from[0] + ((p[0] - from[0]) * i) / k, from[1] + ((p[1] - from[1]) * i) / k] : p);
    last.current = p;
    setD((old) => `${old}${from ? 'L' : 'M'}${p[0]} ${p[1]}${from ? '' : `l.1 0`}`);
    if (cells.current.size >= COT * HANG * DU) finish();
  };
  return {
    d,
    full,
    finish,
    handlers: active && !full
      ? {
          onPointerDown: (e: PointerEvent<HTMLElement>) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            last.current = null;
            go(at(e));
          },
          onPointerMove: (e: PointerEvent<HTMLElement>) => {
            if (last.current) go(at(e));
          },
          onPointerUp: () => { last.current = null; },
          onPointerCancel: () => { last.current = null; },
        }
      : {},
  };
}

/* ---------------------------------- tờ tranh ---------------------------------- */
function ToTranh({ colors, eye, lang, onPaint, onEye }: {
  colors: Partial<Record<string, MauId>>;
  eye: boolean;
  lang: 'vi' | 'en';
  onPaint?: (id: string) => void;
  onEye?: () => void;
}) {
  const t = COPY[lang];
  return (
    <svg
      viewBox={`${KHUNG.x} ${KHUNG.y} ${KHUNG.w} ${KHUNG.h}`}
      className={s.print}
      role={onPaint || onEye ? 'group' : 'img'}
      aria-label={t.print}
    >
      {VUNG.map((v) => {
        const hex = hexOf(colors[v.id]);
        const mau = MAU.find((m) => m.id === colors[v.id])?.ten[lang] ?? t.empty;
        return (
          <g
            key={v.id}
            data-vung={v.id}
            className={onPaint ? s.part : undefined}
            {...(onPaint
              ? {
                  role: 'button',
                  tabIndex: 0,
                  'aria-label': `${v.ten[lang]}: ${mau}`,
                  onClick: () => onPaint(v.id),
                  onKeyDown: (e: React.KeyboardEvent) => {
                    if (e.key !== 'Enter' && e.key !== ' ') return;
                    e.preventDefault();
                    onPaint(v.id);
                  },
                }
              : {})}
          >
            {v.net ? (
              <>
                <path d={v.d} className={s.hit} />
                <path d={v.d} className={s.line} strokeWidth={8.5} />
                <path d={v.d} className={s.fillLine} style={{ stroke: hex ?? '#fdf6e3' }} />
              </>
            ) : (
              <path d={v.d} className={s.shape} style={{ fill: hex ?? '#fdf6e3' }} />
            )}
          </g>
        );
      })}
      <g className={s.noHit}>
        {NET_PHU.map((d) => <path key={d} d={d} className={s.line} strokeWidth={2.8} />)}
        <path d={VIEN_KHUNG} className={s.line} strokeWidth={4.5} />
        {/* trước khi điểm nhãn chỉ có vành mắt trống */}
        <circle cx={MAT.x} cy={MAT.y} r={6.5} fill="#fdf6e3" stroke="#2a1b12" strokeWidth={2.4} />
        {eye && <motion.circle cx={MAT.x} cy={MAT.y} r={3.8} fill="#1d120b" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 380, damping: 16 }} />}
      </g>
      {onEye && (
        <g
          role="button"
          tabIndex={0}
          aria-label={t.help[4]}
          className={s.eye}
          onClick={onEye}
          onKeyDown={(e) => {
            if (e.key !== 'Enter' && e.key !== ' ') return;
            e.preventDefault();
            onEye();
          }}
        >
          <circle cx={MAT.x} cy={MAT.y} r={22} fill="transparent" />
          <circle cx={MAT.x} cy={MAT.y} r={13} className={s.ring} />
        </g>
      )}
    </svg>
  );
}

const DoNghe = ({ ten, w, h, className }: { ten: string; w: number; h: number; className?: string }) => (
  <Image src={`/game/lam-tranh/${ten}.webp`} alt="" width={w} height={h} draggable={false} className={className} />
);

const DA_CHAO = 'huecraft:lam-tranh-da-chao';
const NHAN_VAT: [string, string] = ['/game/lam-tranh/bactho.webp', '/game/lam-tranh/bactho-noi.webp'];

export default function PaintingActivity(props: TroProps) {
  // "Làm tờ khác": đổi key để mọi thứ trở về đầu
  const [round, setRound] = useState(0);
  const [intro, setIntro] = useLoiChao(DA_CHAO);
  return <MotLuot key={round} {...props} intro={intro} onIntro={setIntro} onAgain={() => setRound((n) => n + 1)} />;
}

function MotLuot({ lang, onDone, onItinerary, onClose, intro, onIntro, onAgain }: TroProps & { intro: number; onIntro: (n: number) => void; onAgain: () => void }) {
  const t = COPY[lang];
  const calm = useReducedMotion();
  /** 0..4 = năm bước, 5 = xong */
  const [step, setStep] = useState(0);
  const [colors, setColors] = useState<Partial<Record<string, MauId>>>({});
  const [brush, setBrush] = useState<MauId>('do');
  const [tip, setTip] = useState<{ x: number; y: number } | null>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const later = (next: number, ms: number) => {
    setTip(null);
    timer.current = setTimeout(() => setStep(next), ms);
  };
  const ink = useVetChoi(step === 0, () => later(1, 650));
  const rub = useVetChoi(step === 2, () => later(3, 750));

  const painted = VUNG.filter((v) => colors[v.id]).length;
  const allPainted = painted === VUNG.length;
  const paint = (id: string) => setColors((c) => ({ ...c, [id]: brush }));
  const paintRest = () => setColors((c) => Object.fromEntries(VUNG.map((v) => [v.id, c[v.id] ?? v.mau])));

  const finish = () => {
    setStep(5);
    onDone();
  };

  const onHelp = [
    ink.finish,
    () => setStep(2),
    rub.finish,
    () => (allPainted ? setStep(4) : paintRest()),
    finish,
  ][step];

  // Chổi / miếng xoa đi theo tay, tính theo khung cảnh không bị nghiêng
  const follow = (e: PointerEvent<HTMLDivElement>) => {
    if (step !== 0 && step !== 2) return;
    const r = sceneRef.current!.getBoundingClientRect();
    setTip({ x: e.clientX - r.left, y: e.clientY - r.top });
  };

  const talking = intro >= 0;
  const onTable = step < 3;
  const spring = calm ? { duration: 0 } : { type: 'spring' as const, stiffness: 120, damping: 18 };

  return (
    <KhungTro
      lang={lang}
      region={t.region}
      steps={t.steps}
      step={step}
      loi={LOI[lang]}
      hinh={NHAN_VAT}
      dong={`${ink.d}${rub.d}${painted}`}
      intro={intro}
      onIntro={onIntro}
      onItinerary={onItinerary}
      onClose={onClose}
      again={t.again}
      onAgain={onAgain}
      mau={step === 3}
      sceneRef={sceneRef}
      sceneProps={{ onPointerMove: follow, onPointerDown: follow, onPointerLeave: () => setTip(null) }}
      actions={
        <>
          <button type="button" className={step === 1 || step === 4 || (step === 3 && allPainted) ? s.main : s.second} onClick={onHelp}>
            {step === 3 && allPainted ? t.toEye : t.help[step]}
          </button>
          {step === 3 && <span className={s.count}>{t.count(painted, VUNG.length)}</span>}
        </>
      }
    >
        {/* mặt chiếu nằm nghiêng */}
        <div className={s.space}>
          <div className={s.mat} aria-hidden="true" />
          <motion.div className={s.block} animate={{ opacity: onTable ? 1 : 0, y: onTable ? 0 : 60 }} transition={{ duration: calm ? 0 : 0.35 }}>
            <DoNghe ten="mocban" w={461} h={576} className={s.blockImg} />
            <svg viewBox="0 0 100 125" preserveAspectRatio="none" className={s.blockImg} aria-hidden="true">
              <mask id="lt-muc" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="125">
                {ink.full ? <rect width="100" height="125" fill="#fff" /> : <path d={ink.d} stroke="#fff" strokeWidth="27" strokeLinecap="round" strokeLinejoin="round" fill="none" />}
              </mask>
              <image href="/game/lam-tranh/mocban-muc.webp" width="100" height="125" preserveAspectRatio="none" mask="url(#lt-muc)" />
            </svg>
            {step === 0 && !talking && <div className={s.pad} data-pad {...ink.handlers} />}

            <AnimatePresence>
              {step === 2 && (
                <motion.div
                  key="giay"
                  className={s.sheet}
                  initial={calm ? false : { opacity: 0, x: -180, y: -60, rotate: -14 }}
                  animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
                  exit={{ opacity: 0 }}
                  transition={spring}
                >
                  {/* mặt sau tờ giấy: nét mực thấm mờ, ngược chiều */}
                  <svg viewBox={`${KHUNG.x} ${KHUNG.y} ${KHUNG.w} ${KHUNG.h}`} preserveAspectRatio="none" className={s.through} aria-hidden="true">
                    <mask id="lt-xoa" maskUnits="userSpaceOnUse" x={KHUNG.x} y={KHUNG.y} width={KHUNG.w} height={KHUNG.h}>
                      <g transform={`translate(${KHUNG.x} ${KHUNG.y}) scale(${KHUNG.w / 100} ${KHUNG.h / 120})`}>
                        {rub.full ? <rect width="100" height="120" fill="#fff" /> : <path d={rub.d} stroke="#fff" strokeWidth="27" strokeLinecap="round" strokeLinejoin="round" fill="none" />}
                      </g>
                    </mask>
                    <g mask="url(#lt-xoa)">
                      <g transform={`translate(${KHUNG.x * 2 + KHUNG.w} 0) scale(-1 1)`}>
                        {[...VUNG.map((v) => v.d), ...NET_PHU, VIEN_KHUNG].map((d) => <path key={d} d={d} className={s.line} strokeWidth={3.6} />)}
                      </g>
                    </g>
                  </svg>
                  <div className={s.pad} data-pad {...rub.handlers} />
                </motion.div>
              )}
            </AnimatePresence>
            {step === 1 && <button type="button" className={s.drop} aria-label={t.help[1]} onClick={() => setStep(2)} />}
          </motion.div>
        </div>

        {/* đồ nghề dựng đứng hai bên */}
        {onTable && (
          <>
            <div aria-hidden="true" className={s.bowl} data-dim={step !== 0 || undefined}>
              <DoNghe ten="batmuc" w={365} h={278} />
            </div>
            <button type="button" tabIndex={step === 1 ? 0 : -1} disabled={step !== 1} aria-label={t.help[1]} className={s.stack} data-now={step === 1 || undefined} data-dim={step === 2 || undefined} onClick={() => setStep(2)}>
              <DoNghe ten="chonggiay" w={397} h={317} />
            </button>
          </>
        )}
        {!talking && (step === 0 || step === 2) && !(step === 0 ? ink.full : rub.full) && (
          <div aria-hidden="true" className={step === 0 ? s.brushTool : s.rubTool} data-held={tip ? '' : undefined} style={tip ? { left: tip.x, top: tip.y } : undefined}>
            {step === 0 ? <DoNghe ten="choimuc" w={221} h={429} /> : <DoNghe ten="miengxoa" w={317} h={253} />}
          </div>
        )}

        {/* tờ tranh nhấc lên, treo trên khung tre */}
        {!onTable && (
          <div className={s.hang}>
            <motion.div className={s.frame} initial={calm ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
              <DoNghe ten="khungtre" w={685} h={765} />
            </motion.div>
            <motion.div
              className={s.hung}
              initial={calm ? false : { rotateX: 38, rotateY: -180, y: 130, scale: 0.86 }}
              animate={{ rotateX: 0, rotateY: 0, y: 0, scale: 1 }}
              transition={calm ? { duration: 0 } : { duration: 0.9, ease: [0.22, 0.8, 0.24, 1] }}
            >
              <ToTranh colors={colors} eye={step === 5} lang={lang} onPaint={step === 3 ? paint : undefined} onEye={step === 4 ? finish : undefined} />
            </motion.div>
            {step === 5 && (
              <motion.div aria-hidden="true" className={s.seal} initial={calm ? false : { opacity: 0, scale: 2.4, rotate: 14 }} animate={{ opacity: 1, scale: 1, rotate: -12 }} transition={{ delay: calm ? 0 : 0.45, type: 'spring', stiffness: 300, damping: 18 }}>
                {t.seal[0]}<br />{t.seal[1]}
              </motion.div>
            )}
          </div>
        )}

        {step === 3 && <ChenMau label={t.palette} lang={lang} items={MAU} value={brush} onChange={setBrush} />}
    </KhungTro>
  );
}
