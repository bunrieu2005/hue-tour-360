/**
 * ẢNH NỀN 4 PHẦN CỦA TRANG CHI TIẾT LÀNG NGHỀ
 * ------------------------------------------------------------------
 * Thêm làng mới = bỏ ảnh vào public/backround-chitietlangnghe/ + thêm 1 dòng
 * vào VILLAGE_BACKGROUNDS (khoá = ID làng trong data/villages.ts).
 *
 *  - Thiếu phần nào → phần đó giữ nền hiện tại (không lỗi).
 *  - book / suggested có thể bỏ trống để dùng ảnh chung SHARED_BACKGROUNDS.
 *  - Ảnh mobile: nếu có bản "-m.webp" thì khai báo { src, mobile }; không có thì
 *    chỉ cần chuỗi đường dẫn, mobile sẽ dùng ảnh gốc.
 *  - Màu overlay chỉnh trong app/globals.css (--bg-overlay, --bg-overlay-strong,
 *    --bg-fade, --bg-grain-opacity, --bg-footer-tone).
 */

export type BackdropPart = 'hero' | 'book' | 'materials' | 'suggested';
export type BackdropImage = string | { src: string; mobile?: string };
type VillageBackgrounds = Partial<Record<BackdropPart, BackdropImage>>;

const DIR = '/backround-chitietlangnghe';

/** Ảnh dùng chung cho mọi làng (khi làng không khai báo riêng). */
export const SHARED_BACKGROUNDS: VillageBackgrounds = {
  suggested: `${DIR}/chung.webp`,
};

/** Hiện áp dụng cho Làng Sình (ls…), hoa giấy Thanh Tiên (hgtt…) và hương Thủy Xuân (htx…). */
export const VILLAGE_BACKGROUNDS: Record<string, VillageBackgrounds> = {
  'sinh-painting': {
    hero: `${DIR}/ls(nghenhan).webp`,
    book: `${DIR}/ls(sach).webp`,
    materials: `${DIR}/ls(buocvaolangnge).webp`,
  },
  'thanh-tien-paper-flower': {
    hero: `${DIR}/hgtt(nghenhan).webp`,
    book: `${DIR}/hgtt(sach).webp`,
    materials: `${DIR}/hgtt(buocvaolangnghe).webp`,
  },
  'thuy-xuan-incense': {
    hero: `${DIR}/htx(nghenhan).webp`,
    book: `${DIR}/htx(sach).webp`,
    materials: `${DIR}/htx(buocvaolangnghe).webp`,
  },
};

/**
 * Ảnh nền của một phần; undefined = giữ nền hiện tại.
 * Ảnh chung chỉ áp dụng cho làng đã có cấu hình, để các làng khác giữ nguyên giao diện cũ.
 */
export function getSectionBackground(
  villageId: string,
  part: BackdropPart,
): { src: string; mobile?: string } | undefined {
  const own = VILLAGE_BACKGROUNDS[villageId];
  if (!own) return undefined;
  const img = own[part] ?? SHARED_BACKGROUNDS[part];
  if (!img) return undefined;
  return typeof img === 'string' ? { src: img } : img;
}
