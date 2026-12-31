/**
 * ẢNH CHO CUỐN SÁCH CÂU CHUYỆN – GOM MỘT CHỖ
 *
 * Muốn xếp lại ảnh cho từng trang: sửa mảng BOOK_IMAGES của làng tương ứng.
 * Trang thứ i của sách lấy ảnh BOOK_IMAGES[làng][i % số ảnh] (cố định theo chỉ số,
 * không ngẫu nhiên lúc render để tránh lỗi hydration).
 *
 * Quy tắc: chỉ ảnh thuộc chính làng đó; KHÔNG đưa ảnh nghệ nhân, poster, bản đồ
 * hay ảnh 360° (panorama) vào đây – các ảnh đó có vị trí riêng.
 */

import type { Village } from '@/data/villages';

export const BOOK_IMAGES: Record<string, string[]> = {
  // Làng Sình: ảnh khai báo cùng nội dung từng trang trong sinhStoryPages.ts
  'sinh-painting': [],
  // Làng hoa giấy Thanh Tiên: ảnh khai báo cùng nội dung từng trang trong thanhTienStoryPages.ts
  'thanh-tien-paper-flower': [],
  // Làng hương Thủy Xuân: ảnh khai báo cùng nội dung từng trang trong thuyXuanStoryPages.ts
  'thuy-xuan-incense': [],
  'phuoc-tich-pottery': [
    '/gomphuoctich-img/bao-gpt1.png',
    '/gomphuoctich-img/bao-gpt2.png',
    '/gomphuoctich-img/bao-gpx3.png',
  ],
  'a-luoi-weaving': [
    '/detaluoi-img/bao-aluoi1.png',
    '/detaluoi-img/bao-aluoi2.png',
    '/detaluoi-img/bao-aluoi3.png',
  ],
  // Làng nón lá chưa có thư mục ảnh riêng → trang sách hiện khung "Chưa có ảnh"
  'non-la-conical-hat': [],
};

/** Poster dùng cho bìa trước (không dùng cho trang trong sách). */
export const VILLAGE_POSTERS: Record<string, string> = {
  'sinh-painting': '/poster-village-img/Làng Sình.png',
  'thanh-tien-paper-flower': '/poster-village-img/Làng Hoa Giấy Thanh Tiên.png',
  'thuy-xuan-incense': '/poster-village-img/Làng Hương Thủy Xuân.png',
  'non-la-conical-hat': '/poster-village-img/Làng Nón Lá Huế.png',
  'phuoc-tich-pottery': '/poster-village-img/Làng Gốm Phước Tích.png',
  'a-luoi-weaving': '/poster-village-img/Làng Det Zeng A Luoi.png',
};

export function getBookImages(village: Pick<Village, 'id'>): string[] {
  return BOOK_IMAGES[village.id] ?? [];
}

/** Ảnh cho trang thứ `index` (theo thứ tự trang, lặp lại khi hết ảnh). */
export function getBookImageAt(village: Pick<Village, 'id'>, index: number): string | undefined {
  const list = getBookImages(village);
  return list.length ? list[index % list.length] : undefined;
}

export function getVillagePoster(village: Pick<Village, 'id'>): string | undefined {
  const src = VILLAGE_POSTERS[village.id];
  return src ? encodeURI(src) : undefined;
}
