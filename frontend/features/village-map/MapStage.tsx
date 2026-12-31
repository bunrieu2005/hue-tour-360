'use client';

/**
 * CẢNH 2.5D: tờ bản đồ giấy nằm nghiêng, hình cắt giấy dựng đứng như sách nổi.
 * Chỉ dùng CSS 3D, không cần three.js.
 *
 * .stage   khung nhìn (perspective)
 *  .rig    nghiêng nhẹ theo chuột
 *   .world mặt bản đồ, đơn vị vẽ 1600×1000 nhân với K (K = độ phóng lớn nhất → hình luôn nét)
 */

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react';
import Image from 'next/image';
import { CENTER, MAP_H, MAP_VILLAGES, MAP_W, curve, type Lang, type MapRoute, type MapVillage } from './mapData';
import s from './VillageMap.module.css';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export type StagePhase = 'wait' | 'unfold' | 'ready';

/** độ nghiêng mặt bàn: điện thoại nghiêng ít hơn để bản đồ cao thêm */
const TILT = { wide: 34, compact: 24 };

/** Cảnh vật trang trí: [hình, x, y, rộng, cao, chỉ hiện trên màn lớn] */
type Prop = [art: string, x: number, y: number, w: number, h: number, wide?: 1];
const PROPS: Prop[] = [
  ['nui2', 180, 545, 270, 156],
  ['nui1', 372, 612, 250, 144],
  ['nui1', 130, 700, 210, 121, 1],
  ['nui2', 400, 905, 270, 156],
  ['nui1', 172, 935, 250, 144],
  ['thong', 452, 768, 62, 84, 1],
  ['thong', 498, 800, 50, 67, 1],
  ['thong', 640, 960, 58, 78, 1],
  ['ngomon', 800, 556, 218, 140],
  ['thienmu', 574, 600, 68, 136],
  ['tre', 480, 600, 54, 73, 1],
  ['nha', 1000, 330, 72, 51, 1],
  ['tre', 962, 408, 58, 78],
  ['nha', 1322, 432, 80, 57],
  ['tre', 1096, 560, 56, 75, 1],
  ['cau', 1330, 560, 56, 75, 1],
  ['nha', 1130, 690, 76, 54, 1],
  ['cau', 1440, 700, 58, 78],
  ['nha', 1470, 640, 74, 53, 1],
  ['nha', 390, 372, 74, 53, 1],
  ['tre', 588, 322, 60, 81],
  ['cau', 330, 440, 54, 73, 1],
  ['nha', 560, 720, 70, 50, 1],
  ['thong', 850, 792, 56, 75],
  ['nha', 850, 712, 72, 51, 1],
  ['nha', 1010, 940, 78, 56, 1],
  ['cau', 1090, 948, 54, 73, 1],
];

/** Vật trôi: đò trên sông, thuyền trên phá và ngoài biển */
const BOATS: Prop[] = [
  ['do', 1044, 470, 74, 42],
  ['do', 1390, 372, 70, 40],
  ['thuyen', 1450, 182, 62, 67],
];
const CLOUDS: [string, number, number, number, number, number][] = [
  // hình, x, y, rộng, độ cao khỏi mặt giấy, trễ (giây)
  ['may1', 250, 470, 210, 120, 0],
  ['may2', 700, 150, 150, 110, -9],
  ['may2', 1330, 250, 150, 130, -4],
];

const px = (v: number) => `calc(${v}px * var(--k))`;

export interface Camera {
  x: number;
  y: number;
  /** 0 = toàn cảnh, 1 = sát một làng, ở giữa = xem một đường đi */
  zoom: number;
}

interface MapStageProps {
  lang: Lang;
  phase: StagePhase;
  camera: Camera;
  selected?: MapVillage;
  route?: MapRoute;
  nextLine?: { from: MapVillage; to: MapVillage };
  visited: string[];
  freshSeal?: string;
  compact: boolean;
  onSelect: (id: string) => void;
  onBackground: () => void;
  onPaperReady: () => void;
}

