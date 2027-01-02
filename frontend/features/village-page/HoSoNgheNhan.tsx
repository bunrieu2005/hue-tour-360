'use client';

/** KHỐI NGHỆ NHÂN có hồ sơ riêng (id="nghe-nhan"). Nội dung: data/ngheNhan.ts */

import { useRef, useState, type KeyboardEvent } from 'react';
import Image from 'next/image';
import type { EditorialImage } from '@/data/editorial/types';
import type { HoSoNgheNhan as HoSo } from '@/data/ngheNhan';
import LoiKe from './LoiKe';
import SectionBackdrop from './SectionBackdrop';
import s from './HoSoNgheNhan.module.css';

type The = 'nghe' | 'doi' | 'xem';

const DOI_NGHE = { vi: 'Đời nghề', en: 'Life in the craft' };

interface Props {
  villageId: string;
  hoSo: HoSo;
  ten: string;
  chanDung?: EditorialImage;
  lang: 'vi' | 'en';
}

export default function HoSoNgheNhan({ villageId, hoSo, ten, chanDung, lang }: Props) {
  // làng chưa có ghi âm thì chỉ còn hai thẻ
  const the: { ma: The; ten: string }[] = [
    ...(hoSo.loiKe && hoSo.tieuDeNghe ? [{ ma: 'nghe' as const, ten: hoSo.tieuDeNghe[lang] }] : []),
    { ma: 'doi', ten: DOI_NGHE[lang] },
    { ma: 'xem', ten: hoSo.tieuDeXem[lang] },
  ];
  const [dangMo, setDangMo] = useState<The>(the[0].ma);
  const theRef = useRef<HTMLDivElement>(null);

  const phim = (e: KeyboardEvent) => {
    const buoc = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!buoc) return;
    e.preventDefault();
    const i = (the.findIndex((x) => x.ma === dangMo) + buoc + the.length) % the.length;
    setDangMo(the[i].ma);
    (theRef.current?.children[i] as HTMLElement).focus();
  };

  const khungThe = (ma: The, mau: string) => ({
    role: 'tabpanel',
    id: `khung-${ma}`,
    'aria-labelledby': `the-${ma}`,
    'data-an': ma !== dangMo || undefined,
    className: `${s.trang} ${mau}`,
  });

  return (
    <section id="nghe-nhan" aria-labelledby="nghe-nhan-ten" className={s.khoi}>
      <div className={s.nen}>
        <SectionBackdrop villageId={villageId} part="hero" />
      </div>

      <div className={s.dau}>
        {/* ảnh chân dung treo sào tre, giống bốn tấm tranh ở phần dưới */}
        <div className={s.treo}>
          <Image src="/game/saotre.webp" alt="" width={1965} height={99} sizes="520px" className={s.sao} />
          <div className={s.khung}>
            {chanDung && <Image src={chanDung.src} alt={chanDung.alt[lang] ?? ten} fill priority sizes="(max-width: 899px) 86vw, 460px" />}
          </div>
          <Image src={hoSo.hinh} alt="" width={685} height={685} sizes="170px" className={s.hinh} />
        </div>

        <div>
          <p className={`${s.tay} ${s.vaiTro}`}>{hoSo.vaiTro[lang]}</p>
          <h2 id="nghe-nhan-ten" className={`${s.co} ${s.ten}`}>
            {ten}
          </h2>
          <p className={s.gioiThieu}>{hoSo.gioiThieu[lang]}</p>
          <blockquote className={`${s.tay} ${s.loi}`}>“{hoSo.loiChinh.cau[lang]}”</blockquote>
        </div>
      </div>

      <div className={s.so}>
        <div ref={theRef} role="tablist" aria-labelledby="nghe-nhan-ten" className={s.the} onKeyDown={phim}>
          {the.map(({ ma, ten: tenThe }) => (
            <button
              key={ma}
              type="button"
              role="tab"
              id={`the-${ma}`}
              aria-controls={`khung-${ma}`}
              aria-selected={ma === dangMo}
              tabIndex={ma === dangMo ? 0 : -1}
              onClick={() => setDangMo(ma)}
              className={s.co}
            >
              {tenThe}
            </button>
          ))}
        </div>

        <div className={s.chong}>
          {hoSo.loiKe && hoSo.tieuDeNghe && (
            <div {...khungThe('nghe', s.do)}>
              <LoiKe doan={hoSo.loiKe} ten={hoSo.tieuDeNghe[lang]} hien={dangMo === 'nghe'} lang={lang} />
            </div>
          )}

          <div {...khungThe('doi', s.kem)}>
            <h3 className={`${s.co} ${s.tieuDe}`}>{hoSo.tieuDeDoi[lang]}</h3>
            <dl className={s.moc}>
              {hoSo.moc.map(({ nhan, noiDung }) => (
                <div key={nhan.vi}>
                  <dt className={s.co}>{nhan[lang]}</dt>
                  <dd>{noiDung[lang]}</dd>
                </div>
              ))}
            </dl>
            <blockquote className={`${s.tay} ${s.loiPhu}`}>“{hoSo.loiPhu.cau[lang]}”</blockquote>
          </div>

          <div {...khungThe('xem', s.kem)}>
            <ul className={s.xem}>
              {hoSo.xem.map(({ anh, ten: tenMuc, noiDung }) => (
                <li key={anh}>
                  <div className={s.anh}>
                    <Image src={anh} alt="" fill sizes="(max-width: 767px) 70vw, 340px" />
                  </div>
                  <h3 className={s.co}>{tenMuc[lang]}</h3>
                  <p>{noiDung[lang]}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
