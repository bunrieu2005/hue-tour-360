'use client';

import { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { X } from 'lucide-react';
import BookPortal from './BookPortal';
import s from './EditorialBook.module.css';

const VillageVRTour = dynamic(() => import('@/components/VillageVRTour'), {
  ssr: false,
  loading: () => <div className="flex h-full items-center justify-center text-[#FFF9EF]/60">…</div>,
});

/** Mở trải nghiệm VR360 hiện có (components/VillageVRTour) trong hộp thoại toàn màn hình. */
export default function VRDialog({ open, onClose, label, closeLabel }: { open: boolean; onClose: () => void; label: string; closeLabel: string }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      previous?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <BookPortal>
      <div role="dialog" aria-modal="true" aria-label={label} className="fixed inset-0 z-[9999] bg-black">
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className={`${s.fUi} absolute right-4 top-4 z-[10000] inline-flex min-h-11 items-center gap-2 border border-[#D4AA59]/60 bg-[#21150F]/80 px-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-[#FFF9EF] backdrop-blur transition hover:bg-[#21150F]`}
        >
          <X className="h-4 w-4" aria-hidden />
          {closeLabel}
        </button>
        <div className="h-full w-full">
          <VillageVRTour />
        </div>
      </div>
    </BookPortal>
  );
}
