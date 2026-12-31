/**
 * VẼ BẢN ĐỒ LÀNG NGHỀ (nền giấy + các hình dựng 2.5D)
 * Chạy:  node scripts/ve-ban-do.mjs            → vẽ lại tất cả
 *        node scripts/ve-ban-do.mjs sinh nui   → chỉ vẽ vài hình
 * Kết quả nằm ở public/ban-do/*.webp
 *
 * Lối vẽ theo tranh làng Sình: nét mực đậm, mảng màu phẳng, giấy dó ngả vàng.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'ban-do');
fs.mkdirSync(OUT, { recursive: true });

const C = {
  ink: '#2a1b12', paper: '#f5ead0', cream: '#fdf6e3', red: '#c0392b', deep: '#8f2a1f', yellow: '#e9b23a',
  gold: '#c98a1d', green: '#5d8a4c', leaf: '#3f6b3c', lime: '#a9bd62', blue: '#3a6c93', indigo: '#28466a',
  sky: '#9cc3c0', water: '#a9cdc6', pink: '#e58aa0', violet: '#7d5196', brown: '#8a5a34', wood: '#a9713f',
  clay: '#a4562f', stone: '#cbb893', sand: '#efd9a2', orange: '#dd7a2b',
};

/** số ngẫu nhiên có hạt giống: vẽ lại lần nào cũng ra đúng hình cũ */
const rng = (seed) => () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
};
const n = (v) => Math.round(v * 10) / 10;

const P = (d, fill = 'none', sw = 5, x = '') =>
  `<path d="${d}" fill="${fill}" stroke="${C.ink}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
const L = (d, sw = 3, c = C.ink, x = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
const F = (d, fill, x = '') => `<path d="${d}" fill="${fill}" ${x}/>`;
const O = (cx, cy, rx, ry, fill, sw = 4) =>
  `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}" stroke="${C.ink}" stroke-width="${sw}"/>`;
const G = (t, s) => `<g transform="${t}">${s}</g>`;

/* ------------------------------------------------------------------ */
/* 1. HÌNH DỰNG (cắt giấy, viền kem)                                    */
/* ------------------------------------------------------------------ */

function rooster() {
  return [
    P('M222 156C220 118 234 90 264 84C258 108 254 132 240 162Z', C.green, 4),
    P('M230 162C240 130 256 114 276 116C271 140 258 158 244 176Z', C.red, 4),
    P('M236 174C250 154 264 148 278 152C275 174 260 188 242 192Z', C.blue, 4),
    P('M124 110C120 94 130 90 135 96C138 84 148 86 149 94C158 86 166 96 160 110Z', C.red, 4),
    P('M121 121L100 130L121 137Z', C.gold, 4),
    P('M122 137C110 148 114 160 122 160C132 158 132 146 130 138Z', C.red, 4),
    L('M165 234L160 266M160 266L144 272M160 266L172 273M194 234L196 266M196 266L182 273M196 266L210 271', 5, C.gold),
    L('M165 234L160 266M160 266L144 272M160 266L172 273M194 234L196 266M196 266L182 273M196 266L210 271', 2.4),
    P('M120 150C112 128 122 106 142 104C160 102 168 116 168 132C172 152 190 158 214 152C238 147 247 170 240 196C231 226 202 242 172 236C142 230 124 206 128 178C129 166 124 160 120 150Z', C.yellow, 4.5),
    P('M158 174C178 160 212 164 222 186C208 208 178 216 160 202C152 194 152 182 158 174Z', C.orange, 4),
    L('M170 180C184 174 200 177 209 187M168 192C180 188 194 191 202 197', 3),
    L('M134 164C142 160 150 162 154 168M136 178C143 175 148 177 151 182', 3),
    `<circle cx="138" cy="124" r="5" fill="${C.ink}"/>`,
  ].join('');
}

function sinh() {
  const bamboo = (x) =>
    P(`M${x - 8} 372L${x - 7} 34L${x + 7} 34L${x + 8} 372Z`, '#c9a24a', 4.5) +
    [96, 168, 242, 312].map((y) => L(`M${x - 9} ${y}Q${x} ${y + 5} ${x + 9} ${y}`, 4)).join('');
  return [
    bamboo(62), bamboo(306),
    P('M36 48L334 44L334 60L36 64Z', '#b98f3c', 4.5),
    L('M112 62L112 78M256 60L256 78', 5, C.deep),
    // tờ tranh
    P('M84 78C140 74 220 82 288 76L286 300C250 294 220 308 186 302C150 296 118 308 86 300Z', C.cream, 5),
    L('M97 92L275 90L273 288L99 288Z', 4.5),
    P('M99 276C130 268 160 282 190 274C222 268 250 280 273 272L273 288L99 288Z', C.green, 3),
    rooster(),
    // bản khắc gỗ dựa phía trước
    G('rotate(-9 318 320)', [
      P('M262 262L372 262L372 368L262 368Z', '#4a3022', 5.5),
      P('M273 273L361 273L361 357L273 357Z', '#33201a', 3),
      L('M286 318C298 294 332 292 346 314C332 336 300 338 286 318ZM346 314L357 302M346 314L357 328M300 305C306 312 306 322 300 330M314 300C320 310 320 324 314 334M328 301C333 310 333 322 328 332', 4, '#d9b98a'),
      `<circle cx="294" cy="315" r="3" fill="#d9b98a"/>`,
    ].join('')),
    // chén màu
    P('M96 350C98 372 146 372 148 350Z', C.cream, 4.5), O(122, 350, 26, 8, C.red, 4),
    P('M22 354C24 374 70 374 72 354Z', C.cream, 4.5), O(47, 354, 25, 7.5, C.yellow, 4),
  ].join('');
}

