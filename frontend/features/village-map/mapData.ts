/**
 * DỮ LIỆU BẢN ĐỒ LÀNG NGHỀ 2.5D (trang Khám phá, /home)
 *
 * x, y   : chỗ đặt trên tờ bản đồ vẽ tay (khung 1600×1000, không theo tỉ lệ thật)
 * geo    : tọa độ thật, dùng cho nút "Chỉ đường" và để tính làng kế bên
 * Hình vẽ: public/ban-do/*.webp, vẽ lại bằng  node scripts/ve-ban-do.mjs
 */

export type Lang = 'vi' | 'en';
type Text = Record<Lang, string>;

export const MAP_W = 1600;
export const MAP_H = 1000;
export const MAP_PATH = '/home';

export interface MapVillage {
  id: string;
  x: number;
  y: number;
  art: string;
  geo: [lat: number, lng: number];
  /** nơi Google Maps không có điểm chính xác thì tìm theo tên */
  mapQuery?: string;
  name: Text;
  craft: Text;
  distance: Text;
  intro: Text;
  artisan: Text;
  photo: string;
  photoPosition?: string;
  /** phóng ảnh để giấu viền giấy xé của poster (chưa có ảnh chụp riêng) */
  photoZoom?: number;
}

/** thứ tự này cũng là thứ tự vuốt thẻ trên điện thoại */
export const MAP_VILLAGES: MapVillage[] = [
  {
    id: 'sinh-painting',
    x: 1078,
    y: 292,
    art: 'sinh',
    geo: [16.5225155, 107.5762058],
    name: { vi: 'Làng Sình', en: 'Sinh Village' },
    craft: { vi: 'Tranh khắc gỗ', en: 'Woodblock prints' },
    distance: { vi: 'Cách trung tâm Huế 9–10 km', en: '9–10 km from central Hue' },
    intro: {
      vi: 'In nét đen từ bản khắc gỗ, rồi tô màu bằng tay lên từng tờ tranh.',
      en: 'Black lines pressed from carved wood, then every sheet coloured by hand.',
    },
    artisan: { vi: 'Nghệ nhân Kỳ Hữu Phước', en: 'Artisan Ky Huu Phuoc' },
    photo: '/tranhlangsinh-img/bao-lang-sinh-9.webp',
  },
  {
    id: 'thanh-tien-paper-flower',
    x: 1212,
    y: 452,
    art: 'thanhtien',
    geo: [16.5148, 107.5807],
    name: { vi: 'Thanh Tiên', en: 'Thanh Tien' },
    craft: { vi: 'Hoa giấy', en: 'Paper flowers' },
    distance: { vi: 'Cách trung tâm Huế 8–10 km', en: '8–10 km from central Hue' },
    intro: {
      vi: 'Những cành hoa giấy nhiều màu, làm tay để người Huế thờ trong dịp Tết.',
      en: 'Bright paper blossoms made by hand for Hue family altars at Lunar New Year.',
    },
    artisan: { vi: 'Nghệ nhân Trần Phú', en: 'Artisan Tran Phu' },
    photo: '/hoagiaythanhtien-img/bao-hoa-giay-3.webp',
  },
  {
    id: 'thuy-xuan-incense',
    x: 706,
    y: 822,
    art: 'thuyxuan',
    geo: [16.433592, 107.5628012],
    name: { vi: 'Thủy Xuân', en: 'Thuy Xuan' },
    craft: { vi: 'Hương trầm', en: 'Incense' },
    distance: { vi: 'Cách trung tâm Huế khoảng 7 km', en: 'About 7 km from central Hue' },
    intro: {
      vi: 'Bó hương nhuộm màu xòe như hoa bên đường. Bạn có thể tự tay se một cây.',
      en: 'Dyed incense fanned out like flowers by the road. You can roll a stick yourself.',
    },
    artisan: { vi: 'Nghệ nhân Tôn Nữ Ánh Tuyết', en: 'Artisan Ton Nu Anh Tuyet' },
    photo: '/huongthuyxuan-img/bao-huong-thuy-xuan-8.webp',
  },
  {
    id: 'non-la-conical-hat',
    x: 1296,
    y: 748,
    art: 'nonla',
    geo: [16.4805646, 107.6436751],
    name: { vi: 'Vân Thê', en: 'Van The' },
    craft: { vi: 'Nón lá', en: 'Conical hats' },
    distance: { vi: 'Cách trung tâm Huế khoảng 6 km', en: 'About 6 km from central Hue' },
    intro: {
      vi: 'Chiếc nón bài thơ mỏng nhẹ, khâu tay từng vành lá giữa vùng ruộng Thanh Thủy.',
      en: 'Light poem hats, stitched ring by ring among the rice fields of Thanh Thuy.',
    },
    artisan: { vi: 'Mệ Trần Thị Mai', en: 'Artisan Tran Thi Mai' },
    photo: encodeURI('/poster-village-img/Làng Nón Lá Huế.png'),
    photoPosition: '50% 14%',
    photoZoom: 1.32,
  },
  {
    id: 'phuoc-tich-pottery',
    x: 486,
    y: 300,
    art: 'phuoctich',
    geo: [16.6385765, 107.3087051],
    name: { vi: 'Phước Tích', en: 'Phuoc Tich' },
    craft: { vi: 'Gốm cổ', en: 'Pottery' },
    distance: { vi: 'Cách trung tâm Huế khoảng 40 km', en: 'About 40 km from central Hue' },
    intro: {
      vi: 'Làng gốm hơn 500 năm tuổi nằm trong khúc cong của sông Ô Lâu.',
      en: 'A pottery village more than 500 years old, held in a bend of the O Lau River.',
    },
    artisan: { vi: 'Nghệ nhân Lương Thanh Hiền', en: 'Artisan Luong Thanh Hien' },
    photo: '/gomphuoctich-img/bao-gpt2.png',
  },
  {
    id: 'a-luoi-weaving',
    x: 272,
    y: 742,
    art: 'aluoi',
    // chỉ gần đúng (khu trung tâm A Lưới) → nút chỉ đường tìm theo tên
    geo: [16.27, 107.23],
    mapQuery: 'A Lưới, Huế',
    name: { vi: 'A Lưới', en: 'A Luoi' },
    craft: { vi: 'Dệt zèng', en: 'Zeng weaving' },
    distance: { vi: 'Cách trung tâm Huế khoảng 70 km', en: 'About 70 km from central Hue' },
    intro: {
      vi: 'Vải zèng của đồng bào Tà Ôi, hạt cườm được dệt thẳng vào từng hàng sợi.',
      en: 'Zeng cloth of the Ta Oi people, with beads woven straight into the threads.',
    },
    artisan: { vi: 'Nghệ nhân Mai Thị Hợp', en: 'Artisan Mai Thi Hop' },
    photo: '/detaluoi-img/bao-aluoi1.png',
  },
];

