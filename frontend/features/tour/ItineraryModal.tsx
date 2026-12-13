'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { CalendarDays, X } from 'lucide-react';
import { ITINERARY_STEPS } from '@/data/itinerary';

const COPY = {
  vi: { title: 'Lộ trình chi tiết', duration: '7h30 – 11h30 · Hành trình 4 tiếng trải nghiệm', cta: 'Liên hệ đặt lịch', close: 'Đóng lộ trình' },
  en: { title: 'Detailed itinerary', duration: '7:30 – 11:30 · A 4-hour experience', cta: 'Book this experience', close: 'Close itinerary' },
};

interface ItineraryModalProps {
  open: boolean;
  lang: 'vi' | 'en';
  onClose: () => void;
  onBook: () => void;
}

export default function ItineraryModal({ open, lang, onClose, onBook }: ItineraryModalProps) {
  const t = COPY[lang];
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-black/70 px-4 py-8 backdrop-blur-sm">
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="itinerary-title"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
        className="relative my-auto w-full max-w-[1400px] rounded-3xl border border-amber-200 bg-white p-6 shadow-2xl md:p-10"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t.close}
          className="absolute right-4 top-4 z-20 rounded-full bg-stone-100 p-2 text-stone-500 transition-colors hover:bg-red-100 hover:text-red-600 md:right-6 md:top-6"
        >
          <X className="h-6 w-6" />
        </button>

        <div className="relative z-10 mb-8 text-center">
          <h3
            id="itinerary-title"
            className="inline-block rounded-full border-2 border-emerald-500/40 bg-emerald-500/10 px-10 py-3 text-3xl font-bold uppercase text-emerald-800 md:text-4xl"
          >
            {t.title}
          </h3>
          <p className="mt-4 text-lg font-bold text-amber-800">🕒 {t.duration}</p>
        </div>

        <div className="relative mt-12 grid grid-cols-1 gap-6 lg:grid-cols-5">
          <div className="absolute left-[10%] right-[10%] top-[16px] z-0 hidden h-[3px] rounded-full bg-stone-200 lg:block" />
          {ITINERARY_STEPS.map((step, idx) => (
            <div key={idx} className="group relative flex flex-col pt-10 lg:pt-0">
              <div className="mt-5 flex h-full flex-col rounded-2xl border border-stone-200 bg-white shadow-md transition-all hover:-translate-y-2 hover:shadow-xl">
                <div className={`${step.headerColor} relative flex flex-col items-center justify-center gap-1 rounded-t-2xl p-4`}>
                  <div className="absolute -top-7 left-1/2 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full border-[5px] border-white bg-[inherit] shadow-sm">
                    {step.icon}
                  </div>
                  <span className="mt-4 text-xl font-black text-white">{step.time}</span>
                </div>
                <div className={`${step.color} flex flex-1 flex-col gap-3 rounded-b-2xl p-6`}>
                  <h4 className="text-center text-xl font-bold text-stone-900">{step.title}</h4>
                  <div className="mx-auto h-1 w-12 rounded-full bg-black/10" />
                  <p className="mt-2 text-justify text-base leading-relaxed text-stone-700">• {step.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="relative z-10 mb-2 mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => {
              onClose();
              onBook();
            }}
            className="flex items-center gap-3 rounded-full px-10 py-4 text-lg font-bold text-stone-950 shadow-xl transition-all hover:-translate-y-1 hover:shadow-2xl"
            style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}
          >
            <CalendarDays className="h-6 w-6" />
            {t.cta}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
