/**
 * CẤU HÌNH NỀN TỪNG PHẦN TRANG CHỦ
 *
 * Ảnh nền lưu tại public/trang-chu-nen/ theo thứ tự từ trên xuống:
 *   background-trangchu-1.webp  – Đầu trang
 *   background-trangchu-2.webp  – Danh sách card làng nghề
 *   background-trangchu-3.webp  – Vòng xoay
 *   background-trangchu-4.webp  – Vì sao chọn HueCraft
 *   ...
 * Phần nào để `undefined` thì dùng màu nền trơn của trang (#0E0602).
 * Đổi ảnh: ghi đè file cùng tên, hoặc sửa đường dẫn `anh` bên dưới.
 */

import type { CSSProperties } from 'react';

export interface NenConfig {
  /** Đường dẫn ảnh, ví dụ '/trang-chu-nen/background-trangchu-1.webp' */
  anh: string;
  /** Độ đậm của ảnh 0 → 1 (càng cao càng sáng) */
  doMo?: number;
  /** background-position, ví dụ 'center', 'center bottom' */
  viTri?: string;
  /** Kiểu hoà trộn. 'normal' = giữ màu gốc, 'luminosity' = ngả nâu tối */
  hoaTron?: CSSProperties['mixBlendMode'];
  /** Vầng sáng vàng phía trên */
  anhSangTren?: boolean;
  /** Mờ dần vào nền trang ở mép trên (dùng cho các phần ở giữa trang) */
  moMepTren?: boolean;
  /** Kéo nền vượt lên trên phần nội dung (vd. để phủ cả vùng sau Navbar) */
  mepTren?: string;
  /** Kéo nền xuống dưới phần nội dung */
  mepDuoi?: string;
}

export const NEN_TRANG_CHU: {
  dauTrang?: NenConfig;
  langNghe?: NenConfig;
  vongXoay?: NenConfig;
  viSaoChon?: NenConfig;
} = {
  /* 1. Đầu trang */
  dauTrang: {
    anh: '/trang-chu-nen/background-trangchu-1.webp',
    doMo: 0.5,
    hoaTron: 'normal',
    anhSangTren: true,
    mepTren: '10rem', // phủ cả vùng sau Navbar (bằng padding-top của <main>)
    mepDuoi: '4rem',
  },

  /* 2. Danh sách card làng nghề – cánh đồng hương */
  langNghe: {
    anh: '/trang-chu-nen/background-trangchu-2.webp',
    doMo: 0.45,
    hoaTron: 'normal',
    anhSangTren: false,
    moMepTren: true,
    mepTren: '4rem',
    mepDuoi: '4rem',
  },

  /* 3. Vòng xoay – nền đan tre */
  vongXoay: {
    anh: '/trang-chu-nen/background-trangchu-3.webp',
    doMo: 0.55,
    hoaTron: 'normal',
    anhSangTren: false,
    moMepTren: true,
    mepTren: '4rem',
    mepDuoi: '4rem',
  },

  /* 4. Vì sao chọn HueCraft – HIỆN KHÔNG DÙNG: phần 3 và 4 đã gộp chung một khung,
        dùng chung nền `vongXoay` ở trên. Giữ lại phòng khi tách ra. */
  viSaoChon: {
    anh: '/trang-chu-nen/background-trangchu-4.webp',
    doMo: 0.55,
    hoaTron: 'normal',
    anhSangTren: false,
    moMepTren: true,
    mepTren: '3rem',
    mepDuoi: '4rem',
  },
};
