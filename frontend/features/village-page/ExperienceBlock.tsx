'use client';

/**
 * KHỐI TRẢI NGHIỆM (id="trai-nghiem")
 * Thẻ: 360° · hoạt động thủ công (chỉ khi làng có, hiện tại: tô tranh) · Xem lộ trình · Đặt lịch.
 * Làng nào chưa có tính năng thì ẩn thẻ đó.
 */

import { useCallback, useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CalendarDays, CheckCircle2, ChevronDown, Compass, Palette, Route } from 'lucide-react';
import type { Village } from '@/data/villages';
import VRDialog from '@/features/editorial/VRDialog';
import s from './VillagePage.module.css';
import SectionBackdrop from './SectionBackdrop';

/** Hoạt động thủ công đã có giao diện chơi được (xem ExperienceTab). */
const ACTIVITY_READY: Village['activity']['type'][] = ['painting'];

const COPY = {
  vi: {
    kicker: 'Trải nghiệm',
    heading: 'Bước vào làng nghề',
    vr: 'Tham quan 360°',
    vrDesc: 'Dạo quanh xưởng nghề như đang có mặt tại làng.',
    vrDialog: 'Tham quan 360°',
    closeVr: 'Đóng tham quan 360°',
    open: 'Mở',
    close: 'Thu gọn',
    itinerary: 'Xem lộ trình',
    itineraryDesc: 'Hành trình trải nghiệm buổi sáng tại làng nghề.',
    booking: 'Đặt lịch trải nghiệm',
    bookingDesc: 'Hẹn nghệ nhân để tự tay làm nghề tại xưởng.',
    done: 'Đã hoàn thành',
  },
  en: {
    kicker: 'Experience',
    heading: 'Step into the village',
    vr: '360° tour',
    vrDesc: 'Walk through the workshop as if you were there.',
    vrDialog: '360° tour',
    closeVr: 'Close 360° tour',
    open: 'Open',
    close: 'Collapse',
    itinerary: 'View itinerary',
    itineraryDesc: 'A morning craft-experience route in the village.',
    booking: 'Book an experience',
    bookingDesc: 'Arrange a hands-on session with the artisan.',
    done: 'Completed',
  },
};

interface ExperienceBlockProps {
  village: Village;
  lang: 'vi' | 'en';
  hasVR360: boolean;
  /** Giao diện hoạt động thủ công (ExperienceTab) */
  activity?: ReactNode;
  activityDone?: boolean;
  onItinerary: () => void;
  onBooking: () => void;
}

export default function ExperienceBlock({
  village,
  lang,
  hasVR360,
  activity,
  activityDone = false,
  onItinerary,
  onBooking,
}: ExperienceBlockProps) {
  const t = COPY[lang];
  const reduce = useReducedMotion();
  const [vrOpen, setVrOpen] = useState(false);
  const [activityOpen, setActivityOpen] = useState(false);
  const closeVr = useCallback(() => setVrOpen(false), []);

  const hasActivity = Boolean(activity) && ACTIVITY_READY.includes(village.activity.type);

  const cards = [
    hasVR360 && {
      key: 'vr',
      icon: Compass,
      title: t.vr,
      desc: t.vrDesc,
      onClick: () => setVrOpen(true),
    },
    hasActivity && {
      key: 'activity',
      icon: Palette,
      title: village.activity.title[lang] ?? village.activity.title.vi,
      desc: village.activity.description[lang] ?? village.activity.description.vi,
      onClick: () => setActivityOpen((v) => !v),
      expanded: activityOpen,
      done: activityDone,
    },
    {
      key: 'itinerary',
      icon: Route,
      title: t.itinerary,
      desc: t.itineraryDesc,
      onClick: onItinerary,
    },
    {
      key: 'booking',
      icon: CalendarDays,
      title: t.booking,
      desc: t.bookingDesc,
      onClick: onBooking,
    },
  ].filter(Boolean) as {
    key: string;
    icon: typeof Compass;
    title: string;
    desc: string;
    onClick: () => void;
    expanded?: boolean;
    done?: boolean;
  }[];

  return (
    <section id="trai-nghiem" aria-labelledby="trai-nghiem-title" className="relative isolate px-4 py-14 sm:px-8 sm:py-16">
      <SectionBackdrop villageId={village.id} part="materials" />
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 text-center sm:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9a7b3f]">{t.kicker}</p>
          <h2 id="trai-nghiem-title" className={`${s.fDisplay} mt-2 text-3xl font-bold text-[#21150F] sm:text-4xl`}>
            {t.heading}
          </h2>
        </header>

        <ul className={`grid gap-4 sm:grid-cols-2 ${cards.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
          {cards.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.li
                key={c.key}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
              >
                <button
                  type="button"
                  onClick={c.onClick}
                  aria-expanded={c.expanded}
                  aria-controls={c.key === 'activity' ? 'trai-nghiem-hoat-dong' : undefined}
                  className="group flex h-full w-full flex-col items-start gap-3 rounded-2xl border border-[#D4AA59]/45 bg-[#FFF9EF] p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#D4AA59] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AA59] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4EBDD]"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#68432C] text-[#F4EBDD]">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <span className={`${s.fDisplay} text-lg font-bold leading-snug text-[#21150F]`}>{c.title}</span>
                  <span className="text-sm leading-relaxed text-[#5d4d38]">{c.desc}</span>
                  <span className="mt-auto flex items-center gap-2 pt-1 text-xs font-semibold text-[#9a7b3f]">
                    {c.done && (
                      <span className="inline-flex items-center gap-1 text-emerald-700">
                        <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5" />
                        {t.done}
                      </span>
                    )}
                    {c.expanded !== undefined && (
                      <span className="inline-flex items-center gap-1">
                        {c.expanded ? t.close : t.open}
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-3.5 w-3.5 transition-transform ${c.expanded ? 'rotate-180' : ''}`}
                        />
                      </span>
                    )}
                  </span>
                </button>
              </motion.li>
            );
          })}
        </ul>

        {hasActivity && activityOpen && (
          <div
            id="trai-nghiem-hoat-dong"
            className="mt-6 overflow-hidden rounded-2xl border border-[#D4AA59]/45 bg-white/70 p-3 shadow-sm sm:p-6"
          >
            {activity}
          </div>
        )}
      </div>

      {hasVR360 && <VRDialog open={vrOpen} onClose={closeVr} label={t.vrDialog} closeLabel={t.closeVr} />}
    </section>
  );
}
