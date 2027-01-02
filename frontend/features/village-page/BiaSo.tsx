import type { CSSProperties } from 'react';
import Image from 'next/image';
import HoaVan from '@/components/tranh-treo/HoaVan';
import { TRANH_LANG } from '@/data/tranh-lang';
import s from './BiaSo.module.css';

/** BÌA CUỐN SỔ: một tên, một ảnh thật, một hình vẽ dán góc (chưa có ảnh thì hình vẽ lớn). Màu, hoa văn và hình của từng làng: data/tranh-lang.ts */
export default function BiaSo({ villageId, name, series, don }: { villageId: string; name: string; series: string; /** bìa đứng một mình → tự giữ tỉ lệ */ don: boolean }) {
  const ve = TRANH_LANG[villageId];
  return (
    <div className={`${s.bia} ${don ? s.don : ''}`}>
      {ve && <HoaVan van={ve.van} className={s.van} />}
      <div className={s.vien}>
        <h3 className={s.ten}>{name}</h3>
        <p className={s.bo}>{series}</p>
        {ve && (
          <span className={s.hinh}>
            {ve.anh && <span className={s.anh}><Image src={ve.anh.bia} alt="" fill loading="eager" decoding="sync" sizes="(max-width: 767px) 80vw, 560px" /></span>}
            <span className={ve.anh ? s.dan : s.lon}><Image src={ve.art} alt="" fill loading="eager" decoding="sync" sizes="(max-width: 767px) 80vw, 560px" /></span>
          </span>
        )}
      </div>
    </div>
  );
}

/** Màu bìa của làng, đặt ở khung ngoài để gáy, bìa sau và nút cùng màu */
export const mauBia = (villageId: string) =>
  (TRANH_LANG[villageId] ? { '--book-cover': TRANH_LANG[villageId].mau } : undefined) as CSSProperties | undefined;
