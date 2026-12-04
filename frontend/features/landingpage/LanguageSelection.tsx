'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { useProgress } from '@/context/ProgressContext';
import { motion } from 'motion/react';
import Navbar from '@/components/Navbar';
import dynamic from 'next/dynamic';
import VillageMapButton from '@/components/VillageMapButton';
import PosterCarousel from '@/components/PosterCarousel';

import { villages } from '@/data/villages';
import {
    VILLAGE_POSTERS,
} from '@/data/villageDisplay';

import {
    Compass,
    ChevronRight,
    ArrowRight,
    Scroll,
    Palette,
    Gift,
    CheckCircle2,
    BookOpen,
} from 'lucide-react';

const VillageVRTour = dynamic(
    () => import('@/components/VillageVRTour'),
    {
        ssr: false,
    }
);

export default function LanguageSelection() {
    const router = useRouter();

    const { language } = useLanguage();

    const {
        completedVillages,
    } = useProgress();

    const [activeVR, setActiveVR] = useState<string | null>(null);

    const currentLang = language || 'vi';
    const langKey = currentLang === 'en' || currentLang === 'ja' ? 'en' : 'vi';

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
            cta_primary: 'Khám Phá Làng Nghề',
            cta_heritage: 'Câu Chuyện Di Sản Huế',
            hero_stats: `${villages.length} làng nghề · Hàng trăm năm lịch sử · Trải nghiệm 360° tại từng làng · Quà lưu niệm đổi voucher`,

            section_villages_title:
                `Khám Phá ${villages.length} Làng Nghề Truyền Thống`,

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

            pillar_title:
                'Trải Nghiệm Văn Hóa Khác Biệt',

            pillar_subtitle:
                'Sự kết hợp giữa công nghệ hiện đại và chiều sâu di sản Cố đô',

            pillar_1_title:
                'Tự Tay Làm Nghề Thủ Công',

            pillar_1_desc:
                'Tương tác mô phỏng từng công đoạn: tô màu tranh Sình, gấp hoa giấy, se hương trầm ngay trên màn hình.',

            pillar_2_title:
                'Dạo Phố 360° Như Thực Địa',

            pillar_2_desc:
                'Hệ thống Street View giúp bạn lướt qua các ngõ phố Cố đô, xem radar camera và nhảy điểm trên bản đồ.',

            pillar_3_title:
                'Hỏi Đáp & Nhận Quà Thật',

            pillar_3_desc:
                'Tham gia câu đố văn hóa sau mỗi làng nghề để nhận mã giảm giá lưu niệm, homestay và ẩm thực tại Huế.',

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
            cta_primary: 'Explore Craft Villages',
            cta_heritage: 'Hue Heritage Stories',
            hero_stats: `${villages.length} craft villages · Centuries of history · 360° experiences · Souvenirs for vouchers`,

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

            pillar_title:
                'A Truly Immersive Cultural Journey',

            pillar_subtitle:
                'A combination of modern technology and the cultural depth of Imperial Hue',

            pillar_1_title:
                'Hands-on Virtual Crafting',

            pillar_1_desc:
                'Simulate authentic crafting steps: block-printing Sinh paintings, folding paper flowers, and rolling incense.',

            pillar_2_title:
                'Authentic 360° Street View',

            pillar_2_desc:
                'Walk through the streets of Hue with dynamic camera vision and interactive waypoint pins.',

            pillar_3_title:
                'Quizzes & Real Rewards',

            pillar_3_desc:
                'Complete cultural quizzes to earn vouchers for local homestays, dining and travel experiences.',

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
            cta_primary: '工芸村を探す',
            cta_heritage: 'フエの文化遺産を知る',
            hero_stats: `${villages.length}の工芸村 · 数百年の歴史 · 各村で楽しむ360°体験 · お土産をクーポンに交換`,
            section_villages_title: `${villages.length}つの伝統工芸村を巡る`,
            btn_start: '工芸村を体験する',
            btn_revisit: '村をもう一度見る',
            btn_360: '360°体験',
            btn_detail: '歴史と職人について',
            completed_badge: '達成済み',
            pillar_title: '文化に深くふれる旅',
            pillar_subtitle: '最新テクノロジーと古都フエの豊かな文化遺産が出会う体験',
            pillar_1_title: '伝統工芸を体験',
            pillar_1_desc:
                'シン民画の彩色、紙の花づくり、お香づくりなど、伝統工芸の工程を画面上で体験できます。',
            pillar_2_title: '360°でフエの街を散策',
            pillar_2_desc:
                'ストリートビューで古都の路地を歩き、カメラレーダーや地図上のスポットを使って自由に巡れます。',
            pillar_3_title: 'クイズに挑戦して特典を獲得',
            pillar_3_desc:
                '文化クイズに挑戦して、フエの宿泊施設や飲食店、お土産に使えるクーポンを手に入れましょう。',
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
            cta_primary: 'Khám Phá Làng Nghề',
            cta_heritage: 'Câu Chuyện Di Sản Huế',
            hero_stats: `${villages.length} làng nghề · Hàng trăm năm lịch sử · Trải nghiệm 360° tại từng làng · Quà lưu niệm đổi voucher`,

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

            pillar_title:
                'Trải Nghiệm Nổi Bật',

            pillar_subtitle:
                'Công nghệ hiện đại kết hợp với di sản văn hóa Huế',

            pillar_1_title:
                'Thực Hành Nghề Thủ Công',

            pillar_1_desc:
                'Tương tác vẽ tranh, làm hoa giấy và làm hương trực quan trên màn hình.',

            pillar_2_title:
                'Xem Phố 360° Toàn Cảnh',

            pillar_2_desc:
                'Dạo quanh các góc phố Huế bằng góc nhìn 360 độ bao quát.',

            pillar_3_title:
                'Thử Thách Nhận Quà',

            pillar_3_desc:
                'Trả lời câu hỏi để nhận những phần quà du lịch ý nghĩa.',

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

            <div
                aria-hidden="true"
                className="fixed inset-0 pointer-events-none z-0"
            >
                <div
                    className="absolute inset-0 opacity-20 bg-cover bg-center mix-blend-luminosity scale-105 transition-transform duration-1000"
                    style={{
                        backgroundImage:
                            `url('https://images.unsplash.com/photo-1705823637026-92c0ef6d6222?w=1800&h=1000&fit=crop&auto=format')`,
                    }}
                />

                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-amber-600/15 via-red-950/20 to-transparent blur-3xl" />

                <div className="absolute bottom-0 inset-x-0 h-[400px] bg-gradient-to-t from-black via-black/80 to-transparent" />
            </div>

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
                            className="font-hero-body mb-8 max-w-2xl text-base leading-[1.65] text-stone-300 sm:text-lg"
                        >
                            {copy.hero_subtitle}
                        </p>

                        {/* CTA */}

                        <div className="mb-10 flex w-full flex-wrap items-center gap-4 sm:w-auto">

                            <button
                                onClick={() =>
                                    document
                                        .getElementById('villages')
                                        ?.scrollIntoView({
                                            behavior: 'smooth',
                                        })
                                }
                                aria-label={`Khám phá ${villages.length} làng nghề truyền thống`}
                                className="font-hero-ui group relative flex cursor-pointer items-center gap-2.5 rounded-2xl border border-amber-300/60 bg-gradient-to-r from-amber-500 to-amber-600 px-6 py-3.5 text-sm font-semibold text-stone-950 shadow-xl shadow-amber-500/25 transition-all hover:from-amber-400 hover:to-amber-500 hover:scale-105 active:scale-95"
                            >
                                <span>{copy.cta_primary}</span>

                                <ArrowRight
                                    aria-hidden="true"
                                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                                />
                            </button>

                            <button
                                onClick={() =>
                                    document
                                        .getElementById(
                                            'heritage'
                                        )
                                        ?.scrollIntoView({
                                            behavior: 'smooth',
                                        })
                                }
                                aria-label={copy.cta_heritage}
                                className="font-hero-ui flex cursor-pointer items-center gap-2 rounded-2xl border border-white/20 bg-stone-900/80 px-6 py-3.5 text-sm font-semibold text-white shadow-lg backdrop-blur-md transition-all hover:border-amber-400/60 hover:bg-stone-800"
                            >
                                <span>{copy.cta_heritage}</span>
                                <ChevronRight aria-hidden="true" className="h-4 w-4 text-stone-400" />
                            </button>

                        </div>

                        {/* STATS */}

                        <div className="font-hero-ui w-full border-t border-white/10 pt-5 text-[13px] font-medium leading-relaxed text-amber-100/90 sm:text-sm">
                            {copy.hero_stats}
                        </div>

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

                {/* ==========================================
                    VILLAGE POSTERS
                ========================================== */}

                <section id="villages" className="mt-28 scroll-mt-24">
                    <header className="mb-7">
                        <h2 className="font-geist-serif text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                            {copy.section_villages_title}
                        </h2>
                    </header>

                    <div className="grid grid-cols-1 min-[640px]:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                        {villages.map((village, index) => {
                            const isCompleted = (completedVillages || []).includes(village.id);
                            const imgUrl = VILLAGE_POSTERS[village.id] || village.image;

                            return (
                                <motion.article
                                    key={village.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{ duration: 0.45, delay: 0.04 * (index % 3) }}
                                    className="overflow-hidden rounded-2xl border border-amber-900/15 bg-[#fbf5e8] shadow-lg"
                                >
                                    <button
                                        type="button"
                                        onClick={() => router.push(`/village/${village.id}`)}
                                        aria-label={`Open details for ${village.name[langKey]}`}
                                        className="block w-full aspect-[3/4] overflow-hidden bg-[#eee1c5] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-amber-500"
                                    >
                                        <img
                                            src={imgUrl}
                                            alt={village.name[langKey]}
                                            className="h-full w-full object-cover object-center"
                                        />
                                    </button>

                                    <div className="flex h-16 items-center justify-center gap-3 border-t border-amber-900/15 px-3">
                                        <button
                                            type="button"
                                            onClick={() => router.push(`/village/${village.id}`)}
                                            title={copy.btn_detail}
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
                                            onClick={() => setActiveVR(village.id)}
                                            title={copy.btn_360}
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
                                </motion.article>
                            );
                        })}
                    </div>
                </section>

                {/* ==========================================
                    EXPERIENCE PILLARS
                ========================================== */}

                <section
                    id="heritage"
                    role="region"
                    aria-label="Các trụ cột trải nghiệm cốt lõi"
                    className="mt-28 py-12 px-6 sm:px-10 rounded-3xl bg-gradient-to-b from-stone-900/90 to-stone-950 border border-white/10 shadow-2xl relative overflow-hidden"
                >

                    <div
                        aria-hidden="true"
                        className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"
                    />

                    <div className="text-center max-w-2xl mx-auto mb-12">

                        <h2
                            className="font-geist-serif text-2xl sm:text-3xl font-bold text-white mb-3"
                        >
                            {copy.pillar_title}
                        </h2>

                        <p className="font-cormorant-copy text-sm sm:text-base text-stone-400">
                            {copy.pillar_subtitle}
                        </p>

                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                        {/* PILLAR 1 */}

                        <div className="p-6 rounded-2xl bg-stone-800/50 border border-white/10 hover:border-amber-400/40 transition-all flex flex-col items-start">

                            <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-300 mb-4">

                                <Palette
                                    aria-hidden="true"
                                    className="w-6 h-6"
                                />

                            </div>

                            <h3 className="text-base font-bold text-white mb-2">
                                {copy.pillar_1_title}
                            </h3>

                            <p className="font-cormorant-copy text-sm text-stone-300 leading-relaxed">
                                {copy.pillar_1_desc}
                            </p>

                        </div>

                        {/* PILLAR 2 */}

                        <div className="p-6 rounded-2xl bg-stone-800/50 border border-white/10 hover:border-sky-400/40 transition-all flex flex-col items-start">

                            <div className="w-12 h-12 rounded-xl bg-sky-500/20 border border-sky-400/30 flex items-center justify-center text-sky-300 mb-4">

                                <Compass
                                    aria-hidden="true"
                                    className="w-6 h-6"
                                />

                            </div>

                            <h3 className="text-base font-bold text-white mb-2">
                                {copy.pillar_2_title}
                            </h3>

                            <p className="font-cormorant-copy text-sm text-stone-300 leading-relaxed">
                                {copy.pillar_2_desc}
                            </p>

                        </div>

                        {/* PILLAR 3 */}

                        <div className="p-6 rounded-2xl bg-stone-800/50 border border-white/10 hover:border-emerald-400/40 transition-all flex flex-col items-start">

                            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300 mb-4">

                                <Gift
                                    aria-hidden="true"
                                    className="w-6 h-6"
                                />

                            </div>

                            <h3 className="text-base font-bold text-white mb-2">
                                {copy.pillar_3_title}
                            </h3>

                            <p className="font-cormorant-copy text-sm text-stone-300 leading-relaxed">
                                {copy.pillar_3_desc}
                            </p>

                        </div>

                    </div>

                </section>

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

            <footer
                role="contentinfo"
                aria-label="Chân trang di sản Huế"
                className="relative z-10 border-t border-white/10 bg-black/60 py-10 px-4 sm:px-6"
            >

                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">

                    <div className="flex items-center gap-3">

                        <div className="w-8 h-8 rounded-lg bg-amber-600/30 border border-amber-500/40 flex items-center justify-center text-amber-300">

                            <Scroll
                                aria-hidden="true"
                                className="w-4 h-4"
                            />

                        </div>

                        <div>

                            <p className="text-xs font-bold text-white tracking-wider uppercase">
                                TOUR HUẾ • DI SẢN CỐ ĐÔ
                            </p>

                            <p className="text-[10px] text-stone-400">
                                {copy.footer_text}
                            </p>

                        </div>

                    </div>

                    <div className="flex items-center gap-4 text-xs text-stone-300">

                        <button
                            onClick={() =>
                                router.push('/map')
                            }
                            aria-label="Đi đến bản đồ 360 độ"
                            className="hover:text-amber-300 transition-colors flex items-center gap-1 cursor-pointer"
                        >
                            <Compass
                                aria-hidden="true"
                                className="w-3.5 h-3.5 text-amber-400"
                            />

                            <span>
                                Bản Đồ 360°
                            </span>

                        </button>

                        <span>•</span>

                        <button
                            onClick={() =>
                                document
                                    .getElementById(
                                        'villages'
                                    )
                                    ?.scrollIntoView({
                                        behavior: 'smooth',
                                    })
                            }
                            aria-label={`Xem danh sách ${villages.length} làng nghề`}
                            className="hover:text-amber-300 transition-colors cursor-pointer"
                        >
                            {villages.length} Làng Nghề
                        </button>

                        <span>•</span>

                        <button
                            onClick={() =>
                                router.push('/rewards')
                            }
                            aria-label="Xem trang phần thưởng và voucher"
                            className="hover:text-amber-300 transition-colors cursor-pointer"
                        >
                            Phần Thưởng
                        </button>

                    </div>

                </div>

            </footer>

        </div>
    );
}