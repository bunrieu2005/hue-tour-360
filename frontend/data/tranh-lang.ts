/**
 * Nét riêng của từng làng trong bộ tranh cắt giấy: dùng cho tranh treo "Làm thử" và bìa cuốn sổ.
 * mau = màu bìa sổ (đủ đậm để chữ kem đọc rõ); tho = người thợ (có thêm ảnh <tho>-noi.webp đang vẫy tay).
 */
export type Van = 'vay' | 'hoa' | 'khoi' | 'tia' | 'duong';

export interface TranhLang {
  art: string;
  van: Van;
  mau: string;
  viec: { vi: string; en: string };
  tho?: string;
  /** ảnh thật của team (3:2, đã đóng dấu HueCraft). Làng chưa có ảnh thì tranh và bìa dùng hình vẽ */
  anh?: { vr: string; lam: string; loTrinh: string; datLich: string; bia: string };
}

const SINH = '/tranhlangsinh-img/bao-lang-sinh-';
const HOA = '/hoagiaythanhtien-img/bao-hoa-giay-';
const HUONG = '/huongthuyxuan-img/bao-huong-thuy-xuan-';

export const TRANH_LANG: Record<string, TranhLang> = {
  'sinh-painting': { art: '/ban-do/sinh.webp', van: 'vay', mau: '#96301f', viec: { vi: 'In tranh', en: 'Print' }, tho: '/game/lam-tranh/bactho', anh: { vr: `${SINH}11.webp`, lam: `${SINH}9.webp`, loTrinh: `${SINH}1.webp`, datLich: `${SINH}4.webp`, bia: `${SINH}10.webp` } },
  'thanh-tien-paper-flower': { art: '/ban-do/thanhtien.webp', van: 'hoa', mau: '#2c5a72', viec: { vi: 'Kết hoa', en: 'Flowers' }, tho: '/game/lam-hoa/chuhoa', anh: { vr: `${HOA}3.webp`, lam: `${HOA}9.webp`, loTrinh: `${HOA}2.webp`, datLich: `${HOA}5.webp`, bia: `${HOA}4.webp` } },
  'thuy-xuan-incense': { art: '/ban-do/thuyxuan.webp', van: 'khoi', mau: '#28605b', viec: { vi: 'Lăn hương', en: 'Incense' }, tho: '/game/lam-huong/mehuong', anh: { vr: `${HUONG}2.webp`, lam: `${HUONG}6.webp`, loTrinh: `${HUONG}1.webp`, datLich: `${HUONG}7.webp`, bia: `${HUONG}8.webp` } },
  'non-la-conical-hat': { art: '/ban-do/nonla.webp', van: 'tia', mau: '#4b6634', viec: { vi: 'Chằm nón', en: 'Hats' } },
  'phuoc-tich-pottery': { art: '/ban-do/phuoctich.webp', van: 'khoi', mau: '#84451f', viec: { vi: 'Nặn gốm', en: 'Pottery' } },
  'a-luoi-weaving': { art: '/ban-do/aluoi.webp', van: 'duong', mau: '#35436d', viec: { vi: 'Dệt zèng', en: 'Weaving' } },
};