function flower(cx, cy, r, a, b, k = 8, rot = 0) {
  let s = '';
  for (let i = 0; i < k; i++) {
    const t = rot + (i / k) * Math.PI * 2;
    s += O(cx + Math.cos(t) * r * 0.62, cy + Math.sin(t) * r * 0.62, r * 0.38, r * 0.38, a, 3.4);
  }
  s += O(cx, cy, r * 0.56, r * 0.56, b, 3.4) + O(cx, cy, r * 0.22, r * 0.22, C.yellow, 3);
  for (let i = 0; i < k; i++) {
    const t = rot + ((i + 0.5) / k) * Math.PI * 2;
    s += L(`M${n(cx + Math.cos(t) * r * 0.3)} ${n(cy + Math.sin(t) * r * 0.3)}L${n(cx + Math.cos(t) * r * 0.48)} ${n(cy + Math.sin(t) * r * 0.48)}`, 2.4);
  }
  return s;
}
function lotus(cx, cy, s = 1) {
  return G(`translate(${cx} ${cy}) scale(${s})`, [
    P('M-58 -6C-60 -34 -44 -46 -34 -52C-22 -36 -16 -18 -10 6Z', C.pink, 4),
    P('M58 -6C60 -34 44 -46 34 -52C22 -36 16 -18 10 6Z', C.pink, 4),
    P('M-36 4C-42 -34 -26 -58 -16 -68C-4 -48 0 -24 2 8Z', '#f0a9b8', 4),
    P('M36 4C42 -34 26 -58 16 -68C4 -48 0 -24 -2 8Z', '#f0a9b8', 4),
    P('M0 -80C22 -50 22 -14 0 10C-22 -14 -22 -50 0 -80Z', '#f7c9cf', 4),
    P('M-48 0C-30 26 30 26 48 0C26 8 -26 8 -48 0Z', C.pink, 4),
    L('M0 -62L0 -8M-9 -44L-6 -10M9 -44L6 -10', 2.4, C.red),
  ].join(''));
}
function thanhtien() {
  const leaf = (x, y, r, s = 1) => G(`translate(${x} ${y}) rotate(${r}) scale(${s})`, P('M0 0C14 -26 44 -28 66 -8C46 12 18 16 0 0Z', C.green, 4) + L('M4 -1C24 -8 42 -10 58 -8', 2.6));
  return [
    L('M200 290C196 220 200 160 200 96M196 280C170 220 130 190 98 160M204 280C236 220 268 196 304 160M194 284C150 250 104 240 72 238M206 284C250 250 298 244 330 238', 8, C.leaf),
    leaf(150, 226, 200, 0.9), leaf(248, 222, -20, 0.9), leaf(206, 160, -40, 0.7), leaf(192, 176, 215, 0.7),
    leaf(110, 262, 170, 0.8), leaf(292, 264, 8, 0.8),
    flower(92, 158, 42, C.violet, C.cream, 9, 0.2), flower(308, 156, 42, C.blue, C.cream, 9, 0.4),
    flower(62, 238, 36, C.orange, C.red, 8), flower(338, 238, 36, C.yellow, C.orange, 8, 0.3),
    flower(146, 104, 36, C.yellow, C.orange, 8, 0.2), flower(258, 102, 36, C.red, C.yellow, 8, 0.1),
    flower(142, 212, 46, C.red, C.yellow, 9), flower(262, 212, 46, C.pink, C.red, 9, 0.3),
    lotus(200, 84, 0.86),
    flower(202, 182, 44, C.cream, C.pink, 10, 0.1), flower(200, 252, 42, C.orange, C.yellow, 9, 0.2),
    // bình sứ men lam
    P('M154 282C150 296 158 302 150 312C130 334 142 366 166 374L236 374C260 366 272 334 252 312C244 302 252 296 248 282C220 290 180 290 154 282Z', C.cream, 5),
    L('M152 310C182 318 220 318 250 310M146 356C180 364 224 364 256 356', 4, C.blue),
    L('M166 338C176 324 190 326 192 338C184 346 172 346 166 338ZM210 338C218 324 234 326 238 338C228 346 218 346 210 338ZM200 322L200 352', 4, C.blue),
  ].join('');
}

function bundle(cx, base, w, h, color, dark) {
  // bó hương xòe: thân thắt ở dưới, tán xòe tròn phía trên
  const top = base - h;
  const tie = base - h * 0.3;
  let s = '';
  s += P(`M${cx - w * 0.17} ${base}L${cx - w * 0.09} ${tie}L${cx + w * 0.09} ${tie}L${cx + w * 0.17} ${base}Q${cx} ${base + 9} ${cx - w * 0.17} ${base}Z`, '#b98a4e', 4);
  s += P(`M${n(cx - w * 0.09)} ${n(tie)}C${n(cx - w * 0.16)} ${n(tie - h * 0.24)} ${n(cx - w * 0.36)} ${n(top + h * 0.26)} ${n(cx - w * 0.5)} ${n(top + h * 0.14)}C${n(cx - w * 0.34)} ${n(top - h * 0.06)} ${n(cx + w * 0.34)} ${n(top - h * 0.06)} ${n(cx + w * 0.5)} ${n(top + h * 0.14)}C${n(cx + w * 0.36)} ${n(top + h * 0.26)} ${n(cx + w * 0.16)} ${n(tie - h * 0.24)} ${n(cx + w * 0.09)} ${n(tie)}Z`, color, 5);
  for (let i = -4; i <= 4; i++) {
    const t = i / 5;
    s += L(`M${n(cx + t * w * 0.12)} ${n(tie - 6)}Q${n(cx + t * w * 0.24)} ${n(top + h * 0.4)} ${n(cx + t * w * 0.46)} ${n(top + h * 0.12 - (1 - t * t) * h * 0.07)}`, 2.6, dark);
  }
  s += [...Array(9)].map((_, i) => {
    const t = (i - 4) / 4.6;
    return `<circle cx="${n(cx + t * w * 0.46)}" cy="${n(top + h * 0.09 - (1 - t * t) * h * 0.055)}" r="${n(w * 0.022)}" fill="${C.cream}"/>`;
  }).join('');
  s += P(`M${n(cx - w * 0.12)} ${n(tie - 7)}L${n(cx + w * 0.12)} ${n(tie - 7)}L${n(cx + w * 0.12)} ${n(tie + 8)}L${n(cx - w * 0.12)} ${n(tie + 8)}Z`, C.red, 4);
  return s;
}
function thuyxuan() {
  return [
    bundle(104, 306, 148, 218, C.yellow, '#8a5a10'), bundle(296, 306, 148, 218, C.blue, '#173452'),
    bundle(200, 292, 168, 252, C.red, '#5e140c'),
    bundle(70, 368, 118, 176, C.green, '#23431f'), bundle(330, 368, 118, 176, C.violet, '#3b1f4d'),
    bundle(200, 372, 150, 196, '#d64e86', '#6d1239'),
  ].join('');
}

