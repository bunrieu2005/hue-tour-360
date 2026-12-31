'use client';

/**
 * TRANG KHÁM PHÁ LÀNG NGHỀ (/home): chọn làng trên bản đồ → thẻ làng → "Vào làng".
 * Xem xong một làng, khách quay lại đúng chỗ cũ, làng đó có dấu đỏ và nét đứt chỉ sang làng kế bên.
 */

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, Map as MapIcon, Navigation, X } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { useLanguage } from '@/context/LanguageContext';
import MapStage, { type Camera, type StagePhase } from './MapStage';
import { MAP_H, MAP_PATH, MAP_ROUTES, MAP_VILLAGES, MAP_W, directionsUrl, getMapVillage, kmText, nextVillage, readVisited, type Lang, type MapVillage } from './mapData';
import s from './VillageMap.module.css';

const COPY = {
  vi: {
    title: 'Bản đồ làng nghề xứ Huế',
    hint: 'Bấm vào một hình trên bản đồ để ghé làng.',
    enter: 'Vào làng',
    again: 'Vào lại làng',
    directions: 'Chỉ đường',
    close: 'Đóng thẻ làng',
    next: 'Làng kế bên',
    nextAll: 'Làng gần đây nhất',
    all: 'Toàn cảnh',
    routes: 'Đi theo gợi ý',
    seen: (n: number, t: number) => `Đã ghé ${n}/${t} làng`,
    list: 'Danh sách làng nghề',
  },
  en: {
    title: 'Craft villages of Hue',
    hint: 'Tap a drawing on the map to visit a village.',
    enter: 'Enter the village',
    again: 'Visit again',
    directions: 'Directions',
    close: 'Close village card',
    next: 'Next village',
    nextAll: 'Closest village',
    all: 'Whole map',
    routes: 'Suggested trips',
    seen: (n: number, t: number) => `${n} of ${t} villages visited`,
    list: 'List of craft villages',
  },
};

const OVERVIEW: Camera = { x: MAP_W / 2, y: MAP_H / 2, zoom: 0 };
const SEAL_KEY = 'huecraft:dau-moi';

/**
 * Địa chỉ đổi mà trang không tải lại (bấm "Khám phá Làng nghề" trên menu, nút lùi của trình duyệt)
 * thì bản đồ đổi theo. Tách riêng để phần còn lại của trang vẫn được dựng sẵn ở máy chủ.
 */
function UrlSync({ onChange }: { onChange: (id: string | null) => void }) {
  const params = useSearchParams();
  useEffect(() => {
    // đọc địa chỉ hiện tại, không đọc params: params có thể tới trễ khi bấm nhanh nhiều làng
    onChange(new URLSearchParams(window.location.search).get('village'));
  }, [params, onChange]);
  return null;
}

