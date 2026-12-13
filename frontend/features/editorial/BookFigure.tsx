'use client';

import Image from 'next/image';
import type { Language } from '@/context/LanguageContext';
import type { EditorialImage } from '@/data/editorial/types';
import { pick } from './i18n';
import s from './EditorialBook.module.css';

interface BookFigureProps {
  image: EditorialImage;
  language: Language;
  /** Tỷ lệ khung cố định (cắt ảnh theo `focus`). Bỏ trống = giữ tỷ lệ gốc. */
  aspect?: string;
  sizes: string;
  priority?: boolean;
  tone?: 'paper' | 'ink';
  className?: string;
  /** Số thứ tự ảnh hiển thị cạnh chú thích. */
  index?: number;
}

export default function BookFigure({ image, language, aspect, sizes, priority, tone = 'paper', className = '', index }: BookFigureProps) {
  const caption = pick(image.caption, language);
  const captionColor = tone === 'ink' ? 'text-[#FFF9EF]/65' : 'text-[#68432C]';

  return (
    <figure className={className}>
      <div
        className={`${s.figureFrame} relative overflow-hidden bg-[#21150F]/10`}
        style={aspect ? { aspectRatio: aspect } : undefined}
      >
        <Image
          src={image.src}
          alt={pick(image.alt, language)}
          width={aspect ? undefined : image.width}
          height={aspect ? undefined : image.height}
          fill={Boolean(aspect)}
          sizes={sizes}
          priority={priority}
          loading={priority ? undefined : 'lazy'}
          className={`${s.figureImage} ${aspect ? 'object-cover' : 'h-auto w-full'}`}
          style={{ objectPosition: image.focus ?? '50% 50%' }}
        />
      </div>
      {caption && (
        <figcaption className={`${s.fUi} mt-3 flex gap-3 text-[12.5px] leading-relaxed ${captionColor}`}>
          {typeof index === 'number' && (
            <span className="shrink-0 font-semibold tracking-[0.18em] text-[#D4AA59]">{String(index).padStart(2, '0')}</span>
          )}
          <span className="border-l border-[#D4AA59]/60 pl-3">{caption}</span>
        </figcaption>
      )}
    </figure>
  );
}