/** Cầu Trường Tiền: điểm xuất phát của các đường đi gợi ý */
export const CENTER: [number, number] = [905, 592];

export interface MapRoute {
  id: string;
  label: Text;
  hint: Text;
  villages: string[];
  /** mỗi nhánh là một đường nối các điểm trên bản đồ */
  lines: [number, number][][];
}

const at = (id: string): [number, number] => {
  const v = MAP_VILLAGES.find((m) => m.id === id)!;
  return [v.x, v.y];
};

export const MAP_ROUTES: MapRoute[] = [
  {
    id: 'ven-song',
    label: { vi: 'Ven sông Hương', en: 'Along the river' },
    hint: { vi: 'Thanh Tiên rồi Làng Sình, đi trong nửa ngày', en: 'Thanh Tien then Sinh, half a day' },
    villages: ['thanh-tien-paper-flower', 'sinh-painting'],
    lines: [[CENTER, at('thanh-tien-paper-flower'), at('sinh-painting')]],
  },
  {
    id: 'quanh-pho',
    label: { vi: 'Quanh thành phố', en: 'Around the city' },
    hint: { vi: 'Thủy Xuân và Vân Thê, đều dưới 10 km', en: 'Thuy Xuan and Van The, both under 10 km' },
    villages: ['thuy-xuan-incense', 'non-la-conical-hat'],
    lines: [[CENTER, at('thuy-xuan-incense')], [CENTER, at('non-la-conical-hat')]],
  },
  {
    id: 'di-xa',
    label: { vi: 'Đi xa một ngày', en: 'A day further out' },
    hint: { vi: 'Phước Tích hoặc A Lưới, mỗi nơi một ngày', en: 'Phuoc Tich or A Luoi, a day for each' },
    villages: ['phuoc-tich-pottery', 'a-luoi-weaving'],
    lines: [[CENTER, at('phuoc-tich-pottery')], [CENTER, at('a-luoi-weaving')]],
  },
];

/* ------------------------------ tính toán ------------------------------ */

export const getMapVillage = (id: string | null | undefined) => MAP_VILLAGES.find((v) => v.id === id);

/** khoảng cách đường chim bay, km */
export function kmBetween(a: MapVillage, b: MapVillage): number {
  const rad = Math.PI / 180;
  const dLat = (b.geo[0] - a.geo[0]) * rad;
  const dLng = (b.geo[1] - a.geo[1]) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.geo[0] * rad) * Math.cos(b.geo[0] * rad) * Math.sin(dLng / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

/** làng gần nhất chưa ghé; ghé hết rồi thì trả về làng gần nhất */
export function nextVillage(from: MapVillage, visited: string[]): { village: MapVillage; km: number; allVisited: boolean } {
  const others = MAP_VILLAGES.filter((v) => v.id !== from.id);
  const fresh = others.filter((v) => !visited.includes(v.id));
  const [best] = (fresh.length ? fresh : others).map((village) => ({ village, km: kmBetween(from, village) })).sort((a, b) => a.km - b.km);
  return { ...best, allVisited: fresh.length === 0 };
}

export const kmText = (km: number, lang: Lang) => {
  const v = Math.max(1, Math.round(km));
  return lang === 'vi' ? `khoảng ${v} km đường chim bay` : `about ${v} km as the crow flies`;
};

export const directionsUrl = (v: MapVillage) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(v.mapQuery ?? v.geo.join(','))}`;

/** đường cong nhẹ qua các điểm, cho nét đứt trên bản đồ */
export function curve(points: [number, number][]): string {
  return points
    .map(([x, y], i) => {
      if (!i) return `M${x} ${y}`;
      const [px, py] = points[i - 1];
      const bend = 0.16;
      return `Q${Math.round((px + x) / 2 + (y - py) * bend)} ${Math.round((py + y) / 2 - (x - px) * bend)} ${x} ${y}`;
    })
    .join('');
}

/* ------------------------------ làng đã ghé ------------------------------ */

const KEY = 'huecraft:da-ghe';

export function readVisited(): string[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(raw) ? raw.filter((v): v is string => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

export function markVisited(id: string): string[] {
  const now = readVisited();
  if (now.includes(id)) return now;
  const next = [...now, id];
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // trình duyệt chặn lưu trữ: bỏ qua, chỉ mất con dấu
  }
  return next;
}