export default function VillageMap() {
  const { language } = useLanguage();
  const lang: Lang = language === 'en' || language === 'ja' ? 'en' : 'vi';
  const t = COPY[lang];

  const [phase, setPhase] = useState<StagePhase>('wait');
  const [compact, setCompact] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [routeId, setRouteId] = useState<string | null>(null);
  const [visited, setVisited] = useState<string[]>([]);
  const [freshSeal, setFreshSeal] = useState<string>();
  const paperReady = useRef(false);
  const mounted = useRef(false);
  const returning = useRef(false);
  const listRef = useRef<HTMLUListElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const selected = getMapVillage(selectedId);
  const route = MAP_ROUTES.find((r) => r.id === routeId);

  /* ------------ mở đầu ------------ */
  const start = useCallback(() => {
    if (!paperReady.current || !mounted.current) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setPhase((p) => (p !== 'wait' ? p : returning.current || calm ? 'ready' : 'unfold'));
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 899px)');
    const onMq = () => setCompact(mq.matches);
    onMq();
    mq.addEventListener('change', onMq);

    const seen = readVisited();
    setVisited(seen);
    const back = getMapVillage(new URLSearchParams(window.location.search).get('village'));
    if (back) {
      returning.current = true;
      setSelectedId(back.id);
      // con dấu chỉ "đóng" một lần, ngay lần đầu trở về
      try {
        if (seen.includes(back.id) && sessionStorage.getItem(SEAL_KEY) !== back.id) {
          setFreshSeal(back.id);
          sessionStorage.setItem(SEAL_KEY, back.id);
        }
      } catch {
        // không có sessionStorage thì thôi hiệu ứng đóng dấu
      }
    }
    mounted.current = true;
    start();
    // mạng chậm: vẫn mở bản đồ, ảnh hiện sau
    const fallback = window.setTimeout(() => {
      paperReady.current = true;
      start();
    }, 3500);
    return () => {
      mq.removeEventListener('change', onMq);
      window.clearTimeout(fallback);
    };
  }, [start]);

  const onPaperReady = useCallback(() => {
    paperReady.current = true;
    start();
  }, [start]);

  // ảnh có thể đã tải xong trước khi React gắn onLoad
  useEffect(() => {
    const probe = new window.Image();
    probe.onload = onPaperReady;
    probe.src = '/ban-do/nen.webp';
    return () => {
      probe.onload = null;
    };
  }, [onPaperReady]);

  useEffect(() => {
    if (phase !== 'unfold') return;
    const id = window.setTimeout(() => setPhase('ready'), 1150);
    return () => window.clearTimeout(id);
  }, [phase]);

  /* ------------ chọn làng ------------ */
  const select = useCallback((id: string | null) => {
    setSelectedId(id);
    setRouteId(null);
    const url = id ? `${MAP_PATH}?village=${id}` : MAP_PATH;
    window.history.replaceState(window.history.state, '', url);
  }, []);

  const followUrl = useCallback((id: string | null) => {
    setSelectedId(getMapVillage(id)?.id ?? null);
    if (id) setRouteId(null);
  }, []);

  const pickRoute = (id: string) => {
    const on = routeId === id;
    select(null);
    setRouteId(on ? null : id);
  };
  const reset = useCallback(() => {
    select(null);
  }, [select]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !document.querySelector('[aria-modal="true"]')) reset();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [reset]);

  /* ------------ camera ------------ */
  const camera = useMemo<Camera>(() => {
    if (selected) return { x: selected.x, y: selected.y, zoom: 1 };
    if (route) {
      const pts = route.lines.flat();
      const xs = pts.map((p) => p[0]);
      const ys = pts.map((p) => p[1]);
      const wide = Math.max(...xs) - Math.min(...xs);
      // đường dài thì giữ toàn cảnh, đường ngắn thì tới gần hơn
      if (!compact && wide > 450) return OVERVIEW;
      return { x: (Math.max(...xs) + Math.min(...xs)) / 2, y: (Math.max(...ys) + Math.min(...ys)) / 2 - 70, zoom: wide > 450 ? 0 : 0.5 };
    }
    return compact ? { x: 850, y: 440, zoom: 0 } : OVERVIEW;
  }, [selected, route, compact]);

  const near = useMemo(() => (selected ? nextVillage(selected, visited) : null), [selected, visited]);
  const nextLine = selected && near && visited.includes(selected.id) ? { from: selected, to: near.village } : undefined;

  /* ------------ điện thoại: vuốt thẻ ↔ bản đồ ------------ */
  const settle = useRef(0);
  const byScroll = useRef(false);
  const lockScroll = useRef(0);

  useEffect(() => {
    const list = listRef.current;
    if (!compact || !list || !selectedId) return;
    if (byScroll.current) {
      byScroll.current = false;
      return;
    }
    const card = list.querySelector<HTMLElement>(`[data-id="${selectedId}"]`);
    if (!card) return;
    lockScroll.current = performance.now() + 700;
    list.scrollTo({ left: card.offsetLeft - (list.clientWidth - card.clientWidth) / 2, behavior: phase === 'ready' ? 'smooth' : 'auto' });
    // chỉ chạy khi đổi làng hoặc đổi cỡ màn hình
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId, compact]);

  const onListScroll = () => {
    window.clearTimeout(settle.current);
    if (performance.now() < lockScroll.current) return;
    settle.current = window.setTimeout(() => {
      const list = listRef.current;
      if (!list) return;
      const mid = list.scrollLeft + list.clientWidth / 2;
      let best: { id: string; d: number } | null = null;
      for (const el of Array.from(list.children) as HTMLElement[]) {
        const d = Math.abs(el.offsetLeft + el.clientWidth / 2 - mid);
        if (!best || d < best.d) best = { id: el.dataset.id ?? '', d };
      }
      if (best?.id && best.id !== selectedId) {
        byScroll.current = true;
        select(best.id);
      }
    }, 130);
  };
  useEffect(() => () => window.clearTimeout(settle.current), []);

  const card = (v: MapVillage, withClose: boolean) => {
    const done = visited.includes(v.id);
    const nb = nextVillage(v, visited);
    return (
      <article className={s.card} aria-label={v.name[lang]}>
        <div className={s.photo}>
          <Image src={v.photo} alt={`${v.craft[lang]}, ${v.name[lang]}`} fill sizes="(max-width: 899px) 86vw, 400px" style={{ objectPosition: v.photoPosition, scale: v.photoZoom }} draggable={false} />
          {withClose && (
            <button type="button" className={s.close} onClick={reset} aria-label={t.close}>
              <X aria-hidden="true" size={18} />
            </button>
          )}
        </div>
        <div className={s.body}>
          <p className={s.km}>{v.craft[lang]}, {v.distance[lang].charAt(0).toLowerCase() + v.distance[lang].slice(1)}</p>
          <h2>{v.name[lang]}</h2>
          <p className={s.intro}>{v.intro[lang]}</p>
          <p className={s.artisan}>{v.artisan[lang]}</p>
          <div className={s.actions}>
            <Link href={`/village/${v.id}`} className={s.enter}>
              {done ? t.again : t.enter}
              <ArrowRight aria-hidden="true" size={18} />
            </Link>
            <a href={directionsUrl(v)} target="_blank" rel="noopener noreferrer" className={s.way}>
              <Navigation aria-hidden="true" size={16} />
              {t.directions}
            </a>
          </div>
          <button type="button" className={s.neighbor} onClick={() => select(nb.village.id)}>
            <Image src={`/ban-do/${nb.village.art}.webp`} alt="" width={88} height={88} />
            <span>
              {nb.allVisited ? t.nextAll : t.next}: <b>{nb.village.name[lang]}</b>
              <small>{kmText(nb.km, lang)}</small>
            </span>
            <ArrowRight aria-hidden="true" size={16} />
          </button>
        </div>
      </article>
    );
  };

  return (
    <div className={s.page} data-lang={lang}>
      <Navbar currentPage="home" />
      <Suspense fallback={null}>
        <UrlSync onChange={followUrl} />
      </Suspense>
      <main className={s.main}>
        <h1 className={s.title}>{t.title}</h1>

        <MapStage
          lang={lang}
          phase={phase}
          camera={camera}
          selected={selected}
          route={route}
          nextLine={nextLine}
          visited={visited}
          freshSeal={freshSeal}
          compact={compact}
          onSelect={select}
          onBackground={() => {
            if (!compact && (selectedId || routeId)) reset();
          }}
          onPaperReady={onPaperReady}
        />

        {!compact && selected && phase === 'ready' && (
          <div key={selected.id} ref={cardRef} className={s.cardSlot}>
            {card(selected, true)}
          </div>
        )}

        <div className={s.bar} data-ready={phase === 'ready' || undefined}>
          <div className={s.barTop}>
            <p className={s.status} aria-live="polite">
              {route ? route.hint[lang] : visited.length || selected ? t.seen(visited.length, MAP_VILLAGES.length) : t.hint}
            </p>
            <button type="button" className={s.overview} onClick={reset} disabled={!selected && !route}>
              <MapIcon aria-hidden="true" size={16} />
              {t.all}
            </button>
          </div>
          <div className={s.chips} role="group" aria-label={t.routes}>
            {MAP_ROUTES.map((r) => (
              <button key={r.id} type="button" className={s.chip} aria-pressed={routeId === r.id} onClick={() => pickRoute(r.id)}>
                {r.label[lang]}
              </button>
            ))}
          </div>
        </div>

        {compact && (
          <ul ref={listRef} className={s.list} aria-label={t.list} onScroll={onListScroll}>
            {MAP_VILLAGES.map((v) => (
              <li key={v.id} data-id={v.id} data-on={selectedId === v.id || undefined}>
                {card(v, false)}
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
