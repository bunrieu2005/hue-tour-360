'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PosterCarouselProps {
    images: string[];
}

const AUTOPLAY_DELAY = 4500;
const MANUAL_PAUSE = 7000;

export default function PosterCarousel({ images }: PosterCarouselProps) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [resumeAt, setResumeAt] = useState(0);
    const currentIndex = images.length ? activeIndex % images.length : 0;

    useEffect(() => {
        if (images.length < 2) return;

        const delay = Math.max(AUTOPLAY_DELAY, resumeAt - Date.now());
        const timeout = window.setTimeout(() => {
            setActiveIndex((index) => (index + 1) % images.length);
        }, delay);

        return () => window.clearTimeout(timeout);
    }, [activeIndex, images.length, resumeAt]);

    if (images.length === 0) return null;

    const showImage = (index: number) => {
        setActiveIndex((index + images.length) % images.length);
        setResumeAt(Date.now() + MANUAL_PAUSE);
    };

    return (
        <div className="relative h-[488px] overflow-hidden rounded-3xl border border-amber-400/40 bg-stone-900 shadow-2xl sm:h-[483px] lg:h-[501px]">
            <AnimatePresence mode="wait">
                <motion.img
                    key={`${images[currentIndex]}-${currentIndex}`}
                    src={images[currentIndex]}
                    alt={`Poster ${currentIndex + 1}`}
                    className="absolute inset-0 h-full w-full object-cover object-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6 }}
                />
            </AnimatePresence>

            {images.length > 1 && (
                <>
                    <button
                        type="button"
                        onClick={() => showImage(currentIndex - 1)}
                        aria-label="Poster trước"
                        className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/25 text-white/75 transition-colors hover:bg-black/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                        <ChevronLeft aria-hidden="true" className="h-6 w-6" />
                    </button>
                    <button
                        type="button"
                        onClick={() => showImage(currentIndex + 1)}
                        aria-label="Poster tiếp theo"
                        className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/25 text-white/75 transition-colors hover:bg-black/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                        <ChevronRight aria-hidden="true" className="h-6 w-6" />
                    </button>
                    <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
                        {images.map((image, index) => (
                            <button
                                key={`${image}-${index}`}
                                type="button"
                                onClick={() => showImage(index)}
                                aria-label={`Hiển thị poster ${index + 1}`}
                                aria-current={index === currentIndex}
                                className={`h-2.5 w-2.5 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/30 ${
                                    index === currentIndex
                                        ? 'bg-white'
                                        : 'bg-white/45 hover:bg-white/75'
                                }`}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}
