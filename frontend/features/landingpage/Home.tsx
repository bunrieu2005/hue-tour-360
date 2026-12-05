'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AnimatePresence } from 'motion/react';
import { useLanguage } from '@/context/LanguageContext';
import { villages } from '@/data/villages';
import { VILLAGE_METADATA } from '@/data/villageDisplay';
import Navbar from '@/components/Navbar';
import SiteBackground from '@/components/SiteBackground';
import VillagePosterGrid from '@/components/VillagePosterGrid';
import dynamic from 'next/dynamic';
import { Compass, Search } from 'lucide-react';
import { useProgress } from '@/context/ProgressContext';
import VillageQuickView from '@/components/VillageQuickView';

const VillageVRTour = dynamic(() => import('@/components/VillageVRTour'), {
    ssr: false
});

export default function Home() {
    const router = useRouter();
    const { language } = useLanguage();
    const { completedVillages } = useProgress();
    const searchParams = useSearchParams();

    const [selectedCategory, setSelectedCategory] = useState<'all' | 'unesco' | 'folk'>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [activeVR, setActiveVR] = useState<string | null>(null);
    const [quickViewVillage, setQuickViewVillage] = useState<string | null>(null);
    const returnFocusRef = useRef<HTMLElement | null>(null);

    const currentLang = language === 'ja' ? 'en' : language || 'vi';

    const filteredVillages = useMemo(() => {
        return villages.filter((v) => {
            const meta = VILLAGE_METADATA[v.id];
            const matchesCategory = selectedCategory === 'all' ? true : meta?.category === selectedCategory;
            const q = searchQuery.toLowerCase().trim();
            const langKey = currentLang === 'sign' ? 'vi' : currentLang;
            const name = v.name[langKey]?.toLowerCase() || '';
            const desc = v.description[langKey]?.toLowerCase() || '';
            const artisanName = v.artisan.name?.toLowerCase() || '';
            const matchesSearch = q === '' || name.includes(q) || desc.includes(q) || artisanName.includes(q);
            return matchesCategory && matchesSearch;
        });
    }, [selectedCategory, searchQuery, currentLang]);

    const t = {
        vi: {
            eyebrow: 'Bản Đồ Hành Trình Di Sản Cố Đô Huế',
            title: 'Khám Phá Các Làng Nghề Truyền Thống',
            subtitle: 'Hành trình tương tác số qua hơn 400 năm vàng son xứ Huế. Trực tiếp thực hành tay nghề, trò chuyện cùng các nghệ nhân và mở khóa Voucher.',
            btn_map: 'Trải nghiệm 360° ',
            btn_rewards: 'Voucher',
            progress_label: 'Tiến độ khám phá di sản',
            completed_count: 'đã hoàn thành',
            tab_all: `Tất cả (${villages.length})`,
            tab_unesco: 'Di sản UNESCO',
            tab_folk: 'Dân Gian Xứ Huế',
            search_placeholder: 'Tìm tên làng nghề, nghệ nhân hoặc sản phẩm...',
            btn_start: 'Tìm hiểu làng nghề',
            btn_revisit: 'Xem lại làng nghề',
            btn_detail: 'Tìm hiểu lịch sử & nghệ nhân',
            activity_done: 'Đã thực hành',
            completed_badge: 'Đã Hoàn Thành',
            quote_title: 'Tiếng Lòng Người Giữ Lửa Di Sản',
            quote_artisan: 'Nghệ nhân Phan Thị Tuyết • 45 năm gắn bó với Hoa giấy Thanh Tiên',
            quote_content: '“Làm hoa giấy cần cả tâm và khéo. Từng cánh hoa là một lời chúc cho gia chủ. Khi nhà ai đó đặt hoa Thanh Tiên trên bàn thờ đón Tết, tôi cảm thấy nghề của mình có ý nghĩa thiêng liêng lắm. Chúng tôi gìn giữ nghề không chỉ để sống, mà để linh hồn của Huế không bao giờ phai nhạt.”',
        },
        en: {
            eyebrow: 'Imperial Hue Heritage Journey Map',
            title: `Explore ${villages.length} Traditional Craft Villages`,
            subtitle: 'A digital interactive voyage through 400 years of Hue craftmanship. Practice ancestral techniques, listen to master artisans, and unlock exclusive local rewards.',
            btn_map: 'Walk in 360° Street View',
            btn_rewards: 'Royal Voucher Treasury',
            progress_label: 'Heritage Exploration Progress',
            completed_count: 'completed',
            tab_all: `All (${villages.length})`,
            tab_unesco: 'UNESCO Heritage',
            tab_folk: 'Folk Traditions',
            search_placeholder: 'Search village, master artisan, or craft...',
            btn_start: 'Begin Craft Experience',
            btn_revisit: 'Revisit Village',
            btn_detail: 'View History & Master Artisan',
            activity_done: 'Practiced',
            completed_badge: 'Completed',
            quote_title: 'Wisdom of Heritage Keepers',
            quote_artisan: 'Master Artisan Phan Thi Tuyet • 45 years devoted to Thanh Tien Paper Flowers',
            quote_content: '“Making paper flowers requires both heart and dedication. Each petal is a blessing for the household. When someone places our flowers on their altar for Tet, I feel our craft has a sacred purpose. We preserve this art so that the soul of Hue never fades away.”',
        },
        sign: {
            eyebrow: `Bản Đồ ${villages.length} Làng Nghề Cố Đô 🏘️`,
            title: `Khám Phá ${villages.length} Làng Nghề Huế`,
            subtitle: 'Thực hành các nghề thủ công truyền thống qua thực tế ảo, học cùng nghệ nhân và nhận phần thưởng quà tặng!',
            btn_map: 'Xem 360° VR 🧭    ',
            btn_rewards: 'Xem Phần Thưởng 🎁',
            progress_label: 'Tiến độ hành trình 📊',
            completed_count: 'đã hoàn thành ✅',
            tab_all: `Tất cả (${villages.length})`,
            tab_unesco: 'UNESCO 🏆',
            tab_folk: 'Dân Gian 🌸',
            search_placeholder: 'Tìm kiếm làng nghề...',
            btn_start: 'Bắt đầu làm nghề ▶️',
            btn_revisit: 'Xem lại 🔄',
            btn_detail: 'Xem lịch sử 📜',
            activity_done: 'Đã làm xong ✅',
            completed_badge: 'Đã hoàn thành ✅',
            quote_title: 'Lời nhắn gửi từ Nghệ nhân',
            quote_artisan: 'Nghệ nhân Phan Thị Tuyết • Hoa giấy Thanh Tiên',
            quote_content: '“Làm hoa giấy cần cả tâm và khéo. Từng cánh hoa là một lời chúc may mắn cho gia chủ khi đón Tết xứ Huế.”',
        },
    };

    const copy = t[currentLang];

    useEffect(() => {
        const slug = searchParams.get('village');
        if (!slug) {
            setQuickViewVillage(null);
            return;
        }
        const exists = villages.some((village) => village.id === slug);
        setQuickViewVillage(exists ? slug : null);
    }, [searchParams]);

    const openQuickView = (villageId: string, trigger: HTMLButtonElement) => {
        returnFocusRef.current = trigger;
        router.push(`/home?village=${encodeURIComponent(villageId)}`, { scroll: false });
    };

    const closeQuickView = () => {
        router.replace('/home', { scroll: false });
    };

    return (
        <div
            className="relative min-h-screen bg-[#0E0602] text-white selection:bg-amber-500 selection:text-stone-950 overflow-x-hidden"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
            <Navbar currentPage="home" />

            <SiteBackground />

            <main role="main" aria-label="Nội dung chính trang khám phá làng nghề" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-28 sm:pt-32 pb-24">
                {/* TABS & SEARCH */}
                <div role="region" aria-label="Bộ lọc làng nghề" className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
                    <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-stone-950/90 border border-white/10 overflow-x-auto max-w-full">
                        {[{ key: 'all', label: copy.tab_all }, { key: 'unesco', label: copy.tab_unesco }, { key: 'folk', label: copy.tab_folk }].map((tab) => (
                            <button
                                key={tab.key}
                                onClick={() => setSelectedCategory(tab.key as any)}
                                aria-pressed={selectedCategory === tab.key}
                                aria-label={`Lọc theo danh mục ${tab.label}`}
                                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${selectedCategory === tab.key ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 shadow-md shadow-amber-500/20' : 'text-stone-400 hover:text-white hover:bg-white/5'}`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                    <div className="relative w-full md:w-80">
                        <Search aria-hidden="true" className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <label htmlFor="search-village" className="sr-only">Tìm kiếm làng nghề</label>
                        <input id="search-village" type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder={copy.search_placeholder} className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-stone-950/90 border border-white/10 text-white placeholder:text-stone-500 text-xs focus:outline-none focus:border-amber-500/60 transition-all" />
                    </div>
                </div>

                {/* CARDS LIST */}
                {filteredVillages.length === 0 ? (
                    <div role="status" className="rounded-3xl border border-white/10 bg-stone-950/60 p-12 text-center my-8">
                        <Compass aria-hidden="true" className="w-12 h-12 text-stone-500 mx-auto mb-4" />
                        <p className="text-stone-300 text-lg">Không tìm thấy làng nghề.</p>
                    </div>
                ) : (
                    <VillagePosterGrid
                        villages={filteredVillages}
                        language={currentLang}
                        completedVillages={completedVillages}
                        onVillageClick={(villageId) => router.push(`/village/${villageId}`)}
                        onVRClick={(villageId) => setActiveVR(villageId)}
                        onPosterClick={openQuickView}
                        showActions={false}
                    />
                )}

                {/* CỬA SỔ POPUP VR360 */}
                {activeVR && (
                    <div role="dialog" aria-label="Trình phát tham quan thực tế ảo VR 360 độ" className="fixed inset-0 z-[9999] bg-black w-screen h-screen flex items-center justify-center">
                        <button onClick={() => setActiveVR(null)} aria-label="Đóng cửa sổ VR 360" className="absolute top-6 right-6 bg-red-600/80 text-white px-4 py-2 rounded-lg font-bold hover:bg-red-700 z-50 backdrop-blur-sm cursor-pointer">
                            Đóng X
                        </button>
                        <div className="w-full h-full">
                            <VillageVRTour />
                        </div>
                    </div>
                )}

                {/* CỬA SỔ POPUP QUICK VIEW */}
                <AnimatePresence>
                    {quickViewVillage && (() => {
                        const village = villages.find((item) => item.id === quickViewVillage);
                        if (!village) return null;
                        return (
                            <VillageQuickView
                                key={village.id}
                                village={village}
                                language={currentLang}
                                completed={completedVillages.includes(village.id)}
                                onClose={closeQuickView}
                                onDetail={(villageId) => router.push(`/village/${villageId}`)}
                                onVR={(villageId) => setActiveVR(villageId)}
                                returnFocusRef={returnFocusRef}
                            />
                        );
                    })()}
                </AnimatePresence>
            </main>
        </div>
    );
}