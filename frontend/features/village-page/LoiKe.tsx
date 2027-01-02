'use client';

/** KHUNG NGHE LỜI KỂ: chia thành từng đoạn có tiêu đề; giọng luôn là giọng thật, phụ đề theo ngôn ngữ của web. Nội dung: `loiKe` trong data/ngheNhan.ts */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { Pause, Play } from 'lucide-react';
import type { DoanKe } from '@/data/ngheNhan';
import { STORY_FLIP_EVENT } from './StoryBook';
import s from './LoiKe.module.css';

const COPY = {
  vi: { chonDoan: 'Chọn đoạn để nghe', phat: 'Nghe lời kể', dung: 'Tạm dừng', tua: 'Tua lời kể', loi: 'Chưa mở được bản này. Bạn thử lại nhé.' },
  en: { chonDoan: 'Choose a story', phat: 'Play the story', dung: 'Pause', tua: 'Seek', loi: 'This version could not be played. Please try again.' },
};

const phut = (giay: number) => `${Math.floor(giay / 60)}:${String(Math.floor(giay % 60)).padStart(2, '0')}`;

interface Props {
  doan: DoanKe[];
  /** tên đọc cho trình đọc màn hình */
  ten: string;
  /** thẻ đang mở; chuyển sang thẻ khác thì tự dừng */
  hien: boolean;
  lang: 'vi' | 'en';
}

export default function LoiKe({ doan, ten, hien, lang }: Props) {
  const t = COPY[lang];
  const khungRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  /** khách vừa bấm sang đoạn khác: tải xong file mới thì phát luôn */
  const doiRef = useRef(false);
  const [so, setSo] = useState(0);
  const [dangPhat, setDangPhat] = useState(false);
  const [giay, setGiay] = useState(0);
  const [loi, setLoi] = useState(false);

  const { src, dai, phuDe } = doan[so];

  const phat = useCallback(() => {
    audioRef.current?.play().catch((e: DOMException) => {
      if (e.name !== 'AbortError') setLoi(true);
    });
  }, []);

  useEffect(() => {
    if (!doiRef.current) return;
    doiRef.current = false;
    phat();
  }, [src, phat]);

  useEffect(() => {
    if (!hien) audioRef.current?.pause();
  }, [hien]);

  // dừng khi khung ra khỏi màn hình hoặc khách lật sổ
  useEffect(() => {
    const el = khungRef.current;
    if (!el) return;
    const dung = () => audioRef.current?.pause();
    const io = new IntersectionObserver(([e]) => !e.isIntersecting && dung());
    io.observe(el);
    window.addEventListener(STORY_FLIP_EVENT, dung);
    return () => {
      io.disconnect();
      window.removeEventListener(STORY_FLIP_EVENT, dung);
    };
  }, []);

  // chưa tới câu đầu thì hiện sẵn câu đầu
  const moc = Math.max(giay, phuDe[0]?.tu ?? 0);
  const cau = phuDe.find((c) => moc >= c.tu && moc < c.den);
  const cauSau = phuDe.find((c) => c.tu > moc);

  const doiDoan = (i: number) => {
    if (i === so) return bam();
    doiRef.current = true;
    setLoi(false);
    setGiay(0);
    setSo(i);
  };

  const bam = () => {
    const a = audioRef.current;
    if (!a) return;
    if (!a.paused) return a.pause();
    if (loi) {
      setLoi(false);
      a.load();
    }
    phat();
  };

  const tua = (den: number) => {
    setGiay(den);
    if (audioRef.current) audioRef.current.currentTime = den;
  };

  return (
    <div ref={khungRef} role="group" aria-label={ten} className={s.khung}>
      <ol aria-label={t.chonDoan} className={s.doan}>
        {doan.map((d, i) => (
          <li key={d.tieuDe.vi}>
            <button type="button" aria-current={i === so} onClick={() => doiDoan(i)}>
              <span>{d.tieuDe[lang]}</span>
              <small>{phut(d.dai)}</small>
            </button>
          </li>
        ))}
      </ol>

      <div className={s.phuDe}>
        {loi ? (
          <p role="alert">{t.loi}</p>
        ) : (
          <>
            {cau && <p>{cau.chu[lang]}</p>}
            {cauSau && <p className={s.sau}>{cauSau.chu[lang]}</p>}
          </>
        )}
      </div>

      <div className={s.dieuKhien}>
        <button type="button" onClick={bam} aria-label={dangPhat ? t.dung : t.phat} className={s.nut}>
          {dangPhat ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
        </button>
        <input
          type="range"
          min={0}
          max={dai}
          step={0.1}
          value={Math.min(giay, dai)}
          onChange={(e) => tua(Number(e.target.value))}
          aria-label={t.tua}
          aria-valuetext={`${phut(giay)} / ${phut(dai)}`}
          style={{ '--da-nghe': `${Math.min(100, (giay / dai) * 100)}%` } as CSSProperties}
        />
        <span className={s.gio}>{phut(giay)} / {phut(dai)}</span>
      </div>

      <audio
        ref={audioRef}
        src={src}
        preload="none"
        onPlay={() => setDangPhat(true)}
        onPause={() => setDangPhat(false)}
        onEmptied={() => setDangPhat(false)}
        onTimeUpdate={(e) => setGiay(e.currentTarget.currentTime)}
        onEnded={() => tua(0)}
        onError={() => {
          setDangPhat(false);
          setLoi(true);
        }}
      />
    </div>
  );
}