function hat(cx, cy, r, h, tilt = 0, body = '#f0dca6', motif = false) {
  const rings = [0.2, 0.36, 0.52, 0.68, 0.84]
    .map((t) => L(`M${n(cx - r * t)} ${n(cy - h + h * t)}Q${cx} ${n(cy - h + h * t + r * 0.27 * t * 1.3)} ${n(cx + r * t)} ${n(cy - h + h * t)}`, 2.6, '#8a6a2c')).join('');
  const ribs = [-0.62, -0.3, 0, 0.3, 0.62].map((t) => L(`M${cx} ${cy - h + 6}L${n(cx + r * t)} ${n(cy + r * 0.17 * (1 - t * t * 0.7))}`, 1.8, '#b2924a')).join('');
  const art = motif
    ? L(`M${cx - 62} ${cy - 8}Q${cx - 46} ${cy - 34} ${cx - 30} ${cy - 6}Q${cx - 14} ${cy - 34} ${cx + 2} ${cy - 5}Q${cx + 18} ${cy - 34} ${cx + 34} ${cy - 6}Q${cx + 49} ${cy - 34} ${cx + 64} ${cy - 9}M${cx - 68} ${cy - 5}Q${cx} ${cy + 8} ${cx + 70} ${cy - 5}`, 4, C.violet)
    : '';
  return G(`rotate(${tilt} ${cx} ${cy})`, [
    P(`M${cx} ${cy - h}L${cx + r} ${cy}Q${cx} ${n(cy + r * 0.38)} ${cx - r} ${cy}Z`, body, 5.5),
    ribs, rings, art,
    P(`M${cx - 11} ${cy - h + 13}L${cx} ${cy - h - 5}L${cx + 11} ${cy - h + 13}Q${cx} ${cy - h + 19} ${cx - 11} ${cy - h + 13}Z`, C.gold, 4),
  ].join(''));
}
function nonla() {
  return [
    P('M194 26L206 26L208 372L192 372Z', '#a9713f', 4.5),
    P('M66 92L334 92L334 104L66 104Z', '#b98f3c', 4.5),
    L('M92 104L92 128M308 104L308 128', 4, C.deep),
    hat(92, 196, 78, 74, 0, '#f2e2b6'), hat(308, 196, 78, 74, 0, '#ead29a'),
    L('M60 206C64 246 78 262 74 296M124 206C120 240 112 254 118 284', 6, C.violet),
    L('M276 206C280 246 292 258 288 290M340 206C336 240 326 254 332 288', 6, C.red),
    hat(200, 104, 66, 70, 0, '#f6e9c4'),
    L('M92 330C96 356 120 356 124 372M308 330C304 354 282 358 276 372', 7, C.violet),
    hat(200, 324, 142, 142, 0, '#f3e0aa', true),
  ].join('');
}

function jar(cx, base, w, h, body, band) {
  const t = base - h;
  return [
    P(`M${cx - w * 0.3} ${t + 10}C${n(cx - w * 0.28)} ${n(t + h * 0.12)} ${n(cx - w * 0.56)} ${n(t + h * 0.2)} ${n(cx - w * 0.52)} ${n(t + h * 0.46)}C${n(cx - w * 0.48)} ${n(t + h * 0.76)} ${n(cx - w * 0.3)} ${base} ${n(cx - w * 0.27)} ${base}L${n(cx + w * 0.27)} ${base}C${n(cx + w * 0.3)} ${base} ${n(cx + w * 0.48)} ${n(t + h * 0.76)} ${n(cx + w * 0.52)} ${n(t + h * 0.46)}C${n(cx + w * 0.56)} ${n(t + h * 0.2)} ${n(cx + w * 0.28)} ${n(t + h * 0.12)} ${cx + w * 0.3} ${t + 10}Z`, body, 5.5),
    F(`M${n(cx + w * 0.2)} ${n(t + h * 0.14)}C${n(cx + w * 0.46)} ${n(t + h * 0.26)} ${n(cx + w * 0.48)} ${n(t + h * 0.6)} ${n(cx + w * 0.22)} ${n(base - 4)}C${n(cx + w * 0.42)} ${n(t + h * 0.76)} ${n(cx + w * 0.52)} ${n(t + h * 0.5)} ${n(cx + w * 0.48)} ${n(t + h * 0.36)}Z`, C.ink, 'opacity=".28"'),
    L(`M${n(cx - w * 0.34)} ${n(t + h * 0.3)}C${n(cx - w * 0.42)} ${n(t + h * 0.42)} ${n(cx - w * 0.38)} ${n(t + h * 0.56)} ${n(cx - w * 0.34)} ${n(t + h * 0.64)}`, 7, C.cream, 'opacity=".65"'),
    L(`M${n(cx - w * 0.47)} ${n(t + h * 0.28)}Q${cx} ${n(t + h * 0.38)} ${n(cx + w * 0.47)} ${n(t + h * 0.28)}M${n(cx - w * 0.5)} ${n(t + h * 0.35)}Q${cx} ${n(t + h * 0.45)} ${n(cx + w * 0.5)} ${n(t + h * 0.35)}`, 3.6, band),
    O(cx, t + 10, w * 0.33, h * 0.06, body, 5), O(cx, t + 10, w * 0.23, h * 0.034, C.ink, 0),
  ].join('');
}
function phuoctich() {
  return [
    // lò nung
    P('M46 330C40 210 110 150 200 150C292 150 360 210 354 330Z', '#c8794a', 5.5),
    L('M64 276L338 276M84 226L318 226M124 184L278 184M140 184L134 226M200 150L200 184M262 184L268 226M108 226L100 276M176 226L172 276M236 226L240 276M298 226L306 276', 3.2, '#6b3318'),
    P('M184 152L186 92L226 92L228 152Z', '#a65c33', 5), P('M176 80L236 80L236 96L176 96Z', '#c8794a', 4.5),
    L('M206 70C190 52 224 44 208 24', 7, C.cream), L('M206 70C190 52 224 44 208 24', 3),
    P('M150 330C148 268 252 268 250 330Z', C.ink, 4),
    P('M172 330C160 300 186 300 184 280C206 292 202 304 214 300C216 290 222 292 222 288C240 306 236 322 228 330Z', C.orange, 3), F('M188 330C182 312 198 312 200 300C212 312 216 322 210 330Z', C.yellow),
    jar(108, 374, 146, 178, '#6e6a3c', '#e8c777'), jar(294, 374, 126, 148, '#7a4326', '#e8c777'),
    // om nhỏ có nắp
    P('M168 344C160 372 176 376 202 376C228 376 244 372 236 344Z', C.clay, 5), P('M164 344C174 326 230 326 240 344Z', '#bd6c3e', 4.5), O(202, 326, 8, 6, '#bd6c3e', 4),
  ].join('');
}

