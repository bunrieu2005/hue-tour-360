'use client';

/**
 * Lớp ảnh nền trang trí cho một phần của trang chi tiết làng nghề.
 * Đặt làm con đầu tiên của <section className="relative isolate">; nằm dưới nội dung,
 * không ảnh hưởng bố cục. Không có cấu hình ảnh → không render gì (giữ nền cũ).
 */

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { preload } from 'react-dom';
import { getSectionBackground, type BackdropPart } from '@/data/villageBackgrounds';
import b from './SectionBackdrop.module.css';

const PARALLAX = 0.15;
const MAX_SHIFT = 150; // px — phải nhỏ hơn phần tràn của .img trong CSS
const LAZY_MARGIN = '600px 0px';

const PART_CLASS: Record<BackdropPart, string> = {
  hero: b.hero,
  book: b.book,
  materials: b.materials,
  suggested: b.suggested,
};

interface SectionBackdropProps {
  villageId: string;
  part: BackdropPart;
}

export default function SectionBackdrop({ villageId, part }: SectionBackdropProps) {
  const img = getSectionBackground(villageId, part);
  const eager = part === 'hero';
  const rootRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(eager);
  const [ready, setReady] = useState(false);

  // Hero: tải sớm, ưu tiên cao
  if (img && eager) {
    preload(img.src, {
      as: 'image',
      fetchPriority: 'high',
      ...(img.mobile ? { imageSrcSet: `${img.mobile} 900w, ${img.src} 1680w`, imageSizes: '100vw' } : {}),
    });
  }

  // Các phần còn lại: chỉ gắn ảnh khi sắp vào màn hình
  useEffect(() => {
    if (!img || near) return;
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: LAZY_MARGIN },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [img, near]);

  // Hiện ảnh (mờ dần) khi đã tải xong; trong lúc chờ là màu nền dự phòng
  useEffect(() => {
    if (!img || !near) return;
    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const probe = new window.Image();
    probe.decoding = 'async';
    probe.onload = probe.onerror = () => setReady(true);
    probe.src = isMobile && img.mobile ? img.mobile : img.src;
    return () => {
      probe.onload = probe.onerror = null;
    };
  }, [img, near]);

  // Parallax nhẹ: chỉ khi phần đang trong màn hình; tắt khi giảm chuyển động / < 768px
  useEffect(() => {
    if (!img) return;
    const root = rootRef.current;
    const layer = layerRef.current;
    if (!root || !layer) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 767px)');

    let inView = false;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = root.getBoundingClientRect();
      const offset = r.top + r.height / 2 - window.innerHeight / 2;
      const y = Math.max(-MAX_SHIFT, Math.min(MAX_SHIFT, -offset * PARALLAX));
      layer.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      if (inView && !raf) raf = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) onScroll();
    });

    const start = () => {
      io.observe(root);
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      layer.classList.add(b.moving);
    };
    const stop = () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      inView = false;
      layer.style.transform = '';
      layer.classList.remove(b.moving);
    };
    const sync = () => {
      stop();
      if (!mq.matches) start();
    };

    sync();
    mq.addEventListener('change', sync);
    return () => {
      mq.removeEventListener('change', sync);
      stop();
    };
  }, [img]);

  if (!img) return null;

  const style = near
    ? ({
        '--bg-img': `url("${img.src}")`,
        ...(img.mobile ? { '--bg-img-m': `url("${img.mobile}")` } : {}),
      } as CSSProperties)
    : undefined;

  return (
    <div ref={rootRef} aria-hidden="true" className={`${b.root} ${PART_CLASS[part]}`}>
      <div ref={layerRef} className={`${b.img} ${ready ? b.ready : ''}`} style={style} />
      <div className={b.tint} />
      <div className={b.scrim} />
    </div>
  );
}
