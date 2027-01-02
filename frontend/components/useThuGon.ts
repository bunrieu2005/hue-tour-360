'use client';

import { useEffect, useState } from 'react';

/** lướt quá chừng này mới đổi trạng thái, để nhích nhẹ không làm thanh co giãn liên tục */
const NGUONG = 24;
/** gần đầu trang thì luôn hiện đầy đủ */
const DAU_TRANG = 80;

/** true khi khách đang lướt xuống, false khi lướt lên hoặc ở đầu trang */
export function useThuGon() {
  const [gon, setGon] = useState(false);

  useEffect(() => {
    let dangGon = false;
    let moc = window.scrollY; // điểm xa nhất theo hướng hiện tại
    const doi = (moi: boolean, y: number) => {
      dangGon = moi;
      moc = y;
      setGon(moi);
    };
    const khiCuon = () => {
      // iPhone nảy quá đầu/cuối trang: kẹp lại để không hiểu nhầm là đổi hướng
      const cuoi = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.min(Math.max(window.scrollY, 0), Math.max(cuoi, 0));
      if (y < DAU_TRANG) return doi(false, y);
      moc = dangGon ? Math.max(moc, y) : Math.min(moc, y);
      if (!dangGon && y - moc > NGUONG) doi(true, y);
      else if (dangGon && moc - y > NGUONG) doi(false, y);
    };
    window.addEventListener('scroll', khiCuon, { passive: true });
    return () => window.removeEventListener('scroll', khiCuon);
  }, []);

  return [gon, setGon] as const;
}