function aluoi() {
  const y0 = 84;
  const bands = [];
  const row = (y, h, bg, inner = '') => bands.push(`<rect x="92" y="${y}" width="216" height="${h}" fill="${bg}"/>` + inner);
  const zig = (y, h, c, sw = 5, k = 9) => {
    let d = `M92 ${y + h}`;
    for (let i = 1; i <= k * 2; i++) d += `L${n(92 + (216 / (k * 2)) * i)} ${i % 2 ? y : y + h}`;
    return L(d, sw, c);
  };
  const dia = (y, r, c, k = 6) => [...Array(k)].map((_, i) => { const x = 92 + (216 / k) * (i + 0.5); return F(`M${x} ${y - r}L${x + r} ${y}L${x} ${y + r}L${x - r} ${y}Z`, c); }).join('');
  const beads = (y, c, k = 22) => [...Array(k)].map((_, i) => `<circle cx="${n(92 + (216 / k) * (i + 0.5))}" cy="${y}" r="2.6" fill="${c}"/>`).join('');
  row(y0, 234, '#2b1a1c');
  row(y0 + 8, 18, C.red, beads(y0 + 17, C.cream));
  bands.push(zig(y0 + 34, 16, C.yellow, 5));
  row(y0 + 60, 34, C.deep, dia(y0 + 77, 14, C.yellow) + dia(y0 + 77, 6, C.ink));
  bands.push(beads(y0 + 104, C.cream), zig(y0 + 114, 14, C.cream, 4, 12));
  row(y0 + 138, 20, C.blue, dia(y0 + 148, 8, C.cream, 9));
  bands.push(beads(y0 + 168, C.yellow));
  row(y0 + 178, 30, C.red, zig(y0 + 184, 18, C.yellow, 5, 8));
  bands.push(beads(y0 + 219, C.cream));
  const fringe = [...Array(18)].map((_, i) => L(`M${98 + i * 12} 318L${98 + i * 12 + (i % 2 ? 2 : -2)} 344`, 4.5, i % 3 ? C.red : C.yellow)).join('');
  const spool = (x, y, c) => P(`M${x - 22} ${y - 34}L${x + 22} ${y - 34}L${x + 18} ${y}L${x - 18} ${y}Z`, c, 4.5) + L(`M${x - 20} ${y - 25}L${x + 20} ${y - 22}M${x - 20} ${y - 16}L${x + 19} ${y - 12}`, 2.8) + O(x, y - 35, 24, 7, C.wood, 4) + O(x, y, 21, 6, C.wood, 4);
  return [
    // khung gỗ, mái nhà gươl thu nhỏ
    P('M58 372L66 58L82 58L78 372Z', C.wood, 4.5), P('M342 372L334 58L318 58L322 372Z', C.wood, 4.5),
    P('M28 66C80 54 120 34 146 10L254 10C280 34 320 54 372 66C300 78 100 78 28 66Z', '#8a5a34', 5.5),
    L('M70 62C110 50 140 34 160 14M118 66C146 52 166 34 178 13M200 13L200 68M282 66C254 52 234 34 222 13M330 62C290 50 260 34 240 14', 3, '#4d2f18'),
    P('M136 4L122 -2M264 4L278 -2', 'none', 6),
    P('M56 76L344 76L344 90L56 90Z', '#b98f3c', 4.5),
    fringe, ...bands, L('M92 84L308 84L308 318L92 318Z', 5.5),
    spool(48, 372, C.blue), spool(352, 372, C.yellow),
  ].join('');
}

/** Ngọ Môn – 560×360 */
function ngomon() {
  const roof = (x, y, w, h, c) =>
    P(`M${x - w / 2} ${y}C${x - w / 2 + 14} ${y - 6} ${x - w * 0.36} ${y - h * 0.5} ${x - w * 0.32} ${y - h}L${x + w * 0.32} ${y - h}C${x + w * 0.36} ${y - h * 0.5} ${x + w / 2 - 14} ${y - 6} ${x + w / 2} ${y}C${x + w * 0.3} ${y + 5} ${x - w * 0.3} ${y + 5} ${x - w / 2} ${y}Z`, c, 5) +
    [-0.22, -0.11, 0, 0.11, 0.22].map((t) => L(`M${n(x + w * t)} ${y - h + 3}L${n(x + w * t * 1.5)} ${y - 2}`, 2.4, '#7a5410')).join('') +
    P(`M${x - w * 0.34} ${y - h + 2}L${x + w * 0.34} ${y - h + 2}L${x + w * 0.34} ${y - h - 7}L${x - w * 0.34} ${y - h - 7}Z`, C.green, 4);
  const cols = (x, w, y, h, k) => P(`M${x - w / 2} ${y}h${w}v${h}h${-w}Z`, C.deep, 4.5) + [...Array(k)].map((_, i) => P(`M${n(x - w / 2 + (w / k) * (i + 0.18))} ${y + 4}h${n((w / k) * 0.62)}v${h - 4}h${n(-(w / k) * 0.62)}Z`, i % 2 ? C.yellow : '#f0cf83', 2.6)).join('');
  const arch = (x, w, h) => P(`M${x - w / 2} 338L${x - w / 2} ${338 - h * 0.66}Q${x} ${338 - h * 1.28} ${x + w / 2} ${338 - h * 0.66}L${x + w / 2} 338Z`, C.ink, 4);
  return [
    // cờ
    L('M280 66L280 18', 5), P('M282 18C304 10 318 30 340 20L340 46C318 54 304 36 282 44Z', C.red, 4), `<path d="M311 24l2.6 5.6 6 .7-4.4 4.2 1.1 6-5.3-3-5.300 3 1.100-6-4.400-4.200 6-.7z" fill="${C.yellow}"/>`,
    // hai cánh
    P('M24 232L116 224L116 340L24 344Z', '#b98f6a', 5.5), P('M536 232L444 224L444 340L536 344Z', '#b98f6a', 5.5),
    P('M108 218L452 218L452 340L108 340Z', '#cfa67c', 5.5),
    L('M112 250L448 250M112 282L448 282M112 312L448 312M28 262L112 256M28 294L112 290M532 262L448 256M532 294L448 290', 2.6, '#8a5f3a'),
    arch(280, 62, 72), arch(204, 42, 60), arch(356, 42, 60), arch(70, 34, 52), arch(490, 34, 52),
    P('M16 222L120 214L120 226L16 234ZM544 222L440 214L440 226L544 234Z', C.sand, 4.5), P('M100 208L460 208L460 222L100 222Z', C.sand, 5),
    // lầu Ngũ Phụng
    cols(70, 74, 186, 34, 4), roof(70, 188, 108, 32, C.green), cols(490, 74, 186, 34, 4), roof(490, 188, 108, 32, C.green),
    cols(178, 104, 164, 46, 5), roof(178, 166, 144, 38, C.green), cols(382, 104, 164, 46, 5), roof(382, 166, 144, 38, C.green),
    cols(280, 128, 150, 60, 6), roof(280, 152, 184, 40, C.yellow), cols(280, 100, 96, 18, 6), roof(280, 100, 142, 34, C.yellow),
  ].join('');
}

