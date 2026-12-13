/**
 * LÀNG GỢI Ý (id="lang-goi-y") – các làng nghề khác, dẫn tới /village/[id].
 */

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { villages } from '@/data/villages';
import { getVillagePoster } from '@/data/storybook/bookImages';
import s from './VillagePage.module.css';
import SectionBackdrop from './SectionBackdrop';

const COPY = {
  vi: { kicker: 'Hành trình tiếp theo', heading: 'Làng nghề gợi ý', all: 'Xem tất cả làng nghề', read: 'Đọc câu chuyện' },
  en: { kicker: 'Continue the journey', heading: 'More craft villages', all: 'See all craft villages', read: 'Read the story' },
};

interface VillageSuggestProps {
  currentId: string;
  lang: 'vi' | 'en';
  /** số làng hiển thị */
  limit?: number;
}

export default function VillageSuggest({ currentId, lang, limit = 3 }: VillageSuggestProps) {
  const t = COPY[lang];
  // thứ tự cố định: các làng đứng sau làng hiện tại trước, rồi quay vòng
  const start = villages.findIndex((v) => v.id === currentId);
  const others = [...villages.slice(start + 1), ...villages.slice(0, Math.max(start, 0))]
    .filter((v) => v.id !== currentId)
    .slice(0, limit);

  if (!others.length) return null;

  return (
    <section id="lang-goi-y" aria-labelledby="lang-goi-y-title" className="relative isolate px-4 pb-16 pt-10 sm:px-8 sm:pb-20">
      <SectionBackdrop villageId={currentId} part="suggested" />
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9a7b3f]">{t.kicker}</p>
            <h2 id="lang-goi-y-title" className={`${s.fDisplay} mt-2 text-3xl font-bold text-[#21150F]`}>
              {t.heading}
            </h2>
          </div>
          <Link
            href="/home"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#68432C] underline-offset-4 hover:underline"
          >
            {t.all}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </header>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((v) => {
            const poster = getVillagePoster(v);
            const name = v.name[lang] ?? v.name.vi;
            return (
              <li key={v.id}>
                <Link
                  href={`/village/${v.id}`}
                  className="group block overflow-hidden rounded-2xl border border-[#D4AA59]/45 bg-[#FFF9EF] shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AA59]"
                >
                  <div className="relative aspect-[4/3] bg-[#efe3cc]">
                    {poster && (
                      <Image
                        src={poster}
                        alt={name}
                        fill
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 360px"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    )}
                  </div>
                  <div className="p-4">
                    <p className={`${s.fDisplay} text-lg font-bold text-[#21150F]`}>{name}</p>
                    <p className="mt-1 line-clamp-2 text-sm text-[#5d4d38]">{v.description[lang] ?? v.description.vi}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#9a7b3f]">
                      {t.read}
                      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
