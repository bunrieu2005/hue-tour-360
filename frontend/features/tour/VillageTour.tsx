'use client';

import { ITINERARY_STEPS } from "@/data/itinerary";
import { useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { useProgress } from "@/context/ProgressContext";
import Navbar from "@/components/Navbar";
import SiteBackground from "@/components/SiteBackground";
import { villages } from "@/data/villages";
import { Button } from "@/components/ui/button";
import { X, Pause, Volume2, UserRound, BookOpen, Palette, CheckCircle2, Map, CalendarDays, ChevronDown, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import ExperienceTab from "./ExperienceTab";

type LangKey = "vi" | "en";

interface SceneConfig {
    bgStyle: React.CSSProperties;
    clothingColor: string;
    isFemale: boolean;
    greeting: Record<LangKey, string>;
    signGreeting: string;
    particles: string[];
    standingImageUrl?: string;
    audioUrl?: string;
    captions?: { time: number; text: string }[];
}

const SCENES: Record<string, SceneConfig> = {
    "sinh-painting": {
        bgStyle: { background: "linear-gradient(180deg, #120600 0%, #5A1500 45%, #B03008 80%, #D05010 100%)" },
        clothingColor: "#7A1800",
        isFemale: false,
        greeting: {
            vi: "Xin chào! Tôi là nghệ nhân Kỳ Hữu Phước — 72 tuổi, hơn 50 năm gắn bó với tranh dân gian Sình. Mỗi nét vẽ, mỗi màu sắc đều mang tâm hồn của người nghệ nhân. Tranh Sình không chỉ là hình vẽ mà còn là câu chuyện văn hóa ngàn năm của cha ông để lại.",
            en: "Hello! I am artisan Ky Huu Phuoc — 72 years old, devoted over 50 years to Sinh folk painting. Each stroke and colour carries the craftsman's soul. Sinh paintings are not mere images — they are thousand-year cultural stories from our ancestors.",
        },
        signGreeting: "👋 Xin chào!\n🎨 Nghệ nhân Kỳ Hữu Phước\n👴 72 tuổi • 50+ năm nghề\n🖌️ Tranh dân gian Sình\n📜 Di sản UNESCO 2021",
        standingImageUrl: "/tranhlangsinh-img/nghenhan-voice.png",
        audioUrl: "/voice/voiceLangsinhmp3.mp3",
        particles: ["🖌️", "📜", "✨", "🔴", "🖌️"],
        captions: [
            { time: 10, text: "Xin chào! Tôi là nghệ nhân Kỳ Hữu Phước, đã hơn năm mươi năm gắn bó với tranh làng Sình." },
            { time: 15, text: "Nghề này của cha ông để lại, có từ hàng trăm năm trước, gắn liền với vùng đất Lại Ân bên dòng sông Hương." },
            { time: 20, text: "Có những năm tháng khó khăn, nghề tranh tưởng chừng mai một." },
            { time: 25, text: "Nhưng tôi vẫn lặng lẽ giữ lấy từng bản khắc gỗ, như giữ lấy hồn cốt của tổ tiên." },
            { time: 30, text: "Mỗi nét vẽ, mỗi gam màu đều được làm thủ công, từ giấy dó đến màu tự nhiên." },
            { time: 35, text: "Ngày nay, khách phương xa tìm về ngày một nhiều." },
            { time: 40, text: "Tranh làng Sình lại có dịp sống dậy, mang theo câu chuyện văn hóa của một vùng đất cố đô." },
        ],
    },
    "thanh-tien-paper-flower": {
        bgStyle: { background: "linear-gradient(180deg, #0D160D 0%, #2E4A30 45%, #8A6A3A 100%)" },
        clothingColor: "#315A38",
        isFemale: false,
        greeting: { vi: "", en: "" },
        signGreeting: "",
        particles: [],
        standingImageUrl: "/hoagiaythanhtien-img/nghenhanvoice-hgtt.png",
        audioUrl: undefined,
        captions: undefined,
    },
    "thuy-xuan-incense": {
        bgStyle: { background: "linear-gradient(180deg, #1A0F12 0%, #5A2340 45%, #B05888 100%)" },
        clothingColor: "#8A3A64",
        isFemale: true,
        greeting: { vi: "", en: "" },
        signGreeting: "",
        particles: [],
        standingImageUrl: "/huongthuyxuan-img/nghenhanvoice-htx.png",
        audioUrl: undefined,
        captions: undefined,
    },
    "phuoc-tich-pottery": {
        bgStyle: { background: "linear-gradient(180deg, #0E120D 0%, #2E3B4A 45%, #6B7C8A 100%)" },
        clothingColor: "#4A5A6B",
        isFemale: false,
        greeting: { vi: "", en: "" },
        signGreeting: "",
        particles: [],
        standingImageUrl: "/gomphuoctich-img/nghenhanvoice-gpt.png",
        audioUrl: undefined,
        captions: undefined,
    },
    "a-luoi-weaving": {
        bgStyle: { background: "linear-gradient(180deg, #0D1416 0%, #2B4A5A 45%, #6A9CAB 100%)" },
        clothingColor: "#2B4A5A",
        isFemale: true,
        greeting: { vi: "", en: "" },
        signGreeting: "",
        particles: [],
        standingImageUrl: "/detaluoi-img/nghenhanvoice-aluoi.png",
        audioUrl: undefined,
        captions: undefined,
    },
};


// --- Utilities to fix Vietnamese diacritics spacing & mojibake issues in copied content ---
// Many sources introduce zero-width characters (ZWSP/ZWNJ/ZWJ/WJ) or soft hyphen, and even
// mojibake (UTF-8 bytes mis-decoded as Latin-1), leading to artifacts like "truy ền th ống",
// "Huê´", "Ã¡", "â€“", and replacement characters (�). We repair these before rendering.
const ZERO_WIDTH_RE = /[\u200B\u200C\u200D\u2060\u00AD]/g; // ZWSP, ZWNJ, ZWJ, WJ, SHY
const NBSP_RE = /\u00A0/g; // Non-breaking space → regular space
const REPLACEMENT_CHAR_RE = /\uFFFD/g; // � replacement char → drop

// Common mojibake punctuation map (UTF-8 read as Latin-1)
const MOJIBAKE_PUNCT_FIXES: [RegExp, string][] = [
    [/â€˜/g, "‘"],
    [/â€™/g, "’"],
    [/â€œ/g, "“"],
    [/â€�/g, "”"],
    [/â€“/g, "–"],
    [/â€”/g, "—"],
    [/â€¦/g, "…"],
    [/â„¢/g, "™"],
];

// Stray "Â " (C2 A0 NBSP) and similar sequences often appear; convert to space
const STRAY_CIRCUMFLEX_PREFIXES: [RegExp, string][] = [
    [/\u00C2\u00A0/g, " "], // "Â " → space
];

function looksLikeUtf8Latin1Mojibake(s: string): boolean {
    // Heuristic: presence of these sequences strongly hints mojibake
    return /(?:Ã.|Â.|â€|â€“|â€”|â€¦)/.test(s);
}

function repairMojibakeOnce(s: string): string {
    let out = s;
    // Punctuation fixes first
    for (const [re, ch] of MOJIBAKE_PUNCT_FIXES) out = out.replace(re, ch);
    for (const [re, rep] of STRAY_CIRCUMFLEX_PREFIXES) out = out.replace(re, rep);

    // Try decodeURIComponent(escape(...)) trick conservatively
    if (looksLikeUtf8Latin1Mojibake(out)) {
        try {
            // escape returns Latin-1 escaped string; decodeURIComponent interprets as UTF-8
            const decoded = decodeURIComponent(escape(out));
            // Only accept if it actually improves by reducing mojibake patterns
            if (!looksLikeUtf8Latin1Mojibake(decoded)) {
                out = decoded;
            }
        } catch {
            // ignore
        }
    }
    return out;
}

function cleanCommonArtifacts(s: string): string {
    return s
        .replace(REPLACEMENT_CHAR_RE, "")
        .replace(ZERO_WIDTH_RE, "")
        .replace(NBSP_RE, " ");
}

function toNFC(s: string): string {
    try {
        return s.normalize("NFC");
    } catch {
        return s;
    }
}

function fixViText(input?: string | null): string {
    if (!input) return "";
    let s = input;
    s = cleanCommonArtifacts(s);
    s = repairMojibakeOnce(s);
    s = toNFC(s);
    return s;
}

function fixViHtml(input?: string | null): string {
    if (!input) return "";
    let s = input;
    s = cleanCommonArtifacts(s);
    s = repairMojibakeOnce(s);
    s = toNFC(s);
    return s;
}


const ArtisanSVG = ({ villageId, clothingColor }: { villageId: string; clothingColor: string }) => {
    const skin = "#E8C09A";
    const hair = "#0D0400";
    const hat = "#D4B460";

    return (
        <svg viewBox="0 0 200 285" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0_8px_24px_rgba(0,0,0,0.6)]">
            <ellipse cx="100" cy="282" rx="64" ry="10" fill="rgba(0,0,0,0.4)" />
            <path d="M40 226 Q22 265 68 274 L100 266 L132 274 Q178 265 160 226 Z" fill={clothingColor} />
            <ellipse cx="60" cy="275" rx="26" ry="10" fill="#160900" />
            <ellipse cx="140" cy="275" rx="26" ry="10" fill="#160900" />
            <path d="M46 150 L154 150 L168 234 L32 234 Z" fill={clothingColor} />
            <path d="M85 150 L100 175 L115 150" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="2.5" />
            <line x1="100" y1="175" x2="100" y2="234" stroke="rgba(255,255,255,0.13)" strokeWidth="2" />
            <path d="M50 166 Q25 200 22 237" stroke={clothingColor} strokeWidth="30" fill="none" strokeLinecap="round" />
            <ellipse cx="20" cy="240" rx="16" ry="13" fill={skin} />
            <path d="M150 166 Q175 200 178 237" stroke={clothingColor} strokeWidth="30" fill="none" strokeLinecap="round" />
            <ellipse cx="180" cy="240" rx="16" ry="13" fill={skin} />
            <rect x="85" y="135" width="30" height="22" rx="9" fill={skin} />
            <ellipse cx="100" cy="106" rx="38" ry="38" fill={hair} />
            <ellipse cx="100" cy="104" rx="32" ry="33" fill={skin} />
            <path d="M100 0 L4 88 L196 88 Z" fill={hat} />
            <ellipse cx="100" cy="88" rx="96" ry="16" fill="#B89A40" />
        </svg>
    );
};

const SceneBg = ({ villageId }: { villageId: string }) => {
    return (
        <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-stone-900 to-stone-950" />
    );
};

const FloatingParticle = ({ emoji, index }: { emoji: string; index: number }) => {
    const left = 8 + (index * 71 + 13) % 84;
    const delay = (index * 0.7) % 3;
    const dur = 3 + (index % 3);
    return (
        <motion.div className="absolute text-xl pointer-events-none select-none"
                    style={{ left: `${left}%`, bottom: "15%" }}
                    animate={{ y: [0, -60 - index * 10, 0], opacity: [0.6, 1, 0], x: [0, (index % 2 === 0 ? 12 : -12), 0] }}
                    transition={{ duration: dur, delay, repeat: Infinity, ease: "easeInOut" }}>
            {emoji}
        </motion.div>
    );
};

export default function VillageTour() {
    const params = useParams<{ villageId?: string }>() ?? {};
    const villageId = Array.isArray(params.villageId) ? params.villageId[0] : params.villageId ?? "";
    const router = useRouter();
    const { language } = useLanguage();
    const { completedVillages, markVillageComplete,} = useProgress(); // Đã gỡ completeActivity vì ExperienceTab lo

    const [showBubble, setShowBubble] = useState(false);
    const [artisanTapped, setArtisanTapped] = useState(false);
const [activeTab, setActiveTab] = useState<"story" | "experience" | "itinerary">("story");
    const [currentStep, setCurrentStep] = useState(0);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [currentCaptionText, setCurrentCaptionText] = useState("");
    const audioRef = useRef<HTMLAudioElement | null>(null);

    const [isBookingOpen, setIsBookingOpen] = useState(false);
    const [isItineraryOpen, setIsItineraryOpen] = useState(false);
    const [bookingConfirmed, setBookingConfirmed] = useState(false);

    const village = villages.find((v) => v.id === villageId);
    const scene = SCENES[villageId] ?? SCENES["sinh-painting"];
    const lang: LangKey = language === "vi" ? "vi" : "en";
    const canUseRealAudio = Boolean(scene.audioUrl) && lang === "vi" && Boolean(scene.captions?.length);
    const { addBooking } = useProgress(); // Kéo hàm addBooking từ Context ra
    const [bookingDate, setBookingDate] = useState(""); // State lưu ngày đặt

    const handleConfirmBooking = () => {
        const vName = village?.name?.vi || "Làng nghề Cố Đô";
        const dateStr = bookingDate || new Date().toLocaleDateString('vi-VN'); // Nếu không chọn ngày thì lấy ngày hôm nay
        
        addBooking(villageId, vName, dateStr); // Lưu vé vào kho!
        setBookingConfirmed(true); // Chuyển sang màn hình "Thành công"
    };

    if (!village) {
        return <div className="min-h-screen flex items-center justify-center bg-[#FDF8F0] text-stone-900"><p className="text-xl">Village not found</p></div>;
    }

   const isActivityDone = (completedVillages || []).includes(villageId);

    const handleArtisanClick = () => {
        if (canUseRealAudio) {
            handleSpeak();
            setArtisanTapped(true);
            return;
        }
        setShowBubble((p) => !p);
        if (!artisanTapped) setArtisanTapped(true);
    };

    const openBookingModal = () => {
        setBookingConfirmed(false);
        setIsBookingOpen(true);
    };

    const handleSpeak = () => {
        if (villageId === 'thanh-tien-paper-flower' || !scene.audioUrl || !scene.captions?.length) return;
        if (canUseRealAudio) {
            const audio = audioRef.current;
            if (!audio) return;
            if (isSpeaking) {
                audio.pause();
                audio.currentTime = 0;
                setIsSpeaking(false);
                setCurrentCaptionText("");
                return;
            }
            audio.currentTime = 0;
            audio.play();
            setIsSpeaking(true);
            return;
        }

        if (!window.speechSynthesis) return;
        if (window.speechSynthesis.speaking) {
            window.speechSynthesis.cancel();
            setIsSpeaking(false);
            return;
        }
        const text = scene.greeting[lang];
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang === "en" ? "en-US" : "vi-VN";
        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);
        window.speechSynthesis.speak(utterance);
    };

    const t = {
        vi: { back: "Quay lại", story: "Câu chuyện", experience: "Trải nghiệm", workshop: "Đặt lịch trải nghiệm", workshopHint: "Chọn ngày, giờ và nghệ nhân để hẹn làm workshop", tap: "Chạm vào nghệ nhân để lắng nghe", quiz: "Làm bài kiểm tra", done: "Hoạt động hoàn thành!", quizHint: "Bạn đã sẵn sàng làm bài kiểm tra để nhận phần thưởng", artisan: "Nghệ nhân", speak: "Nghe", stop: "Dừng", confirmBooking: "Xác nhận lịch hẹn", cancelBooking: "Hủy", guestCount: "Số khách", note: "Ghi chú", selectedArtisans: "Chọn nghệ nhân", date: "Ngày", time: "Giờ", bookingSuccess: "Đã gửi yêu cầu đặt lịch", bookingSuccessHint: "Chúng tôi sẽ liên hệ để xác nhận workshop với các nghệ nhân bạn đã chọn.", singleArtisanNote: "Làng này hiện chỉ có 1 nghệ nhân trong dữ liệu mẫu." },
        en: { back: "Back", story: "Story", experience: "Experience", workshop: "Book workshop", workshopHint: "Choose a date, time, and artisan(s) for a craft workshop", tap: "Tap the artisan to listen", quiz: "Take Quiz", done: "Activity complete!", quizHint: "You are ready to take the quiz for your reward", artisan: "Master Artisan", speak: "Listen", stop: "Stop", confirmBooking: "Confirm booking", cancelBooking: "Cancel", guestCount: "Guests", note: "Note", selectedArtisans: "Select artisan(s)", date: "Date", time: "Time", bookingSuccess: "Booking request sent", bookingSuccessHint: "We will contact you to confirm the workshop with the artisan(s) you selected.", singleArtisanNote: "This village currently has only one artisan." },
    };

    // Ép kiểu language đảm bảo lấy đúng từ khóa
    const currentLang = language === "vi" ? "vi" : "en";
    const copy = t[currentLang];

    return (
        <div className="relative min-h-screen overflow-x-hidden bg-[#0E0602] text-white selection:bg-amber-500 selection:text-stone-950" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            <SiteBackground imageOpacity={0.12} topGlowWidth={1100} />
            <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[500px] bg-gradient-to-b from-amber-300/25 via-orange-200/10 to-transparent blur-3xl" />
            </div>
            <div className="relative z-10">
            {scene.audioUrl && (
                <audio
                    ref={audioRef}
                    src={scene.audioUrl}
                    preload="none"
                    onEnded={() => { setIsSpeaking(false); setCurrentCaptionText(""); }}
                    onTimeUpdate={(e) => {
                        const time = e.currentTarget.currentTime;
                        const captions = scene.captions || [];
                        let text = "";
                        for (const c of captions) {
                            if (time >= c.time) text = c.text;
                        }
                        setCurrentCaptionText(text);
                    }}
                />
            )}

            <Navbar
                variant="village"
                villageName={village.name[lang].normalize('NFC')}
                artisanName={village.artisan.name}
                artisanAge={village.artisan.age}
                backLabel={copy.back}
                onBack={() => router.push("/home")}
            />

            <div className="mx-auto mt-[92px] w-full max-w-6xl px-3 pb-6 pt-2 sm:mt-[100px] sm:px-4">
                <section aria-label={village.artisan.name} className="relative isolate min-w-0 overflow-hidden rounded-3xl border border-amber-500/35 shadow-xl shadow-stone-900/20" style={{ background: `linear-gradient(135deg, ${scene.clothingColor}E6 0%, #7A3F1D 52%, #C18A48 100%)` }}>
                    <div className="grid min-w-0 grid-cols-1 items-stretch gap-5 p-4 md:grid-cols-[clamp(220px,32vw,340px)_minmax(0,1fr)] md:gap-6 md:p-6 lg:gap-8 lg:p-8">
                        <div className="relative mx-auto aspect-[3/4] w-[70%] max-w-[260px] min-w-0 overflow-hidden rounded-2xl border border-amber-200/80 bg-stone-950/55 shadow-lg md:w-full md:max-w-[340px] md:max-h-[420px]">
                            {scene.standingImageUrl ? (
                                <img src={scene.standingImageUrl} alt={village.artisan.name} className="h-full w-full object-cover object-top" />
                            ) : (
                                <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-4 text-center text-amber-100/90">
                                    <UserRound className="h-16 w-16 text-amber-200/80" />
                                    <p className="text-sm font-semibold">Chưa có ảnh nghệ nhân</p>
                                </div>
                            )}
                        </div>

                        <div className="relative min-w-0 self-center py-1 md:py-3">
                            <div className="mb-4 min-w-0">
                                <p className="break-words font-bold text-amber-950" style={{ fontSize: "clamp(18px,2vw,24px)", fontFamily: "var(--font-ui), sans-serif" }}>{village.artisan.name}</p>
                                {typeof village.artisan.age === 'number' && village.artisan.age > 0 ? (
                                    <p className="mt-1 break-words text-stone-800/90" style={{ fontSize: "clamp(12px,1.3vw,14px)", fontFamily: "var(--font-ui), sans-serif" }}>
                                        {currentLang === 'vi' ? (village.artisan.isFemale ? 'Bà' : 'Ông') : copy.artisan}
                                        {village.artisan.age ? ` • ${village.artisan.age} tuổi` : ''}
                                    </p>
                                ) : village.artisan.experience ? (
                                    <p className="mt-1 break-words text-stone-800/90" style={{ fontSize: "clamp(12px,1.3vw,14px)", fontFamily: "var(--font-ui), sans-serif" }}>
                                        {currentLang === 'vi' ? (village.artisan.isFemale ? 'Bà' : 'Ông') : copy.artisan} • {village.artisan.experience}
                                    </p>
                                ) : null}
                            </div>

                            {canUseRealAudio ? (
                                <button type="button" onClick={handleSpeak} aria-label={isSpeaking ? "Tạm dừng kể chuyện" : "Nghe nghệ nhân kể chuyện"} aria-pressed={isSpeaking} className="relative mb-4 flex min-h-11 w-full max-w-md items-center justify-center gap-2 rounded-full bg-amber-400 px-5 py-3 text-sm font-bold text-stone-950 shadow-lg">
                                    {isSpeaking ? <Pause className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                                    <span>{isSpeaking ? "Tạm dừng" : "Nghe nghệ nhân kể chuyện"}</span>
                                </button>
                            ) : (
                                <button type="button" disabled aria-disabled="true" className="mb-4 flex min-h-11 w-full max-w-md cursor-not-allowed items-center justify-center gap-2 rounded-full bg-stone-300/70 px-5 py-3 text-sm font-bold text-stone-600 opacity-70">
                                    <Volume2 className="h-5 w-5" />
                                    <span>Lời kể sắp ra mắt</span>
                                </button>
                            )}

                            <motion.div aria-live="polite" key={isSpeaking ? currentCaptionText : "hint"} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="relative min-h-[120px] max-h-[190px] min-w-0 overflow-y-auto break-words rounded-3xl border border-amber-900/20 bg-[#FFF8E8] px-5 py-4 text-stone-800 shadow-lg before:absolute before:-left-3 before:top-5 before:h-5 before:w-5 before:rotate-45 before:border-b before:border-l before:border-amber-900/20 before:bg-[#FFF8E8] before:content-['']" style={{ fontFamily: "var(--font-article), serif", fontSize: "clamp(16px,1.8vw,20px)", lineHeight: 1.65 }}>
                                {canUseRealAudio && isSpeaking && currentCaptionText ? fixViText(currentCaptionText) : "Lời kể của nghệ nhân sẽ sớm được cập nhật."}
                            </motion.div>

                            <div className="mt-4 rounded-2xl border border-amber-900/15 bg-white/75 p-4 text-stone-800 shadow-sm">
                                <p className="font-semibold" style={{ fontFamily: "var(--font-ui), sans-serif" }}>{village.artisan.name}</p>
                                <p className="mt-2 leading-relaxed font-conten" style={{ fontFamily: "var(--font-article), serif" }}>{fixViText(village.artisan.story?.[lang] ?? village.artisan.story?.vi?.trim() ?? "Lời chia sẻ của nghệ nhân sẽ sớm được cập nhật.")}</p>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            <div className="max-w-6xl mx-auto px-4 py-8">
                <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-stretch">
                    <div className="flex flex-1 gap-1 bg-white border border-stone-200 p-1 rounded-2xl shadow-sm">
                        {(["story", "experience"] as const).map((tab) => {
                            const icons = { story: BookOpen, experience: Palette };
                            const labels = { story: copy.story, experience: "Trải nghiệm" };
                            const Icon = icons[tab];
                            return (
                                <button key={tab} onClick={() => setActiveTab(tab)}
                                        className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 ${activeTab === tab ? "bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 shadow-md shadow-amber-500/20" : "text-stone-500 hover:text-stone-900 hover:bg-stone-100"}`}>
                                    <Icon className="w-4 h-4" />
                                    <span>{labels[tab]}</span>
                                    {tab === "experience" && isActivityDone && <CheckCircle2 className="w-4 h-4 text-green-400" />}
                                </button>
                            );
                        })}
                    </div>
             <div className="flex gap-3">
                        <button onClick={() => setIsItineraryOpen(true)}
                                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-emerald-300 bg-emerald-50 px-5 py-3 text-sm font-bold text-emerald-700 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md hover:bg-emerald-100">
                            <Map className="w-4 h-4" />
                            <span>Xem Lộ Trình</span>
                        </button>
                        <button onClick={openBookingModal}
                                className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-300 bg-white px-5 py-3 text-sm font-bold text-amber-800 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md hover:bg-amber-50">
                            <CalendarDays className="w-4 h-4" />
                            <span>{copy.workshop}</span>
                        </button>
                    </div>
                </div>

                {activeTab === "story" && (
                    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="max-w-4xl mx-auto">
                        <div className="rounded-3xl overflow-hidden mb-6 border border-stone-200 bg-white shadow-sm">
                            <div className="px-6 py-5 flex items-center gap-4" style={{ background: `${scene.clothingColor}22` }}>
                                <div className="w-14 h-14 rounded-full flex items-center justify-center text-2xl font-bold text-white"
                                     style={{ background: `linear-gradient(135deg, ${scene.clothingColor}, ${scene.clothingColor}99)` }}>
                                    {village.artisan.name.split(" ").pop()?.[0]}
                                </div>
                                <div>
                                    <p className="font-bold text-lg text-stone-900" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{village.artisan.name}</p>
                                    <p className="text-sm text-stone-500">{lang === "vi" ? `Nghệ nhân ưu tú • ${village.artisan.age} tuổi` : `Master Artisan • Age ${village.artisan.age}`}</p>
                                </div>
                            </div>
                            <div className="px-6 py-5">
                                <p className="text-base leading-relaxed border-l-4 pl-4 text-stone-700 font-conten" style={{ fontFamily: "var(--font-article), serif", borderColor: scene.clothingColor }}>
                                    "{fixViText(village.artisan.story[lang])}"
                                </p>
                            </div>
                        </div>
                        <div className="rounded-3xl p-6 border border-stone-200 bg-white shadow-sm">
                            <h3 className="text-xl font-bold mb-4 text-amber-800" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                                {lang === "vi" ? "Lịch sử làng nghề" : "Village History"}
                            </h3>
                            {village.historyHtml?.[lang] ? (
                                <div
                                    className="text-stone-700 leading-relaxed space-y-4 article-body font-conten [&_h3]:text-amber-800 [&_h3]:font-bold [&_p]:text-stone-700 [&_img]:rounded-xl [&_figure]:my-6"
                                    style={{ fontFamily: "var(--font-article), serif" }}
                                    dangerouslySetInnerHTML={{ __html: fixViHtml(village.historyHtml[lang] as string) }}
                                />
                            ) : (
                                <p className="text-base leading-relaxed whitespace-pre-line text-stone-700 font-conten" style={{ fontFamily: "var(--font-article), serif" }}>
                                    {fixViText(village.history[lang])}
                                </p>
                            )}
                        </div>
                    </motion.div>
                )}

                {activeTab === "experience" && (
                    <ExperienceTab
                        village={village}
                        villageId={villageId}
                        lang={lang}
                        copy={copy}
                        currentStep={currentStep}
                        setCurrentStep={setCurrentStep}
                        isActivityDone={isActivityDone}
                        sceneColor={scene.clothingColor}
                    />
                )}
                {activeTab === "itinerary" && (
                    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} 
                                className="w-full bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-stone-200 relative overflow-hidden mt-6">
                        
                        <div className="text-center mb-10 relative z-10">
                            <h3 className="text-2xl md:text-3xl font-bold text-emerald-300 inline-block px-8 py-2 rounded-full bg-emerald-500/10 border-2 border-emerald-500/40" 
                                style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                                LỘ TRÌNH CHI TIẾT
                            </h3>
                            <p className="mt-3 text-amber-300 font-medium">🕒 7h30 - 11h30 | Hành trình 4 tiếng trải nghiệm</p>
                        </div>

                        {/* Khung Scroll ngang cho Timeline */}
                        <div className="relative w-full overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar">
                            <div className="absolute top-[28px] left-8 right-8 h-1 bg-stone-200 rounded-full hidden md:block"></div>
                            
                            <div className="flex gap-4 min-w-max px-4">
                                {ITINERARY_STEPS.map((step, idx) => (
                                    <div key={idx} className="w-[280px] snap-center shrink-0 relative flex flex-col pt-12 md:pt-0">
                                        
                                        <div className="hidden md:flex absolute top-[12px] left-1/2 -translate-x-1/2 z-10 items-center justify-center w-8 h-8 rounded-full border-4 border-white"
                                             style={{ backgroundColor: step.headerColor.replace('bg-', '') }}>
                                        </div>

                                        <div className={`mt-4 rounded-2xl overflow-hidden border border-stone-200 shadow-sm h-full flex flex-col bg-white transition-transform hover:-translate-y-1`}>
                                            <div className={`${step.headerColor} p-3 flex items-center justify-center gap-2 relative`}>
                                                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full border-4 border-[#1C0D04] flex items-center justify-center bg-[inherit]">
                                                    {step.icon}
                                                </div>
                                                <span className="text-white font-bold text-lg mt-3">{step.time}</span>
                                            </div>
                                            
                                            <div className={`${step.color} p-5 flex-1 flex flex-col gap-2 rounded-b-2xl`}>
                                                <h4 className={`text-lg font-bold text-center text-stone-900`}>{step.title}</h4>
                                                <div className="w-8 h-0.5 bg-black/10 mx-auto rounded-full my-1"></div>
                                                <p className={`text-sm leading-relaxed text-justify text-stone-700 mt-1`}>
                                                    • {step.desc}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </div>
{isItineraryOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-8 backdrop-blur-sm overflow-y-auto">
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.2 }}
                                className="w-full max-w-[1400px] my-auto bg-white border border-amber-200 rounded-3xl p-6 md:p-10 shadow-2xl relative">
                        
                        <button onClick={() => setIsItineraryOpen(false)} className="absolute top-4 right-4 md:top-6 md:right-6 rounded-full bg-stone-100 p-2 text-stone-500 hover:bg-red-100 hover:text-red-600 transition-colors z-20">
                            <X className="h-6 w-6" />
                        </button>

                        <div className="text-center mb-8 relative z-10">
                            <h3 className="text-3xl md:text-4xl font-bold text-emerald-300 inline-block px-10 py-3 rounded-full bg-emerald-500/10 border-2 border-emerald-500/40" 
                                style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                                LỘ TRÌNH CHI TIẾT
                            </h3>
                            <p className="mt-4 text-amber-300/90 font-bold text-lg">🕒 7h30 - 11h30 | Hành trình 4 tiếng trải nghiệm</p>
                        </div>

                        {/* Layout Dàn đều 5 cột ngang - KHÔNG SCROLL */}
                        <div className="relative grid grid-cols-1 lg:grid-cols-5 gap-6 mt-12">
                            {/* Đường chỉ chạy ngang phía sau (Chỉ hiện trên PC) */}
                            <div className="hidden lg:block absolute top-[16px] left-[10%] right-[10%] h-[3px] bg-stone-200 rounded-full z-0"></div>
                            
                            {ITINERARY_STEPS.map((step, idx) => (
                                <div key={idx} className="relative flex flex-col pt-10 lg:pt-0 group">
                                    {/* Cục mốc thời gian */}
                                    <div className="hidden lg:flex absolute top-[0px] left-1/2 -translate-x-1/2 z-10 items-center justify-center w-9 h-9 rounded-full border-4 border-[#1C0D04] group-hover:scale-125 transition-transform"
                                         style={{ backgroundColor: step.headerColor.replace('bg-', '') }}>
                                    </div>

                               {/* Thẻ Card */}
                                    <div className={`mt-5 rounded-2xl border border-stone-200 shadow-md h-full flex flex-col bg-white transition-all hover:-translate-y-2 hover:shadow-xl`}>
                                        <div className={`${step.headerColor} p-4 flex flex-col items-center justify-center gap-1 relative rounded-t-2xl`}>
                                            <div className="absolute -top-7 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full border-[5px] border-white flex items-center justify-center bg-[inherit] shadow-sm">
                                                {step.icon}
                                            </div>
                                            <span className="text-white font-black text-xl mt-4">{step.time}</span>
                                        </div>
                                        
                                        <div className={`${step.color} p-6 flex-1 flex flex-col gap-3 rounded-b-2xl`}>
                                            <h4 className={`text-xl font-bold text-center text-stone-900`}>{step.title}</h4>
                                            <div className="w-12 h-1 bg-black/10 mx-auto rounded-full"></div>
                                            <p className={`text-base leading-relaxed text-justify text-stone-700 mt-2`}>
                                                • {step.desc}
                                            </p>
                                        </div>
                                    </div>
                                </div>
       ))}
                        </div>

                        {/* Nút Đặt lịch CTA (Call to Action) */}
                        <div className="mt-12 mb-2 flex justify-center relative z-10">
                            <button onClick={() => { setIsItineraryOpen(false); openBookingModal(); }} 
                                    className="px-10 py-4 rounded-full text-lg font-bold text-stone-950 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center gap-3"
                                    style={{ background: "linear-gradient(135deg, #f59e0b, #d97706)" }}>
                                <CalendarDays className="w-6 h-6" />
                                Liên hệ đặt lịch
                            </button>
                        </div>

                    </motion.div>
                </div>
            )}
            {isBookingOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-8 backdrop-blur-sm overflow-y-auto">
                    <motion.div initial={{ opacity: 0, y: 20, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.2 }}
                                className="w-full max-w-3xl my-auto overflow-hidden rounded-2xl bg-white shadow-2xl border border-amber-200 relative">

                        {/* HEADER */}
                        <div className="flex items-start justify-between gap-4 border-b border-amber-100 bg-gradient-to-r from-amber-50 to-orange-50 px-8 py-6 relative overflow-hidden">
                            <div className="relative z-10">
                                <h3 className="text-2xl font-bold text-stone-900" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                                    Liên hệ đặt lịch trải nghiệm
                                </h3>
                                <p className="mt-1 text-sm text-stone-600">
                                    Điền thông tin để nghệ nhân chuẩn bị không gian và nguyên liệu tốt nhất cho bạn.
                                </p>
                            </div>
                            <button onClick={() => setIsBookingOpen(false)} className="relative z-10 rounded-full bg-white/70 p-2 text-stone-600 transition-colors hover:bg-white">
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        {/* BODY FORM */}
                        <div className="p-8">
                            {!bookingConfirmed ? (
                                <div className="space-y-6">

                                    {/* Hàng 1: Họ tên + Email */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-amber-800">Họ và tên <span className="text-red-400">*</span></label>
                                            <input type="text" placeholder="Nguyễn Văn A"
                                                   className="w-full px-4 py-3 rounded-xl border border-stone-200 bg-white focus:outline-none focus:ring-2 focus:ring-amber-300 focus:border-amber-400 transition-all text-stone-900 placeholder:text-stone-400 shadow-sm" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-amber-800">Email <span className="text-red-400">*</span></label>
                                            <input type="email" placeholder="email@domain.com"
                                                   className="w-full px-4 py-3 rounded-xl border border-stone-200 bg-white focus:outline-none focus:ring-2 focus:ring-amber-300 focus:border-amber-400 transition-all text-stone-900 placeholder:text-stone-400 shadow-sm" />
                                        </div>
                                    </div>

                                    {/* Hàng 2: SĐT + Ngày */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-amber-800">Số điện thoại</label>
                                            <input type="tel" placeholder="+84 xxx xxx xxx"
                                                   className="w-full px-4 py-3 rounded-xl border border-stone-200 bg-white focus:outline-none focus:ring-2 focus:ring-amber-300 focus:border-amber-400 transition-all text-stone-900 placeholder:text-stone-400 shadow-sm" />
                                        </div>
                                <div className="space-y-2">
                                            <label className="text-sm font-bold text-amber-800">Ngày dự kiến đến <span className="text-red-400">*</span></label>
                                            <input type="date" 
                                                   value={bookingDate}
                                                   onChange={(e) => setBookingDate(e.target.value)}
                                                   className="w-full px-4 py-3 rounded-xl border border-stone-200 bg-white focus:outline-none focus:ring-2 focus:ring-amber-300 focus:border-amber-400 transition-all text-stone-900 shadow-sm" />
                                        </div>
                                    </div>

                                    {/* Hàng 3: Dropdown Làng nghề */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-amber-800">Địa điểm quan tâm</label>
                                        <div className="relative">
                                            {/* Tự động lấy tên làng hiện tại làm mặc định, nếu không có thì lấy Làng Tranh Sình */}
                                            <select defaultValue={village?.name?.vi || "Làng Tranh Sình"}
                                                    className="w-full px-4 py-3 rounded-xl border border-stone-200 bg-white focus:outline-none focus:ring-2 focus:ring-amber-300 focus:border-amber-400 transition-all text-stone-900 appearance-none cursor-pointer shadow-sm">
                                                <option value="Làng Tranh Sình">Làng Tranh Sình</option>
                                                <option value="Hoa Giấy Thanh Tiên">Hoa Giấy Thanh Tiên</option>
                                                <option value="Làng Hương Thủy Xuân">Làng Hương Thủy Xuân</option>
                                                <option value="Làng Nón Lá Huế">Làng Nón Lá Huế</option>
                                            </select>
                                            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400 pointer-events-none" />
                                        </div>
                                    </div>

                                    {/* Hàng 4: Textarea Ghi chú */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-amber-800">Ghi chú thêm</label>
                                        <textarea rows={4} placeholder="Chia sẻ thêm về nhu cầu của bạn (ngày giờ dự kiến đến, yêu cầu đặc biệt)..."
                                                  className="w-full px-4 py-3 rounded-xl border border-stone-200 bg-white focus:outline-none focus:ring-2 focus:ring-amber-300 focus:border-amber-400 transition-all text-stone-900 placeholder:text-stone-400 resize-none shadow-sm"></textarea>
                                    </div>

                                    {/* Nút bấm Gửi */}
                    <div className="pt-4">
                                        <Button onClick={handleConfirmBooking}
                                                className="w-fit px-8 py-6 rounded-full text-base font-semibold text-stone-950 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center gap-3"
                                                style={{ background: "linear-gradient(135deg, #f59e0b, #d97706)" }}>
                                            Gửi yêu cầu đặt lịch <ArrowRight className="w-5 h-5" />
                                        </Button>
                                    </div>
                                </div>
                            ) : (
                                /* Giao diện sau khi gửi thành công */
                                <div className="py-12 flex flex-col items-center text-center">
                                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-20 h-20 bg-emerald-50 border border-emerald-200 rounded-full flex items-center justify-center mb-6">
                                        <CheckCircle2 className="w-10 h-10 text-emerald-600" />
                                    </motion.div>
                                    <h4 className="text-2xl font-bold text-stone-900 mb-3" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                                        Đã gửi yêu cầu thành công!
                                    </h4>
                                    <p className="text-stone-600 max-w-md leading-relaxed">
                                        Cảm ơn bạn đã quan tâm. Thông tin của bạn đã được chuyển đến nghệ nhân. Chúng tôi sẽ sớm liên hệ qua Số điện thoại / Email để xác nhận lịch hẹn chi tiết.
                                    </p>
                                    <Button onClick={() => setIsBookingOpen(false)} className="mt-8 px-8 py-6 rounded-full border border-stone-200 bg-white text-stone-700 hover:bg-stone-50 font-semibold shadow-sm transition-colors">
                                        Đóng cửa sổ
                                    </Button>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
            </div>
        </div>
    );
}