/** Tháp Phước Duyên, chùa Thiên Mụ – 220×440 */
function thienmu() {
  let s = P('M34 424L44 392L176 392L186 424Z', C.stone, 5);
  let y = 392;
  for (let i = 0; i < 7; i++) {
    const w = 104 - i * 10.5;
    const h = 45 - i * 2.4;
    s += P(`M${n(110 - w / 2)} ${n(y)}L${n(110 - w / 2 + 3)} ${n(y - h)}L${n(110 + w / 2 - 3)} ${n(y - h)}L${n(110 + w / 2)} ${n(y)}Z`, i % 2 ? '#e3b489' : '#dba578', 4.5);
    s += F(`M${n(110 + w * 0.2)} ${n(y)}L${n(110 + w * 0.2)} ${n(y - h)}L${n(110 + w / 2 - 3)} ${n(y - h)}L${n(110 + w / 2)} ${n(y)}Z`, C.ink, 'opacity=".16"');
    s += P(`M${n(110 - 8 + i * 0.5)} ${n(y - 3)}L${n(110 - 8 + i * 0.5)} ${n(y - h * 0.46)}Q110 ${n(y - h * 0.86)} ${n(110 + 8 - i * 0.5)} ${n(y - h * 0.46)}L${n(110 + 8 - i * 0.5)} ${n(y - 3)}Z`, C.ink, 2);
    s += P(`M${n(110 - w / 2 - 9)} ${n(y - h + 3)}L${n(110 - w / 2 + 5)} ${n(y - h - 8)}L${n(110 + w / 2 - 5)} ${n(y - h - 8)}L${n(110 + w / 2 + 9)} ${n(y - h + 3)}Q110 ${n(y - h + 9)} ${n(110 - w / 2 - 9)} ${n(y - h + 3)}Z`, C.clay, 4);
    y -= h + 6;
  }
  s += P(`M92 ${n(y)}Q110 ${n(y - 26)} 128 ${n(y)}Z`, C.clay, 4.5) + P(`M105 ${n(y - 12)}L110 ${n(y - 46)}L115 ${n(y - 12)}Z`, C.yellow, 4);
  return s;
}

/** Dãy núi – 520×300 */
function nui(v) {
  const far = v ? '#7f9fae' : '#8fae9c';
  const mid = v ? '#6b9170' : '#5c8267';
  return [
    P('M150 286C170 200 196 120 232 70C250 46 268 50 284 80C312 130 350 210 376 286Z', far, 5.5),
    L('M232 74C226 104 240 120 230 148M262 62C262 96 276 112 268 146C264 166 280 178 276 204M296 108C300 134 316 146 314 172', 3.4, C.indigo),
    P('M14 288C36 236 62 176 98 136C116 116 134 120 150 146C182 196 214 246 230 288Z', mid, 5.5),
    P('M292 288C312 232 344 172 384 128C404 108 420 114 436 138C466 184 494 244 508 288Z', v ? '#5c8267' : '#79a07c', 5.5),
    L('M100 140C94 166 110 180 100 208C96 224 108 234 104 254M130 134C132 162 148 174 144 202M168 190C168 212 182 220 180 244', 3.4, '#23402c'),
    L('M390 130C384 158 400 172 390 202C386 220 398 230 394 252M420 128C422 156 438 168 434 196M456 190C456 212 470 222 468 246', 3.4, '#23402c'),
    P('M120 288C146 252 180 222 214 214C244 210 270 232 296 224C330 214 366 252 392 288Z', C.lime, 5.5),
    L('M170 262C182 248 196 240 210 238M250 244C264 252 282 250 296 244M330 254C340 260 350 268 358 276', 3.4, '#4e6a28'),
    // mây vắt ngang
    P('M44 262C40 248 56 240 66 248C70 234 92 234 96 248C110 242 122 252 116 264C100 270 60 270 44 262Z', C.cream, 4),
    P('M330 206C326 192 342 184 352 192C358 178 380 180 382 194C396 188 408 198 402 210C386 216 346 216 330 206Z', C.cream, 4),
  ].join('');
}

const tree = {
  tre: () => [
    ...[[96, 300, 70, 70], [110, 300, 112, 34], [124, 300, 158, 74], [104, 300, 40, 130], [120, 300, 186, 132]].map(([x, y, tx, ty]) => L(`M${x} ${y}Q${(x + tx) / 2 + 2} ${(y + ty) / 2 - 20} ${tx} ${ty}`, 9, C.ink) + L(`M${x} ${y}Q${(x + tx) / 2 + 2} ${(y + ty) / 2 - 20} ${tx} ${ty}`, 4.5, C.lime)),
    ...[[70, 78, 50], [112, 48, 54], [156, 82, 50], [44, 136, 40], [184, 138, 40], [92, 124, 46], [138, 128, 46]].map(([x, y, r], i) => P(`M${x - r} ${y + 8}C${x - r * 0.9} ${y - r * 0.5} ${x - r * 0.3} ${y - r * 0.8} ${x} ${y - r * 0.72}C${x + r * 0.4} ${y - r * 0.8} ${x + r} ${y - r * 0.4} ${x + r} ${y + 8}C${x + r * 0.6} ${y + r * 0.5} ${x + r * 0.3} ${y + r * 0.2} ${x} ${y + r * 0.42}C${x - r * 0.4} ${y + r * 0.2} ${x - r * 0.7} ${y + r * 0.5} ${x - r} ${y + 8}Z`, i % 2 ? C.green : '#749c55', 4.5) + L(`M${x - r * 0.5} ${y + 2}q${r * 0.2} ${-r * 0.24} ${r * 0.42} ${-r * 0.1}M${x + r * 0.1} ${y + 6}q${r * 0.2} ${-r * 0.24} ${r * 0.42} ${-r * 0.1}`, 3)),
  ].join(''),
  thong: () => [
    P('M100 300L106 150L118 150L126 300Z', C.brown, 4.5),
    ...[[112, 224, 86, 42], [108, 172, 76, 40], [114, 120, 62, 38], [112, 74, 44, 34]].map(([x, y, w, h], i) => P(`M${x - w} ${y}C${x - w * 0.7} ${y - h * 0.9} ${x - w * 0.2} ${y - h * 1.3} ${x} ${y - h * 1.3}C${x + w * 0.2} ${y - h * 1.3} ${x + w * 0.7} ${y - h * 0.9} ${x + w} ${y}C${x + w * 0.5} ${y + h * 0.3} ${x - w * 0.5} ${y + h * 0.3} ${x - w} ${y}Z`, i % 2 ? '#4a7a52' : C.leaf, 4.5) + L(`M${x - w * 0.5} ${y - 4}l8 -14M${x - w * 0.15} ${y - 2}l5 -16M${x + w * 0.2} ${y - 2}l-4 -16M${x + w * 0.52} ${y - 4}l-8 -14`, 3, '#b9cf8a')),
  ].join(''),
  cau: () => [
    ...[[70, 300, 60, 96], [138, 300, 150, 62]].map(([x, y, tx, ty]) => {
      const fr = [-170, -140, -100, -72, -40, -10].map((a) => G(`translate(${tx} ${ty}) rotate(${a})`, P('M0 0C16 -18 44 -18 66 4C44 2 20 6 0 0Z', C.green, 4) + L('M6 -2C22 -8 38 -8 52 -2', 2.4))).join('');
      return P(`M${x - 7} ${y}L${tx - 5} ${ty}L${tx + 5} ${ty}L${x + 7} ${y}Z`, '#b9a27a', 4.5) + [0.25, 0.5, 0.75].map((t) => L(`M${n(x + (tx - x) * t - 6)} ${n(y + (ty - y) * t)}l12 0`, 3)).join('') + fr + O(tx - 7, ty + 9, 6, 6, C.orange, 3) + O(tx + 7, ty + 10, 6, 6, C.orange, 3);
    }),
  ].join(''),
};

