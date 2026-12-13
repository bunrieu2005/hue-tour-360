'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useProgress } from '@/context/ProgressContext';
import { motion } from 'motion/react';
import Navbar from '@/components/Navbar';
import NenSection from './nen/NenSection';
import { NEN_TRANG_CHU } from './nen/nenTrangChu';
import dynamic from 'next/dynamic';
import PosterCarousel from '@/components/PosterCarousel';
import VillagePosterGrid from '@/components/VillagePosterGrid';
import HeroVongXoay from './hero-vong-xoay/HeroVongXoay';
import ViSaoChonHueCraft from './vi-sao-chon-huecraft/ViSaoChonHueCraft';
import FooterHueCraft from './footer/FooterHueCraft';
import DuongNganCach from './DuongNganCach';

import { villages } from '@/data/villages';

const VillageVRTour = dynamic(
    () => import('@/components/VillageVRTour'),
    {
        ssr: false,
    }
);

export default function LanguageSelection() {
    const { language } = useLanguage();

    const {
        completedVillages,
    } = useProgress();

    const [activeVR, setActiveVR] = useState<string | null>(null);

    const currentLang = language || 'vi';

    /**
     * ==========================================
     * LANGUAGE CONTENT
     * ==========================================
     */

    const t = {
        vi: {
            hero_badge: 'Khám Phá Làng Nghề Truyền Thống Huế',
            hero_title_top: 'Về Miền',
            hero_title_script: 'Làng Nghề',
            hero_title_bottom: 'Giữa Lòng Cố Đô',
            hero_subtitle:
                'Mỗi làng nghề là một câu chuyện, một nếp sống được nghệ nhân gìn giữ qua bao thế hệ. HueCraft đưa bạn bước vào từng không gian ấy — qua trải nghiệm 360° sống động như đang có mặt tại xưởng nghề.',

            section_villages_title:
                'Khám Phá Các Làng Nghề Truyền Thống',

            btn_start:
                'Tìm hiểu làng nghề',

            btn_revisit:
                'Xem lại làng nghề',

            btn_360:
                'Trải nghiệm 360°',

            btn_detail:
                'Tìm hiểu lịch sử & nghệ nhân',

            completed_badge:
                'Đã Hoàn Thành',

            footer_text:
                'Dự án số hóa Di sản Văn hóa phi vật thể Cố đô Huế • Bảo tồn & Phát huy truyền thống Việt Nam',
        },

        en: {
            hero_badge: 'Discover Hue’s Traditional Craft Villages',
            hero_title_top: 'Into the',
            hero_title_script: 'Craft Villages',
            hero_title_bottom: 'of the Ancient Capital',
            hero_subtitle:
                'Every village holds a story and a way of life preserved by artisans across generations. HueCraft invites you into these spaces through vivid 360° experiences that bring you right into the workshop.',

            section_villages_title:
                `Explore ${villages.length} Traditional Craft Villages`,

            btn_start:
                'Begin Craft Experience',

            btn_revisit:
                'Revisit Village',

            btn_360:
                'Experience 360°',

            btn_detail:
                'View History & Master Artisan',

            completed_badge:
                'Completed',

            footer_text:
                'Hue Cultural Heritage Digital Preservation Project • Preserving & Celebrating Vietnamese Tradition',
        },

        ja: {
            hero_badge: 'フエの伝統工芸村を訪ねて',
            hero_title_top: '古都の',
            hero_title_script: '工芸村を巡る',
            hero_title_bottom: 'フエの文化を体験',
            hero_subtitle:
                '一つひとつの工芸村には、職人たちが何世代にもわたって守り続けてきた物語と暮らしがあります。HueCraftの臨場感あふれる360°体験で、工房を訪れたようなひとときをお楽しみください。',
            section_villages_title: `${villages.length}つの伝統工芸村を巡る`,
            btn_start: '工芸村を体験する',
            btn_revisit: '村をもう一度見る',
            btn_360: '360°体験',
            btn_detail: '歴史と職人について',
            completed_badge: '達成済み',
            footer_text:
                'フエ古都の無形文化遺産デジタル保存プロジェクト • ベトナムの伝統を守り、未来へつなぐ',
        },

        sign: {
            hero_badge: 'Khám Phá Làng Nghề Truyền Thống Huế',
            hero_title_top: 'Về Miền',
            hero_title_script: 'Làng Nghề',
            hero_title_bottom: 'Giữa Lòng Cố Đô',
            hero_subtitle:
                'Mỗi làng nghề là một câu chuyện, một nếp sống được nghệ nhân gìn giữ qua bao thế hệ. HueCraft đưa bạn bước vào từng không gian ấy — qua trải nghiệm 360° sống động như đang có mặt tại xưởng nghề.',

            section_villages_title:
                `Khám Phá ${villages.length} Làng Nghề Huế`,

            btn_start:
                'Bắt đầu làm nghề',

            btn_revisit:
                'Xem lại',

            btn_360:
                'Trải nghiệm 360°',

            btn_detail:
                'Xem lịch sử',

            completed_badge:
                'Đã hoàn thành',

            footer_text:
                'Dự án Di sản Văn hóa Huế • Trải nghiệm số thân thiện và dễ tiếp cận',
        },
    };

    const copy = t[currentLang];

    return (
        <div
            className="relative min-h-screen bg-[#0E0602] text-white selection:bg-amber-500 selection:text-stone-950 overflow-x-hidden"
            style={{
                fontFamily: "'Cormorant Garamond', serif",
            }}
        >

            {/* ==========================================
                BACKGROUND
            ========================================== */}

            {/* Nền giờ chia theo từng phần: xem features/landingpage/nen/nenTrangChu.ts */}

            {/* ==========================================
                NAVBAR
            ========================================== */}

            <Navbar currentPage="landing" />

            {/* ==========================================
                MAIN
            ========================================== */}

            <main
                role="main"
                aria-label="Nội dung trang chủ giới thiệu di sản Huế"
                className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-28 sm:pt-32 pb-24"
            >

                {/* ==========================================
                    HERO
                ========================================== */}

                <NenSection nen={NEN_TRANG_CHU.dauTrang}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                    {/* HERO LEFT */}

                    <motion.div
                        initial={{
                            opacity: 0,
                            y: 30,
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                        }}
                        transition={{
                            duration: 0.8,
                        }}
                        className="font-lienxo-hero lg:col-span-7 flex flex-col items-start"
                    >

                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold tracking-wide mb-6 backdrop-blur-sm shadow-lg">

                            <span
                                aria-hidden="true"
                                className="w-2 h-2 rounded-full bg-amber-400 animate-ping"
                            />

                            <span>
                                {copy.hero_badge}
                            </span>

                        </div>

                        <h1 className="mb-6 flex w-full flex-col items-start font-hero-heading font-bold leading-[1.05] text-white">
                            <span className="whitespace-nowrap text-[clamp(2rem,6.6vw,4rem)]">
                                {copy.hero_title_top}
                            </span>
                            <span
                                className={`${currentLang === 'ja' ? 'font-hero-heading' : 'font-hero-script'} font-normal normal-case whitespace-nowrap bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-[clamp(3.2rem,10vw,6.1rem)] leading-[1.1] text-transparent`}
                                style={{
                                    fontFamily:
                                        currentLang === 'ja'
                                            ? 'var(--font-heading)'
                                            : 'var(--font-script)',
                                }}
                            >
                                {copy.hero_title_script}
                            </span>
                            <span className="whitespace-nowrap text-[clamp(2rem,6.6vw,4rem)]">
                                {copy.hero_title_bottom}
                            </span>
                        </h1>

                        <p
                            className="font-hero-body max-w-2xl text-base leading-[1.65] text-stone-300 sm:text-lg"
                        >
                            {copy.hero_subtitle}
                        </p>
                    </motion.div>

                    {/* HERO RIGHT - POSTER CAROUSEL */}

                    <motion.div
                        initial={{
                            opacity: 0,
                            scale: 0.95,
                        }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                        }}
                        transition={{
                            duration: 0.8,
                            delay: 0.2,
                        }}
                        className="lg:col-span-5 relative"
                    >

                        <div
                            aria-hidden="true"
                            className="absolute -inset-1.5 rounded-3xl bg-gradient-to-r from-amber-500/40 via-red-600/30 to-amber-600/40 blur-xl opacity-70 animate-pulse"
                        />

                        <PosterCarousel
                            images={[
                                '/poster-home/poster1.png',
                                '/poster-home/poster2.png',
                                '/poster-home/poster3.png',
                                '/poster-home/poster4.png',
                            ]}
                        />
                    </motion.div>

                </div>
                </NenSection>

                {/* ==========================================
                    VILLAGE POSTERS
                ========================================== */}

                <NenSection nen={NEN_TRANG_CHU.langNghe} className="mt-28">
                <section id="villages" className="scroll-mt-24">
                    <header className="mb-10 flex items-center gap-4 sm:gap-6">
                        {/* gạch ngang trái */}
                        <span aria-hidden="true" className="flex flex-1 items-center gap-2">
                            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-500/40 to-amber-400/80" />
                        </span>

                        <h2 className="font-geist-serif shrink text-center text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                            {copy.section_villages_title}
                        </h2>

                        {/* gạch ngang phải */}
                        <span aria-hidden="true" className="flex flex-1 items-center gap-2">
                            <span className="h-px flex-1 bg-gradient-to-l from-transparent via-amber-500/40 to-amber-400/80" />
                        </span>
                    </header>

                    <VillagePosterGrid
                        villages={villages}
                        language={currentLang}
                        completedVillages={completedVillages}
                        onOpenVR={setActiveVR}
                    />
                </section>
                </NenSection>

                {/* ==========================================
                    VÒNG XOAY + VÌ SAO CHỌN HUECRAFT
                    Gộp thành một khung liền mạch: dải sản phẩm dưới
                    vòng xoay mờ dần vào nền giấy của phần "Vì sao chọn"
                ========================================== */}

                <DuongNganCach />

                <NenSection nen={NEN_TRANG_CHU.vongXoay}>
                    <div className="overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-black/50">
                        <HeroVongXoay language={currentLang} noiTiep />

                        <div id="heritage" className="scroll-mt-24">
                            <ViSaoChonHueCraft language={currentLang} noiTiep />
                        </div>
                    </div>
                </NenSection>

            </main>

            {/* ==========================================
                VR360 POPUP
            ========================================== */}

            {activeVR && (

                <div
                    role="dialog"
                    aria-label="Trình phát tham quan thực tế ảo VR 360 độ"
                    className="fixed inset-0 z-[9999] bg-black w-screen h-screen flex items-center justify-center"
                >

                    <button
                        onClick={() =>
                            setActiveVR(null)
                        }
                        aria-label="Đóng cửa sổ VR 360"
                        className="absolute top-6 right-6 bg-red-600/80 text-white px-4 py-2 rounded-lg font-bold hover:bg-red-700 z-50 backdrop-blur-sm cursor-pointer"
                    >
                        Đóng X
                    </button>

                    <div className="w-full h-full">
                        <VillageVRTour />
                    </div>

                </div>

            )}

            {/* ==========================================
                FOOTER
            ========================================== */}

            <FooterHueCraft language={currentLang} />

        </div>
    );
}