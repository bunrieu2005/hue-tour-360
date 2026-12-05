'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { BookOpen, CheckCircle2, Compass, MapPin, X } from 'lucide-react';
import VillageMapButton from '@/components/VillageMapButton';
import { VILLAGE_POSTERS } from '@/data/villageDisplay';
import type { Village } from '@/data/villages';

interface VillageQuickViewProps {
    village: Village;
    language?: 'vi' | 'en' | 'sign' | 'ja';
    completed?: boolean;
    onClose: () => void;
    onDetail: (villageId: string) => void;
    onVR: (villageId: string) => void;
    returnFocusRef?: React.RefObject<HTMLElement | null>;
}

export default function VillageQuickView({
    village,
    language = 'vi',
    completed = false,
    onClose,
    onDetail,
    onVR,
    returnFocusRef,
}: VillageQuickViewProps) {
    const dialogRef = useRef<HTMLDivElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);
    const langKey = language === 'sign' ? 'vi' : language === 'ja' ? 'en' : language;
    const poster = VILLAGE_POSTERS[village.id] || village.image;

    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const frame = window.requestAnimationFrame(() => closeRef.current?.focus());

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                onClose();
                return;
            }

            if (event.key !== 'Tab' || !dialogRef.current) return;
            const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(
                'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
            )).filter((element) => !element.hasAttribute('hidden'));
            if (focusable.length === 0) return;

            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => {
            window.cancelAnimationFrame(frame);
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = previousOverflow;
            window.requestAnimationFrame(() => returnFocusRef?.current?.focus());
        };
    }, [onClose, returnFocusRef]);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm sm:p-6"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <motion.div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-label={village.name[langKey]}
                initial={{ opacity: 0, scale: 0.96, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: 8 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="relative grid max-h-[92vh] w-full max-w-6xl overflow-y-auto rounded-3xl border border-amber-700/25 bg-[#fbf5e8] shadow-2xl lg:h-[85vh] lg:grid-cols-[minmax(0,1.08fr)_minmax(320px,0.92fr)] lg:overflow-hidden"
            >
                <button
                    ref={closeRef}
                    type="button"
                    onClick={onClose}
                    aria-label="Đóng cửa sổ chi tiết"
                    className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-amber-800/20 bg-[#fbf5e8]/95 text-stone-800 shadow-md transition-colors hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                >
                    <X className="h-5 w-5" aria-hidden="true" />
                </button>

                <div className="flex min-h-0 items-center justify-center bg-[#eee1c5] p-3 sm:p-5 lg:min-h-0 lg:p-6">
                    <img
                        src={poster}
                        alt={village.name[langKey]}
                        className="max-h-[56vh] w-full object-contain sm:max-h-[65vh] lg:max-h-[81vh]"
                    />
                </div>

                <div className="min-h-0 overflow-y-auto p-5 pt-12 sm:p-7 sm:pt-14 lg:p-8 lg:pt-16">
                    {village.mapImage && (
                        village.mapUrl ? (
                            <a
                                href={village.mapUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Mở bản đồ ${village.name[langKey]} trên Google Maps`}
                                className="block overflow-hidden rounded-2xl border border-amber-700/30 bg-white shadow-sm transition-transform hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                            >
                                <img
                                    src={village.mapImage}
                                    alt={`Bản đồ ${village.name[langKey]}`}
                                    className="h-auto max-h-72 w-full object-contain"
                                />
                            </a>
                        ) : (
                            <img
                                src={village.mapImage}
                                alt={`Bản đồ ${village.name[langKey]}`}
                                className="h-auto max-h-72 w-full rounded-2xl border border-amber-700/30 object-contain"
                            />
                        )
                    )}

                    {village.address && (
                        <div className="mt-4 flex items-start gap-2 text-sm font-semibold text-stone-700">
                            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                            <span>{village.address}</span>
                        </div>
                    )}

                    <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                        <button
                            type="button"
                            onClick={() => onDetail(village.id)}
                            className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-amber-500 px-3 py-2.5 text-sm font-bold text-stone-950 shadow-md shadow-amber-900/10 transition-colors hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                        >
                            {completed ? <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> : <BookOpen className="h-4 w-4" aria-hidden="true" />}
                            Tìm hiểu làng nghề
                        </button>
                        <button
                            type="button"
                            onClick={() => onVR(village.id)}
                            className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-amber-500 px-3 py-2.5 text-sm font-bold text-stone-950 shadow-md shadow-amber-900/10 transition-colors hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                        >
                            <Compass className="h-4 w-4" aria-hidden="true" />
                            Trải nghiệm 360°
                        </button>
                        <VillageMapButton
                            villageId={village.id}
                            villageName={village.name[langKey]}
                        />
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}