/** Nhà rường – 280×200 */
function nha() {
  return [
    P('M44 184L44 110L236 110L236 184Z', '#e9d3a2', 5),
    P('M112 184L112 124L168 124L168 184Z', C.deep, 4.5), L('M140 124L140 184', 3),
    P('M62 128h34v32h-34ZM184 128h34v32h-34Z', '#7a4a28', 4), L('M79 128v32M201 128v32', 3),
    P('M14 116C34 108 54 74 66 42L214 42C226 74 246 108 266 116C200 126 80 126 14 116Z', '#a8492f', 5.5),
    L('M62 104C74 84 82 64 88 46M100 110C106 88 110 66 114 46M140 112L140 46M180 110C174 88 170 66 166 46M218 104C206 84 198 64 192 46', 3, '#5e2012'),
    P('M58 44L222 44L230 28L212 34L68 34L50 28Z', C.yellow, 4.5),
    P('M34 184L246 184L252 194L28 194Z', C.stone, 4.5),
  ].join('');
}

/** Đò mui trên sông – 300×170 */
function do_() {
  return [
    L('M238 134L262 10', 6), P('M8 104C60 126 230 126 292 92C280 136 240 152 160 152C84 152 30 142 8 104Z', '#7a4a28', 5.5),
    L('M30 122C90 140 210 140 272 114', 3.2, '#e0b67a'),
    P('M78 112C76 56 98 42 146 42C194 42 212 56 212 110C170 118 120 118 78 112Z', '#4b5a63', 5),
    L('M104 114C102 66 110 52 122 44M146 116L146 43M186 113C188 66 182 52 172 44M82 88C120 96 172 96 210 86', 3, '#c9d3cf'),
    // người chèo đội nón
    P('M242 100C240 78 246 68 256 68C268 68 272 80 270 98Z', C.violet, 4), P('M230 70L256 46L282 70Q256 78 230 70Z', '#f2dfa8', 4),
  ].join('');
}
/** Thuyền buồm ngoài biển – 240×260 */
function thuyen() {
  return [
    L('M116 214L120 22', 6), P('M124 28C176 60 204 122 200 186C174 194 148 194 124 188Z', C.orange, 5), P('M110 48C76 88 58 136 56 184C76 190 94 190 110 186Z', C.yellow, 5),
    L('M126 76C150 82 168 90 180 100M125 118C156 124 180 130 194 138M125 156C156 162 182 164 200 162M108 98C94 100 84 104 78 110M109 140C90 142 74 146 64 150', 3),
    P('M20 206C70 224 170 224 222 200C212 240 186 250 122 250C60 250 32 238 20 206Z', C.deep, 5.5), L('M38 224C90 238 160 238 206 220', 3.2, C.yellow),
  ].join('');
}
/** Mây – 360×150 */
function may(v) {
  return v
    ? P('M22 118C-2 96 24 66 54 78C50 44 100 28 124 56C146 16 214 20 222 62C254 40 300 62 292 94C326 88 350 116 326 130C240 144 90 144 22 118Z', C.cream, 5) + L('M54 80C70 80 80 92 72 102C64 108 54 100 60 94M124 58C146 60 156 78 144 90C132 98 118 86 128 78M222 64C244 70 248 90 236 98C224 102 216 90 226 84M150 118C190 126 250 124 290 116', 4)
    : P('M20 112C6 92 34 74 56 84C62 52 110 46 126 74C150 44 206 52 210 84C240 74 268 98 246 116C180 130 74 130 20 112Z', C.cream, 5) + L('M56 86C72 86 78 98 70 106M126 76C146 78 152 94 140 102C130 106 122 98 130 90M210 86C224 92 224 104 214 108', 4);
}

const ICONS = {
  sinh: [400, 400, sinh], thanhtien: [400, 400, thanhtien], thuyxuan: [400, 400, thuyxuan], nonla: [400, 400, nonla], phuoctich: [400, 400, phuoctich], aluoi: [400, 400, aluoi],
  ngomon: [560, 360, ngomon], thienmu: [220, 440, thienmu], nui1: [520, 300, () => nui(0)], nui2: [520, 300, () => nui(1)],
  tre: [230, 310, tree.tre], thong: [230, 310, tree.thong], cau: [230, 310, tree.cau], nha: [280, 200, nha], do: [300, 170, do_], thuyen: [240, 260, thuyen],
  may1: [360, 150, () => may(1)], may2: [270, 140, () => may(0)],
};

const PAD = 14;
function iconSvg([w, h, draw], seed) {
  const W = w + PAD * 2;
  const H = h + PAD * 2;
  const k = 1.6;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W * k}" height="${H * k}" viewBox="${-PAD} ${-PAD} ${W} ${H}">
<defs>
<filter id="w" filterUnits="userSpaceOnUse" x="${-PAD}" y="${-PAD}" width="${W}" height="${H}">
  <feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="2" seed="${seed}" result="t"/>
  <feDisplacementMap in="SourceGraphic" in2="t" scale="6" xChannelSelector="R" yChannelSelector="G" result="d"/>
  <feTurbulence type="fractalNoise" baseFrequency=".32" numOctaves="2" seed="${seed + 7}" result="g"/>
  <feColorMatrix in="g" type="matrix" values="0 0 0 0 1  0 0 0 0 .96  0 0 0 0 .86  0 0 0 2.2 -1.32" result="gg"/>
  <feComposite in="gg" in2="d" operator="in" result="fleck"/>
  <feMerge result="art"><feMergeNode in="d"/><feMergeNode in="fleck"/></feMerge>
  <feMorphology in="d" operator="dilate" radius="6.500" result="m"/>
  <feGaussianBlur in="m" stdDeviation="1.6" result="mb"/>
  <feComponentTransfer in="mb" result="mc"><feFuncA type="linear" slope="6" intercept="-2.6"/></feComponentTransfer>
  <feFlood flood-color="#fffaf0" result="fl"/><feComposite in="fl" in2="mc" operator="in" result="edge"/>
  <feMorphology in="mc" operator="dilate" radius="1" result="m2"/>
  <feFlood flood-color="#8d7146" flood-opacity=".55" result="fl2"/><feComposite in="fl2" in2="m2" operator="in" result="rim"/>
  <feMerge><feMergeNode in="rim"/><feMergeNode in="edge"/><feMergeNode in="art"/></feMerge>
