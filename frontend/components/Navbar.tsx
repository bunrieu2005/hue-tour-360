'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useRouter, usePathname } from 'next/navigation';
import { useLanguage, Language } from '@/context/LanguageContext';
import { useProgress } from '@/context/ProgressContext';
import { Globe, LogIn, X, ArrowLeft } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import AuthForm, { type AuthPayload } from '@/components/auth/AuthForm';

interface NavbarProps {
  currentPage?: 'landing' | 'home' | 'map' | 'rewards';
  variant?: 'default' | 'village';
  villageName?: string;
  artisanName?: string;
  artisanAge?: number;
  backLabel?: string;
  onBack?: () => void;
}

const LANG_OPTIONS = [
  {
    code: 'vi' as Language,
    shortLabel: 'VI',
    label: 'Tiếng Việt',
  },
  {
    code: 'en' as Language,
    shortLabel: 'EN',
    label: 'English',
  },
  {
    code: 'ja' as Language,
    shortLabel: 'JP',
    label: '日本語',
  },
];

const NAVBAR_GLASS_PILL_CLASS = 'mx-auto w-full max-w-7xl rounded-2xl bg-[#140A04]/[0.88] backdrop-blur-xl border border-amber-500/25 shadow-lg shadow-black/25';

export default function Navbar({
  currentPage,
  variant = 'default',
  villageName,
  artisanName,
  artisanAge,
  backLabel = 'Quay lại',
  onBack,
}: NavbarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [userName, setUserName] = useState<string | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const { language, setLanguage } = useLanguage();
  const { unlockedRewards, getCompletedVillagesCount } = useProgress();

  const currentLang = language || 'vi';

  const activePage =
    currentPage ||
    (pathname === '/'
      ? 'landing'
      : pathname.startsWith('/home')
      ? 'home'
      : pathname.startsWith('/map')
      ? 'map'
      : pathname.startsWith('/rewards')
      ? 'rewards'
      : undefined);

  const unlockedCount = Object.keys(unlockedRewards).filter(
    (k) => unlockedRewards[k]
  ).length;

  const completedCount = getCompletedVillagesCount();

  async function handleMockAuth(payload: AuthPayload) {
    if (payload.mode === 'register') {
      throw new Error('Đăng ký tài khoản sẽ hoạt động khi kết nối backend.');
    }

    const validSampleAccount =
      payload.identifier.toLowerCase() === 'trvtan503@gmail.com' &&
      payload.password === '12345678@';

    if (!validSampleAccount) {
      throw new Error('Email hoặc mật khẩu không chính xác.');
    }

    setUserName('Tan');
    setIsAuthOpen(false);
  }

  useEffect(() => {
    if (!isAuthOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsAuthOpen(false);
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [isAuthOpen]);

  /** Bộ chuyển ngôn ngữ VI/EN/JP – kiểu trang chủ, dùng chung cho trang làng. */
  const langSwitch = (
    <div className="flex items-center p-1 rounded-xl bg-[#100803]/60 border border-amber-500/15 shadow-inner gap-0.5">
      <div className="hidden px-1 text-amber-200/70 sm:block">
        <Globe className="w-3.5 h-3.5" />
      </div>
      {LANG_OPTIONS.map((item) => (
        <button
          key={item.code}
          type="button"
          onClick={() => setLanguage(item.code)}
          aria-pressed={currentLang === item.code}
          className={`px-2 sm:px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            currentLang === item.code
              ? 'bg-amber-500 text-stone-950 shadow-sm'
              : 'text-stone-300 hover:text-white hover:bg-white/5'
          }`}
          title={item.label}
        >
          {item.shortLabel}
        </button>
      ))}
    </div>
  );

  /** Cụm phải của trang chủ (đăng nhập · Facebook · ngôn ngữ). */
  const renderRight = () => (
    <div className="flex items-center gap-2.5">
      {userName ? (
        <div className="flex items-center gap-2 rounded-xl border border-[#D8C39C] bg-[#F6EBD7] px-2.5 py-2 text-sm font-semibold text-[#493326] shadow-sm sm:px-3" aria-label={`Đã đăng nhập với tài khoản ${userName}`}>
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-amber-800 text-xs font-bold text-amber-50">{userName.charAt(0)}</span>
          <span>{userName}</span>
        </div>
      ) : (
        <button
          onClick={() => setIsAuthOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={isAuthOpen}
          className="flex items-center gap-1.5 rounded-xl border border-[#D8C39C] bg-[#F6EBD7] px-2.5 py-2 text-sm font-semibold tracking-wide text-[#493326] shadow-sm transition-colors hover:border-[#C79A54] hover:bg-[#FFF7E9] sm:px-3"
          aria-label={
            currentLang === 'en'
              ? 'Sign in'
              : currentLang === 'ja'
                ? 'ログイン'
                : 'Đăng nhập'
          }
        >
          <LogIn className="h-4 w-4 text-amber-800" />
          <span className="hidden sm:inline">
            {currentLang === 'en'
              ? 'Sign in'
              : currentLang === 'ja'
                ? 'ログイン'
                : 'Đăng nhập'}
          </span>
        </button>
      )}

      <a
        href="https://www.facebook.com/profile.php?id=61555166211945"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Mở trang Facebook"
        title="Facebook"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-500/25 bg-[#100803]/60 transition-colors hover:bg-amber-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
      >
        <Image
          src="/icon/fb.png"
          alt=""
          width={20}
          height={20}
          className="invert"
        />
      </a>

      <div className="flex items-center p-1 rounded-xl bg-[#100803]/60 border border-amber-500/15 shadow-inner gap-0.5">

        <div className="px-1 text-amber-200/70">
          <Globe className="w-3.5 h-3.5" />
        </div>

        {LANG_OPTIONS.map((item) => (
          <button
            key={item.code}
            onClick={() => setLanguage(item.code)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              currentLang === item.code
                ? 'bg-amber-500 text-stone-950 shadow-sm'
                : 'text-stone-300 hover:text-white hover:bg-white/5'
            }`}
            title={item.label}
          >
            {item.shortLabel}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <>
    <header className="fixed top-0 inset-x-0 z-50 w-full px-3 sm:px-6 lg:px-8 pt-3 transition-all pointer-events-none">
      {variant === 'village' ? (
        /* Trang làng: NGUYÊN khung navbar trang chủ, nội dung riêng (quay lại + tên làng) */
        <div className={`${NAVBAR_GLASS_PILL_CLASS} pointer-events-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-2 sm:gap-4`}>

        {/* LOGO */}
        <div
          onClick={() => router.push('/')}
          className="flex items-center gap-3 cursor-pointer group shrink-0"
        >
          <div className="relative h-9 w-9 shrink-0 transition-transform group-hover:scale-105 sm:h-11 sm:w-11">
            <Image
              src="/icon/icon-page.png"
              alt=""
              fill
              sizes="44px"
              className="object-contain"
            />
          </div>

          <div className="hidden flex-col sm:flex">
            <div className="flex items-center gap-2">
              <span
                className="font-alex-brush text-[1.7rem] leading-none text-amber-300 group-hover:text-amber-200 transition-colors sm:text-[2rem]"
              >
                HueCraft
              </span>
            </div>
          </div>
        </div>

        {/* GIỮA: cụm tối giống menu trang chủ, tên làng hiển thị như tab đang chọn */}
        <div className="flex min-w-0 items-center px-1.5 py-1 rounded-xl bg-[#100803]/55 border border-amber-500/10 backdrop-blur-md shadow-inner sm:px-2">
          <div className="min-w-0 rounded-lg border border-amber-500/40 bg-amber-500/20 px-3 py-1.5 text-center shadow-sm sm:px-5">
            <h1
              className="truncate font-navbar-script text-[15px] leading-tight text-amber-300 sm:text-base"
              style={{ textTransform: 'none' }}
              title={villageName}
            >
              {villageName?.normalize('NFC')}
            </h1>
            {artisanName && (
              <p className="truncate font-navbar-script text-[11px] leading-tight text-stone-300 sm:text-xs">
                {artisanName}{typeof artisanAge === 'number' ? ` • ${artisanAge} tuổi` : ''}
              </p>
            )}
          </div>
        </div>

        {/* PHẢI: quay lại (vị trí + kiểu nút Đăng nhập) · ngôn ngữ */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onBack}
            aria-label={backLabel}
            className="flex items-center gap-1.5 rounded-xl border border-[#D8C39C] bg-[#F6EBD7] px-2.5 py-2 text-sm font-semibold tracking-wide text-[#493326] shadow-sm transition-colors hover:border-[#C79A54] hover:bg-[#FFF7E9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 sm:px-3"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4 shrink-0 text-amber-800" />
            <span className="hidden sm:inline">{backLabel}</span>
          </button>
          {langSwitch}
        </div>
        </div>
      ) : (
      <div className={`${NAVBAR_GLASS_PILL_CLASS} pointer-events-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3 sm:gap-4`}>

        {/* LOGO */}
        <div
          onClick={() => router.push('/')}
          className="flex items-center gap-3 cursor-pointer group shrink-0"
        >
          <div className="relative h-9 w-9 shrink-0 transition-transform group-hover:scale-105 sm:h-11 sm:w-11">
            <Image
              src="/icon/icon-page.png"
              alt=""
              fill
              sizes="44px"
              className="object-contain"
            />
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span
                className="font-alex-brush text-[1.7rem] leading-none text-amber-300 group-hover:text-amber-200 transition-colors sm:text-[2rem]"
              >
                HueCraft
              </span>
            </div>
          </div>
        </div>

        {/* CENTER NAV LINKS - DESKTOP */}
        <nav className="hidden md:flex items-center gap-1 px-2 py-1 rounded-xl bg-[#100803]/55 border border-amber-500/10 backdrop-blur-md shadow-inner">

          {/* TRANG CHỦ */}
          <button
            onClick={() => router.push('/')}
            className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer flex items-center gap-2 ${
              activePage === 'landing'
                ? 'text-amber-300 bg-amber-500/20 border border-amber-500/40 shadow-sm'
                : 'text-stone-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Image
              src="/icon/icon-home.png"
              alt=""
              width={18}
              height={18}
              className="shrink-0 object-contain"
            />
            <span className="font-navbar-script">
              {currentLang === 'en'
                ? 'Home'
                : currentLang === 'ja'
                  ? 'ホーム'
                  : 'Trang chủ'}
            </span>
          </button>

          {/* KHÁM PHÁ LÀNG NGHỀ */}
          <button
            onClick={() => router.push('/home')}
            className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer flex items-center gap-2 ${
              activePage === 'home'
                ? 'text-amber-300 bg-amber-500/20 border border-amber-500/40 shadow-sm'
                : 'text-stone-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Image
              src="/icon/icon-discover.png"
              alt=""
              width={18}
              height={18}
              className="shrink-0 object-contain"
            />
            <span className="font-navbar-script">
              {currentLang === 'en'
                ? 'Explore Villages'
                : currentLang === 'ja'
                  ? '工芸村を探す'
                  : 'Khám phá Làng nghề'}
            </span>

            {completedCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-md text-[10px] font-bold bg-amber-400 text-stone-950">
                {completedCount}/8
              </span>
            )}
          </button>

          {/* VÉ CỦA TÔI */}
          <button
            onClick={() => router.push('/rewards')}
            className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer flex items-center gap-2 ${
              activePage === 'rewards'
                ? 'text-amber-300 bg-amber-500/20 border border-amber-500/40 shadow-sm'
                : 'text-stone-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Image
              src="/icon/icon-voucher.png"
              alt=""
              width={18}
              height={18}
              className="shrink-0 object-contain"
            />

            <span className="font-navbar-script">
              {currentLang === 'en'
                ? 'Voucher'
                : currentLang === 'ja'
                  ? 'マイクーポン'
                  : 'Vé Của Tôi'}
            </span>

            {unlockedCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-md text-[10px] font-bold bg-emerald-500 text-white animate-pulse">
                {unlockedCount}
              </span>
            )}
          </button>
        </nav>

        {renderRight()}
      </div>
      )}
    </header>
    <AnimatePresence>
      {isAuthOpen && (
        <motion.div
          key="auth-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#241911]/65 px-3 py-5 backdrop-blur-sm sm:px-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsAuthOpen(false);
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Đăng nhập hoặc đăng ký"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="relative my-auto w-full max-w-4xl"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setIsAuthOpen(false)}
              aria-label="Đóng cửa sổ đăng nhập"
              className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-white/95 text-stone-600 shadow-sm transition hover:bg-amber-50 hover:text-amber-900 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-200"
            >
              <X size={18} />
            </button>
            <AuthForm presentation="modal" onSubmit={handleMockAuth} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}