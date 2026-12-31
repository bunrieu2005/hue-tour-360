'use client';

/**
 * CUỐI TRANG LÀNG: đóng dấu "Đã ghé", rồi mời về bản đồ hoặc sang làng kế bên.
 */

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Map as MapIcon } from 'lucide-react';
import SectionBackdrop from '@/features/village-page/SectionBackdrop';
import { MAP_PATH, getMapVillage, kmText, markVisited, nextVillage, readVisited, type Lang } from './mapData';
import s from './MapReturn.module.css';

const COPY = {
  vi: {
    done: (n: string) => `Bạn vừa ghé ${n}`,
    count: (n: number) => `Bản đồ của bạn đã có ${n} trên 6 con dấu.`,
    next: 'Làng kế bên',
    nextAll: 'Bạn đã ghé đủ 6 làng. Gần đây nhất là',
    go: (n: string) => `Sang ${n}`,
    back: 'Về bản đồ',
    seal: ['Đã', 'ghé'],
  },
  en: {
    done: (n: string) => `You have just visited ${n}`,
    count: (n: number) => `Your map now has ${n} of 6 stamps.`,
    next: 'Next village',
    nextAll: 'You have visited all 6 villages. Closest to here is',
    go: (n: string) => `Go to ${n}`,
    back: 'Back to the map',
    seal: ['Been', 'here'],
  },
};

export default function MapReturn({ villageId, lang }: { villageId: string; lang: Lang }) {
  const t = COPY[lang];
  const here = getMapVillage(villageId);
  const ref = useRef<HTMLElement>(null);
  const [visited, setVisited] = useState<string[]>([]);
  const [stamped, setStamped] = useState(false);

  useEffect(() => {
    setVisited(readVisited());
    setStamped(false);
    const el = ref.current;
    if (!el) return;
    // xem tới cuối trang mới tính là đã ghé
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setVisited(markVisited(villageId));
        setStamped(true);
        io.disconnect();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [villageId]);

  if (!here) return null;
  const next = nextVillage(here, visited);

  return (
    <section ref={ref} className={s.wrap} aria-labelledby="ve-ban-do">
      <SectionBackdrop villageId={here.id} part="suggested" />
      <div className={s.paper}>
        <div className={s.here}>
          <Image src={`/ban-do/${here.art}.webp`} alt="" width={420} height={420} />
          <span className={s.seal} data-on={stamped || undefined} aria-hidden="true">
            {t.seal[0]}
            <br />
            {t.seal[1]}
          </span>
        </div>

        <div className={s.text}>
          <h2 id="ve-ban-do">{t.done(here.name[lang])}</h2>
          <p>{t.count(Math.max(1, visited.length))}</p>
          <p className={s.next}>
            {next.allVisited ? t.nextAll : `${t.next}:`} <b>{next.village.name[lang]}</b>, {kmText(next.km, lang)}.
          </p>
          <div className={s.actions}>
            <Link href={`${MAP_PATH}?village=${here.id}`} className={s.back}>
              <MapIcon aria-hidden="true" size={18} />
              {t.back}
            </Link>
            <Link href={`/village/${next.village.id}`} className={s.go}>
              {t.go(next.village.name[lang])}
              <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </div>
        </div>

        <Image className={s.there} src={`/ban-do/${next.village.art}.webp`} alt="" width={300} height={300} />
      </div>
    </section>
  );
}