</filter>
</defs>
<g filter="url(#w)">${draw()}</g></svg>`;
}

/* ------------------------------------------------------------------ */
/* 2. NỀN BẢN ĐỒ (nằm phẳng) – khung 1600×1000                          */
/* ------------------------------------------------------------------ */

export const RIVER = 'M556 1010C574 930 600 892 610 850C622 800 652 782 645 730C640 682 598 664 622 628C650 594 760 606 860 596C950 588 1012 560 1030 500C1045 440 1010 392 985 346C965 306 936 282 946 228C952 196 980 172 1012 126';
const BO = 'M452 648C520 560 500 480 620 430C720 390 830 340 950 258';
const OLAU = 'M196 470C300 420 330 330 410 282C480 244 520 180 566 92';

function ground() {
  const r = rng(42);
  // sóng vảy cá
  let waves = '';
  for (let j = 0; j < 40; j++) for (let i = 0; i < 24; i++) {
    const x = 900 + i * 36 + (j % 2 ? 18 : 0);
    const y = 24 + j * 12;
    waves += [18, 12.5, 7].map((q, m) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${m ? 'none' : '#93c0bb'}" stroke="#437a84" stroke-width="1.5"/>`).join('');
  }
  const field = (x, y, w, h, a, c) => {
    let s = `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 4L${w} 0L${w - 6} ${h}L6 ${h - 4}Z" fill="${c}" stroke="${C.ink}" stroke-width="1.8" stroke-opacity=".55"/>`;
    for (let i = 1; i < h / 7; i++) s += `<path d="M6 ${i * 7 + 1}Q${w / 2} ${i * 7 - 3} ${w - 7} ${i * 7}" fill="none" stroke="${C.leaf}" stroke-width="1.4" stroke-opacity=".6" stroke-dasharray="${n(6 + r() * 6)} 4"/>`;
    return s + '</g>';
  };
  const fields = [];
  const patch = (cx, cy, cols, rows, a) => {
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      if (r() < 0.14) continue;
      const w = 50; const h = 34; const t = (a * Math.PI) / 180;
      const x = (i - cols / 2) * (w + 3); const y = (j - rows / 2) * (h + 3);
      fields.push(field(n(cx + x * Math.cos(t) - y * Math.sin(t)), n(cy + x * Math.sin(t) + y * Math.cos(t)), w, h, a, ['#c9cf86', '#dfd28a', '#b4c579', '#e6cf82'][Math.floor(r() * 4)]));
    }
  };
  patch(1290, 540, 5, 4, 14); patch(1130, 770, 5, 4, -8); patch(770, 300, 4, 3, -16); patch(690, 176, 3, 2, 6); patch(850, 850, 3, 3, 4);
  const tuft = [...Array(120)].map(() => {
    const x = n(120 + r() * 1360); const y = n(150 + r() * 780);
    return `<path d="M${x} ${y}q-2 -7 -5 -9M${x} ${y}q0 -8 1 -11M${x} ${y}q3 -6 6 -8" stroke="${C.leaf}" stroke-opacity=".5" stroke-width="1.600" fill="none"/>`;
  }).join('');
  const hills = [...Array(26)].map(() => {
    const x = n(90 + r() * 400); const y = n(560 + r() * 380); const w = 22 + r() * 26;
    return `<path d="M${x} ${y}q${n(w / 2)} ${n(-w * 0.9)} ${n(w)} 0M${n(x + w * 0.3)} ${n(y - 1)}q${n(w * 0.2)} ${n(-w * 0.36)} ${n(w * 0.4)} 0" stroke="#6f7a4a" stroke-width="2" fill="none" stroke-opacity=".7"/>`;
  }).join('');
  const river = (d, w) =>
    `<path d="${d}" stroke="${C.ink}" stroke-width="${w + 5}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${C.water}" stroke-width="${w}" fill="none" stroke-linecap="round"/>` +
    `<path d="${d}" stroke="#5d9196" stroke-width="1.800" fill="none" stroke-dasharray="26 18 8 22" transform="translate(${-w * 0.16} 2)"/><path d="${d}" stroke="#fdf6e3" stroke-width="2" fill="none" stroke-dasharray="14 40" transform="translate(${w * 0.17} -2)"/>`;
  const key = (x, y, sx, sy) => `<g transform="translate(${x} ${y}) scale(${sx} ${sy})" fill="none" stroke="${C.deep}" stroke-width="5"><path d="M0 70V0H70M14 62V14H62M28 54V28H54V44H42"/></g>`;
  const COAST = 'M470 40C560 96 640 120 760 128C900 138 1060 132 1180 196C1300 262 1370 330 1440 420C1496 492 1550 540 1640 566';
  const BAR_IN = 'M560 20C650 58 760 72 880 78C1040 84 1180 110 1290 184C1390 252 1450 330 1512 400C1556 446 1600 470 1640 486';
  const BAR_OUT = 'M640 8C740 34 840 38 930 42C1090 48 1230 78 1336 150C1430 216 1490 292 1550 354C1584 388 1610 404 1640 414';
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="2600" height="1625" viewBox="0 0 1600 1000">
<defs>
<clipPath id="sea"><path d="${BAR_OUT}L1700 -60L600 -60Z"/></clipPath>
<clipPath id="sheet"><rect x="46" y="46" width="1508" height="908"/></clipPath>
<filter id="edge" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="4" seed="3"/><feDisplacementMap in="SourceGraphic" scale="16" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="wob" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".014" numOctaves="2" seed="8"/><feDisplacementMap in="SourceGraphic" scale="8" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="fib" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".012 .3" numOctaves="3" seed="5"/><feColorMatrix type="matrix" values="0 0 0 0 .48  0 0 0 0 .33  0 0 0 0 .16  0 0 0 1.500 -.72"/></filter>
<filter id="blot" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".006" numOctaves="3" seed="21"/><feColorMatrix type="matrix" values="0 0 0 0 .62  0 0 0 0 .42  0 0 0 0 .18  0 0 0 1.700 -.78"/></filter>
<filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="34"/></filter>
<linearGradient id="fold" x1="0" x2="1"><stop offset="0" stop-color="#6b4a22" stop-opacity="0"/><stop offset=".47" stop-color="#6b4a22" stop-opacity=".2"/><stop offset=".5" stop-color="#6b4a22" stop-opacity=".34"/><stop offset=".53" stop-color="#fffdf3" stop-opacity=".6"/><stop offset="1" stop-color="#fffdf3" stop-opacity="0"/></linearGradient>
<linearGradient id="foldh" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#6b4a22" stop-opacity="0"/><stop offset=".5" stop-color="#6b4a22" stop-opacity=".28"/><stop offset=".53" stop-color="#fffdf3" stop-opacity=".55"/><stop offset="1" stop-color="#fffdf3" stop-opacity="0"/></linearGradient>
<clipPath id="pg"><rect x="16" y="16" width="1568" height="968"/></clipPath>
</defs>
<rect x="14" y="14" width="1572" height="972" fill="${C.paper}" filter="url(#edge)"/>
<g clip-path="url(#pg)">
 <g clip-path="url(#sheet)">
  <g filter="url(#soft)" opacity=".55"><path d="M40 1000V430C200 470 380 560 500 700C560 780 560 900 540 1000Z" fill="#a9b577"/><path d="M700 1000C760 860 900 760 1100 700C1300 650 1560 640 1600 600V1000Z" fill="#d5d79a"/><path d="M500 260C800 240 1080 260 1300 420C1200 560 900 560 760 480Z" fill="#dcd99c"/></g>
  <g filter="url(#wob)">
   ${tuft}${hills}${fields.join('')}
   ${river(OLAU, 15)}${river(BO, 13)}${river(RIVER, 32)}
   <path d="${COAST}L1700 -60L440 -60Z" fill="${C.water}" stroke="${C.ink}" stroke-width="4"/>
   <path d="M958 196C968 172 986 154 1003 134L1016 112" stroke="${C.water}" stroke-width="32" fill="none"/><path d="M552 126L572 78" stroke="${C.water}" stroke-width="15"/>
   <path d="M640 110C760 112 900 112 1010 118M1130 146C1210 176 1280 232 1340 290M1400 344C1440 396 1480 440 1530 474M820 98C880 102 930 102 980 104M1240 180C1290 214 1330 250 1366 288" fill="none" stroke="#5d9196" stroke-width="2" stroke-dasharray="30 16 10 20"/>
   <path d="${BAR_IN}L1660 414${''}L1640 414C1610 404 1584 388 1550 354C1490 292 1430 216 1336 150C1230 78 1090 48 930 42C840 38 740 34 640 8Z" fill="${C.sand}" stroke="${C.ink}" stroke-width="3.600"/>
   <path d="${BAR_OUT}L1700 -60L600 -60Z" fill="#93c0bb"/><g clip-path="url(#sea)">${waves}</g><path d="${BAR_OUT}" fill="none" stroke="${C.ink}" stroke-width="3.600"/>
   <path d="M1086 40L1136 122" stroke="${C.water}" stroke-width="28"/><path d="M1078 56L1107 104M1106 62L1139 116" stroke="${C.ink}" stroke-width="3.400"/>
   <!-- Kinh thành: thành và hào -->
   <g transform="translate(800 478) rotate(-4)"><path d="M-104 -76H104V76H-104Z" fill="${C.water}" stroke="${C.ink}" stroke-width="3.600"/><path d="M-92 -64H-60L-50 -72L-40 -64H40L50 -72L60 -64H92V-34L100 -24L92 -14V14L100 24L92 34V64H60L50 72L40 64H-40L-50 72L-60 64H-92V34L-100 24L-92 14V-14L-100 -24L-92 -34Z" fill="#ead7a4" stroke="${C.ink}" stroke-width="3.600"/><path d="M-70 -44H70V48H-70Z" fill="#dcc588" stroke="${C.ink}" stroke-width="2"/><path d="M0 -64V64M-92 0H92" stroke="${C.ink}" stroke-width="1.400" stroke-dasharray="6 5"/></g>
   <!-- cầu Trường Tiền -->
   <g transform="translate(905 592) rotate(86)"><path d="M-34 -5H34V5H-34Z" fill="${C.cream}" stroke="${C.ink}" stroke-width="2.600"/><path d="M-34 -5q8.500 -13 17 0q8.500 -13 17 0q8.500 -13 17 0q8.500 -13 17 0" fill="none" stroke="${C.ink}" stroke-width="2.600"/></g>
  </g>
 </g>
 <!-- khung viền -->
 <g filter="url(#wob)"><rect x="46" y="46" width="1508" height="908" fill="none" stroke="${C.ink}" stroke-width="6"/><rect x="34" y="34" width="1532" height="932" fill="none" stroke="${C.deep}" stroke-width="3"/>
 <g><path d="M58 868V942H132M1542 868V942H1468M58 132V58H132" fill="none"/></g>
 ${key(62, 938, 1, -1)}${key(1538, 938, -1, -1)}${key(62, 62, 1, 1)}
 </g>
 <!-- la bàn hoa sen -->
 <g transform="translate(1420 850)"><circle r="50" fill="${C.paper}" stroke="${C.ink}" stroke-width="3.600"/><circle r="42" fill="none" stroke="${C.deep}" stroke-width="2"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path d="M0 0C9 -12 9 -25 0 -${a % 90 ? 30 : 38}C-9 -25 -9 -12 0 0Z" transform="rotate(${a})" fill="${a === 0 ? C.red : a % 90 ? C.pink : C.yellow}" stroke="${C.ink}" stroke-width="2.200"/>`).join('')}<circle r="7" fill="${C.cream}" stroke="${C.ink}" stroke-width="2.400"/><path d="M-9 -54L0 -74L9 -54Z" fill="${C.red}" stroke="${C.ink}" stroke-width="3"/></g>
 <rect width="1600" height="1000" filter="url(#fib)" opacity=".5"/><rect width="1600" height="1000" filter="url(#blot)" opacity=".5"/>
 ${[400, 800, 1200].map((x) => `<rect x="${x - 34}" y="16" width="68" height="968" fill="url(#fold)" opacity=".62"/>`).join('')}<rect x="16" y="470" width="1568" height="60" fill="url(#foldh)" opacity=".55"/>
</g></svg>`;
}

/* ------------------------------------------------------------------ */

const only = process.argv.slice(2);
const want = (k) => !only.length || only.includes(k);
const jobs = Object.entries(ICONS)
  .filter(([k]) => want(k))
  .map(([k, v], i) => sharp(Buffer.from(iconSvg(v, 11 + i * 3)), { limitInputPixels: false }).webp({ quality: 88, alphaQuality: 92 }).toFile(path.join(OUT, `${k}.webp`)).then((o) => console.log(k, o.width, o.height, Math.round(o.size / 1024) + ' KB')));
if (want('nen')) jobs.push(sharp(Buffer.from(ground()), { limitInputPixels: false }).webp({ quality: 80, alphaQuality: 90 }).toFile(path.join(OUT, 'nen.webp')).then((o) => console.log('nen', o.width, o.height, Math.round(o.size / 1024) + ' KB')));
await Promise.all(jobs);
