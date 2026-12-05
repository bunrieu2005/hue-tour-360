'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { BookOpen, CheckCircle2, Compass } from 'lucide-react';
import VillageMapButton from '@/components/VillageMapButton';
import { VILLAGE_POSTERS } from '@/data/villageDisplay';
import type { Village } from '@/data/villages';

interface VillagePosterGridProps {
    villages: Village[];
    language?: 'vi' | 'en' | 'sign' | 'ja';
    completedVillages?: string[];
    onOpenVR?: (villageId: string) => void;
    onVRClick?: (villageId: string) => void;
    onVillageClick?: (villageId: string) => void;
    onPosterClick?: (villageId: string, trigger: HTMLButtonElement) => void;
    showActions?: boolean;
}

export default function VillagePosterGrid({
    villages,
    language = 'vi',
    completedVillages = [],
    onOpenVR,
    onVRClick,
    onVillageClick,
    onPosterClick,
    showActions = true,
}: VillagePosterGridProps) {
    const router = useRouter();
    const langKey = language === 'sign' ? 'vi' : language === 'ja' ? 'en' : language;
    const openVillage = (villageId: string) => {
        if (onVillageClick) onVillageClick(villageId);
        else router.push(`/village/${villageId}`);
    };

    return (
        <div className="grid grid-cols-1 min-[640px]:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {villages.map((village, index) => {
                const isCompleted = completedVillages.includes(village.id);
                const imgUrl = VILLAGE_POSTERS[village.id] || village.image;

                return (
                    <motion.article
                        key={village.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.45, delay: 0.04 * (index % 3) }}
                        className="overflow-hidden rounded-2xl border border-amber-900/15 bg-[#fbf5e8] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/70 hover:shadow-xl"
                    >
                        <button
                            type="button"
                            onClick={(e) => {
                                if (onPosterClick) onPosterClick(village.id, e.currentTarget);
                                else openVillage(village.id);
                            }}
                            aria-label={`Open details for ${village.name[langKey]}`}
                            className="block w-full aspect-[3/4] cursor-pointer overflow-hidden bg-[#eee1c5] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-amber-500"
                        >
                            <img
                                src={imgUrl}
                                alt={village.name[langKey]}
                                className="h-full w-full object-cover object-center"
                            />
                        </button>

                        {showActions && (
                            <div className="flex h-16 items-center justify-center gap-3 border-t border-amber-900/15 px-3">
                                <button
                                    type="button"
                                    onClick={() => openVillage(village.id)}
                                    title="Xem chi tiết làng nghề"
                                    aria-label={`View details for ${village.name[langKey]}`}
                                    className="flex h-10 w-10 items-center justify-center rounded-xl text-amber-700 transition-colors hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                                >
                                    {isCompleted ? (
                                        <CheckCircle2 aria-hidden="true" className="h-5 w-5" />
                                    ) : (
                                        <BookOpen aria-hidden="true" className="h-5 w-5" />
                                    )}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => (onOpenVR ?? onVRClick)?.(village.id)}
                                    title="Trải nghiệm 360°"
                                    aria-label={`Explore the 360-degree VR tour for ${village.name[langKey]}`}
                                    className="flex h-10 w-10 items-center justify-center rounded-xl text-amber-700 transition-colors hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                                >
                                    <Compass aria-hidden="true" className="h-5 w-5" />
                                </button>
                                <VillageMapButton
                                    villageId={village.id}
                                    villageName={village.name[langKey]}
                                    iconOnly
                                />
                            </div>
                        )}
                    </motion.article>
                );
            })}
        </div>
    );
}