interface Size {
  w: number;
  h: number;
}

/** Quy đổi "camera" thành phép biến hình CSS, theo cỡ khung nhìn */
function useView(size: Size | null, compact: boolean) {
  if (!size) return null;
  const { w, h } = size;
  const far = compact ? Math.max(w / 1100, 0.3) : Math.min((w * 0.86) / MAP_W, (h * 1.0) / MAP_H);
  const near = compact ? Math.min(1.02, w / 400) : Math.min(1.75, Math.max(far * 1.85, 1.05));
  return { w, h, far, near };
}

export default function MapStage({ lang, phase, camera, selected, route, nextLine, visited, freshSeal, compact, onSelect, onBackground, onPaperReady }: MapStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<Size | null>(null);
  const view = useView(size, compact);
  const tilt = compact ? TILT.compact : TILT.wide;

  useIsoLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const read = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /* ------------ vị trí camera ------------ */
  const pan = useRef({ x: camera.x, y: camera.y });
  const scaleOf = (z: number) => (view ? view.far * Math.pow(view.near / view.far, z) : 1);
  const scale = scaleOf(camera.zoom);
  // thẻ làng nằm bên trái trên máy tính → đẩy làng đang chọn sang phải một chút
  // làng ở phía bắc: kéo bản đồ lên để mép trên không hở mặt bàn
  const north = (Math.max(0, 440 - camera.y) / 440) * (camera.zoom > 0.9 ? 0.36 : 0);
  const focus = view
    ? compact
      ? { x: view.w / 2, y: view.h * (camera.zoom > 0.9 ? 0.82 - north : 0.44) }
      : { x: view.w * (camera.zoom > 0.9 ? 0.63 : 0.5), y: view.h * (camera.zoom > 0.9 ? 0.7 - north : 0.52) }
    : { x: 0, y: 0 };

  const transformFor = (x: number, y: number) => {
    const k = view?.near ?? 1;
    return `translate3d(${focus.x.toFixed(1)}px, ${focus.y.toFixed(1)}px, 0) rotateX(${tilt}deg) scale(${(scale / k).toFixed(4)}) translate3d(${(-x * k).toFixed(1)}px, ${(-y * k).toFixed(1)}px, 0)`;
  };
  const transform = transformFor(camera.x, camera.y);

  useEffect(() => {
    pan.current = { x: camera.x, y: camera.y };
    // kéo tay đã ghi thẳng vào style; React không biết nên trả lại giá trị đúng ở đây
    if (worldRef.current) worldRef.current.style.transform = transform;
  }, [camera, transform]);

  /* ------------ nghiêng nhẹ theo chuột ------------ */
  useEffect(() => {
    const stage = stageRef.current;
    const rig = rigRef.current;
    if (!stage || !rig || phase !== 'ready') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    let raf = 0;
    const cur = { x: 0, y: 0 };
    const to = { x: 0, y: 0 };
    const tick = () => {
      cur.x += (to.x - cur.x) * 0.09;
      cur.y += (to.y - cur.y) * 0.09;
      rig.style.transform = `rotateX(${(-cur.y * 3).toFixed(3)}deg) rotateY(${(cur.x * 4).toFixed(3)}deg)`;
      raf = Math.abs(to.x - cur.x) + Math.abs(to.y - cur.y) > 0.002 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      to.x = (e.clientX - r.left) / r.width - 0.5;
      to.y = (e.clientY - r.top) / r.height - 0.5;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const leave = () => {
      to.x = to.y = 0;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    stage.addEventListener('pointermove', move);
    stage.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      stage.removeEventListener('pointermove', move);
      stage.removeEventListener('pointerleave', leave);
    };
  }, [phase]);

  /* ------------ kéo bản đồ ------------ */
  const drag = useRef<{ id: number; x: number; y: number; px: number; py: number; moved: boolean } | null>(null);
  const justDragged = useRef(false);

  const onDown = (e: ReactPointerEvent) => {
    if (e.button !== 0 || phase !== 'ready') return;
    justDragged.current = false;
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, px: pan.current.x, py: pan.current.y, moved: false };
  };
  const onMove = (e: ReactPointerEvent) => {
    const d = drag.current;
    const world = worldRef.current;
    if (!d || d.id !== e.pointerId || !world) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.moved) {
      if (Math.hypot(dx, dy) < 7) return;
      d.moved = true;
      stageRef.current?.setPointerCapture(e.pointerId);
      world.dataset.drag = '1';
    }
    const x = Math.min(MAP_W - 60, Math.max(60, d.px - dx / scale));
    const y = Math.min(MAP_H - 60, Math.max(60, d.py - dy / (scale * 0.82)));
    pan.current = { x, y };
    world.style.transform = transformFor(x, y);
  };
  const onUp = (e: ReactPointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    justDragged.current = d.moved;
    drag.current = null;
    if (worldRef.current) delete worldRef.current.dataset.drag;
  };
  const onClickCapture = useCallback((e: React.MouseEvent) => {
    // vừa kéo xong thì không tính là bấm chọn
    if (!justDragged.current) return;
    justDragged.current = false;
    e.stopPropagation();
    e.preventDefault();
  }, []);

  const lines = route ? route.lines : nextLine ? [[[nextLine.from.x, nextLine.from.y], [nextLine.to.x, nextLine.to.y]] as [number, number][]] : [];
  const lineKey = route ? route.id : nextLine ? `${nextLine.from.id}>${nextLine.to.id}` : '';

  const paper = (i: number) => (
    <div className={s.sheet}>
      {/* eslint-disable-next-line @next/next/no-img-element -- một ảnh dùng chung cho 4 tấm gấp */}
      <img src="/ban-do/nen.webp" alt="" draggable={false} style={{ left: `${-i * 100}%` }} onLoad={i === 1 ? onPaperReady : undefined} />
      <span className={s.shade} />
    </div>
  );

  const stand = (key: string, [art, x, y, w, h, wide]: Prop, i: number, cls = '') => (
    <div
      key={key}
      className={`${s.stand} ${wide ? s.wideOnly : ''}`}
      style={{ left: px(x), top: px(y), width: px(w), height: px(h), '--i': i } as CSSProperties}
    >
      <span className={s.ground} />
      <div className={s.pop}>
        <Image className={cls} src={`/ban-do/${art}.webp`} alt="" width={w * 2} height={h * 2} sizes={`${w * 2}px`} draggable={false} />
      </div>
    </div>
  );

  return (
    <div
      ref={stageRef}
      className={s.stage}
      data-phase={size ? phase : 'wait'}
      data-near={camera.zoom > 0.9 || undefined}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onClickCapture={onClickCapture}
      onClick={onBackground}
    >
      <div ref={rigRef} className={s.rig}>
        <div
          ref={worldRef}
          className={s.world}
          style={{ '--k': view?.near ?? 1, '--tilt': `${tilt}deg`, width: px(MAP_W), height: px(MAP_H), transform } as CSSProperties}
        >
          <span className={s.paperShadow} />

          {/* tờ giấy gấp tư, mở ra từ nếp giữa */}
          <div className={`${s.panel} ${s.p2}`}>
            {paper(1)}
            <div className={`${s.panel} ${s.p1}`}>{paper(0)}</div>
          </div>
          <div className={`${s.panel} ${s.p3}`}>
            {paper(2)}
            <div className={`${s.panel} ${s.p4}`}>{paper(3)}</div>
          </div>

          {/* tên bản đồ in trên giấy */}
          <div className={s.cartouche} aria-hidden="true">
            <b>{lang === 'vi' ? 'Làng nghề' : 'Craft villages'}</b>
            <b>{lang === 'vi' ? 'xứ Huế' : 'of Hue'}</b>
            <span>{lang === 'vi' ? 'Bản đồ vẽ tay, không theo tỉ lệ' : 'Drawn by hand, not to scale'}</span>
          </div>
          <span className={s.place} style={{ left: px(1350), top: px(300), rotate: '42deg' }} aria-hidden="true">{lang === 'vi' ? 'Phá Tam Giang' : 'Tam Giang Lagoon'}</span>
          <span className={s.place} style={{ left: px(1000), top: px(612), rotate: '-3deg' }} aria-hidden="true">{lang === 'vi' ? 'Cầu Trường Tiền' : 'Truong Tien Bridge'}</span>
          <span className={s.place} style={{ left: px(520), top: px(624) }} aria-hidden="true">{lang === 'vi' ? 'Chùa Thiên Mụ' : 'Thien Mu Pagoda'}</span>

          {/* đường đi gợi ý */}
          <svg className={s.lines} viewBox={`0 0 ${MAP_W} ${MAP_H}`} aria-hidden="true">
            {lines.map((pts, i) => {
              const d = curve(pts);
              const id = `ve-${lineKey}-${i}`.replace(/[^\w-]/g, '_');
              return (
                <g key={id}>
                  <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width={MAP_W} height={MAP_H}>
                    <path className={s.reveal} d={d} pathLength={1} />
                  </mask>
                  <g mask={`url(#${id})`}>
                    <path d={d} className={s.lineBack} />
                    <path d={d} className={s.lineInk} />
                  </g>
                </g>
              );
            })}
            {route && <circle cx={CENTER[0]} cy={CENTER[1]} r="9" className={s.startDot} />}
          </svg>

          {PROPS.map((p, i) => stand(`p${i}`, p, i % 9))}
          {BOATS.map((p, i) => stand(`b${i}`, p, 6 + i, `${s.float} ${i % 2 ? s.floatB : ''}`))}

          {/* sáu làng */}
          {MAP_VILLAGES.map((v, i) => {
            const isOn = selected?.id === v.id;
            const dim = route ? !route.villages.includes(v.id) : false;
            const seen = visited.includes(v.id);
            return (
              <div
                key={v.id}
                className={`${s.stand} ${s.village}`}
                data-on={isOn || undefined}
                data-dim={dim || undefined}
                style={{ left: px(v.x), top: px(v.y), '--i': 4 + i * 1.6 } as CSSProperties}
              >
                <span className={s.ring} />
                <div className={s.pop}>
                  <button
                    type="button"
                    className={s.marker}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelect(v.id);
                    }}
                    aria-pressed={isOn}
                    aria-label={`${v.name[lang]}, ${v.craft[lang]}${seen ? (lang === 'vi' ? ', đã ghé' : ', visited') : ''}`}
                  >
                    <span className={s.lift}>
                      <Image src={`/ban-do/${v.art}.webp`} alt="" width={428} height={428} sizes="428px" draggable={false} priority />
                      {seen && (
                        <span className={s.seal} data-fresh={freshSeal === v.id || undefined}>
                          {lang === 'vi' ? <>Đã<br />ghé</> : <>Been<br />here</>}
                        </span>
                      )}
                    </span>
                    <span className={s.tag}>
                      <b>{v.name[lang]}</b>
                      <i>{v.craft[lang]}</i>
                    </span>
                  </button>
                </div>
              </div>
            );
          })}

          {CLOUDS.map(([art, x, y, w, z, delay], i) => (
            <div key={i} className={s.cloud} style={{ left: px(x), top: px(y), width: px(w), '--z': `calc(${z}px * var(--k))`, '--d': `${delay}s` } as CSSProperties}>
              <Image src={`/ban-do/${art}.webp`} alt="" width={w * 2} height={Math.round(w * 0.9)} sizes={`${w * 2}px`} draggable={false} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
