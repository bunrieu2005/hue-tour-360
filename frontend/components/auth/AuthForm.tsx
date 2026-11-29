"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LoaderCircle,
  LockKeyhole,
  Mail,
  ScrollText,
  UserRound,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import Link from "next/link";

type AuthMode = "login" | "register";
type FieldErrors = Partial<
  Record<"name" | "identifier" | "password" | "confirmPassword", string>
>;

export interface AuthPayload {
  mode: AuthMode;
  fullName?: string;
  identifier: string;
  password: string;
}

interface AuthFormProps {
  presentation?: "page" | "modal";
  onSubmit?: (payload: AuthPayload) => Promise<void>;
}

export default function AuthForm({
  presentation = "page",
  onSubmit,
}: AuthFormProps) {
  const [mode, setMode] = useState<AuthMode>("login");
  const [name, setName] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isRegistering = mode === "register";

  function changeMode(next: AuthMode) {
    setMode(next);
    setErrors({});
    setMessage("");
  }

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    const value = identifier.trim();

    if (isRegistering && !name.trim()) next.name = "Vui lòng nhập họ tên.";
    if (!value) {
      next.identifier = "Vui lòng nhập email hoặc số điện thoại.";
    } else {
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      const digits = value.replace(/[\s().-]/g, "").replace(/^\+/, "");
      const phoneValid =
        /^\+?[\d\s().-]+$/.test(value) && digits.length >= 9 && digits.length <= 15;
      if (!emailValid && !phoneValid) {
        next.identifier = "Email hoặc số điện thoại chưa đúng định dạng.";
      }
    }

    if (!password) next.password = "Vui lòng nhập mật khẩu.";
    else if (password.length < 8) {
      next.password = "Mật khẩu cần có ít nhất 8 ký tự.";
    }

    if (isRegistering && !confirmPassword) {
      next.confirmPassword = "Vui lòng xác nhận mật khẩu.";
    } else if (isRegistering && password !== confirmPassword) {
      next.confirmPassword = "Mật khẩu xác nhận chưa khớp.";
    }
    return next;
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (!onSubmit) {
      setMessage("Biểu mẫu đã sẵn sàng. Chức năng tài khoản sẽ được kết nối sau.");
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit({
        mode,
        fullName: isRegistering ? name.trim() : undefined,
        identifier: identifier.trim(),
        password,
      });
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Đã có lỗi xảy ra. Vui lòng thử lại.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const pageMode = presentation === "page";

  return (
    <main
      className={`auth-ui text-stone-900 ${
        pageMode
          ? "min-h-screen bg-[linear-gradient(135deg,#FDF8F0_0%,#F7ECD9_100%)] px-4 py-8 sm:px-8 sm:py-12"
          : "w-full"
      }`}
    >
      <div className={`mx-auto flex w-full items-center justify-center ${pageMode ? "min-h-[calc(100vh-4rem)] max-w-6xl sm:min-h-[calc(100vh-6rem)]" : ""}`}>
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className={`grid w-full overflow-hidden border border-stone-200/80 bg-white ${
            pageMode
              ? "rounded-[2rem] shadow-[0_24px_80px_rgba(74,49,26,0.12)] lg:min-h-[650px] lg:grid-cols-[0.9fr_1.1fr]"
              : "max-h-[90vh] max-w-4xl grid-cols-1 overflow-y-auto rounded-3xl shadow-[0_24px_80px_rgba(35,24,16,0.28)] md:grid-cols-[0.78fr_1.22fr]"
          }`}
        >
          <aside className={`relative hidden overflow-hidden bg-[#39271D] text-[#FFF7E9] ${pageMode ? "px-10 py-9 lg:flex lg:flex-col lg:justify-between" : "px-7 py-7 md:flex md:flex-col md:justify-between"}`}>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.13]"
              style={{
                backgroundImage: "radial-gradient(circle at 1px 1px, #EBCB92 1px, transparent 0)",
                backgroundSize: "22px 22px",
              }}
            />
            <Link href="/" className="relative z-10 inline-flex w-fit items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-200/30 bg-amber-100/10 text-amber-200">
                <ScrollText size={20} />
              </span>
              <span className="font-serif text-lg font-semibold tracking-[0.14em]">HUECRAFT</span>
            </Link>
            <div className="relative z-10 mx-auto w-full max-w-[360px] py-5">
              <div className={`relative mx-auto flex items-center justify-center ${pageMode ? "mb-8 h-[250px] w-[250px]" : "mb-5 h-[170px] w-[170px]"}`}>
                <div className="absolute inset-4 rotate-45 rounded-[2rem] border border-amber-200/25" />
                <div className="absolute inset-10 rounded-full border border-amber-200/25" />
                <svg viewBox="0 0 220 220" fill="none" aria-hidden="true" className={`relative text-amber-200 ${pageMode ? "h-44 w-44" : "h-32 w-32"}`}>
                  <circle cx="110" cy="110" r="72" stroke="currentColor" strokeOpacity=".4" />
                  <path d="M110 151c-13-16-17-30-13-42 7-19 27-25 37-41 4 24 12 38 8 52-4 15-16 25-32 31Zm-2 2c-15-16-31-20-43-15 13-21 30-28 44-23 13 5 19 18 18 36-6-4-12-5-19 2Z" fill="currentColor" fillOpacity=".18" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M105 155c-9 10-19 20-30 30m31-30c9 12 21 21 36 27m-35-27c-1 14 0 27 4 38" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <span className="absolute bottom-1 rounded-full border border-amber-100/20 bg-[#39271D] px-4 py-1 text-[9px] tracking-[0.2em] text-amber-100/75">NÉT XƯA CÒN MÃI</span>
              </div>
              <p className={`text-center font-serif leading-tight text-[#FFF5E5] ${pageMode ? "text-4xl" : "text-[1.7rem]"}`}>
                Chạm vào nét xưa,
                <br />
                <span className="italic text-amber-200">thương Huế hôm nay.</span>
              </p>
              <p className="mx-auto mt-4 max-w-xs text-center text-sm leading-6 text-stone-300/80">
                Mỗi làng nghề kể một câu chuyện. Cùng gìn giữ giá trị đẹp đẽ của đất và người cố đô.
              </p>
            </div>
            <p className="relative z-10 text-xs text-amber-100/50">Một hành trình văn hóa, bắt đầu từ đôi bàn tay.</p>
          </aside>

          <div className={`flex items-center justify-center px-6 ${pageMode ? "py-9 sm:px-12 sm:py-12 lg:px-16" : "py-7 sm:px-9"}`}>
            <div className="w-full max-w-[430px]">
              {pageMode && (
                <Link href="/" className="mb-7 inline-flex text-sm text-stone-500 transition hover:text-amber-800">
                  ← Về trang chủ
                </Link>
              )}
              <div className={`mb-6 ${pageMode ? "lg:hidden" : "md:hidden"}`}>
                <Link href="/" className="inline-flex items-center gap-2 font-serif text-lg font-semibold tracking-[0.12em] text-stone-800">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-800"><ScrollText size={18} /></span>
                  HUECRAFT
                </Link>
              </div>
              <div className="mb-5">
                <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">{isRegistering ? "Bắt đầu hành trình" : "Rất vui được gặp lại"}</p>
                <h1 className={`font-serif font-semibold leading-tight text-stone-900 ${pageMode ? "text-[2.4rem]" : "text-[2rem]"}`}>
                  {isRegistering ? "Tạo tài khoản" : "Chào mừng trở lại"}
                </h1>
                <p className="mt-2 text-sm leading-6 text-stone-600">{isRegistering ? "Đăng ký để lưu lại hành trình khám phá Huế." : "Đăng nhập để tiếp tục hành trình khám phá Huế."}</p>
              </div>

              <div className="mb-5 grid grid-cols-2 rounded-2xl bg-[#F7F2EA] p-1.5" role="tablist" aria-label="Chọn hình thức tài khoản">
                {(["login", "register"] as const).map((tab) => (
                  <button key={tab} type="button" role="tab" aria-selected={mode === tab} onClick={() => changeMode(tab)} className={`relative rounded-xl px-3 py-2.5 text-sm font-semibold ${mode === tab ? "text-amber-900" : "text-stone-500 hover:text-stone-800"}`}>
                    {mode === tab && <motion.span layoutId="auth-tab" className="absolute inset-0 rounded-xl bg-white shadow-sm" />}
                    <span className="relative">{tab === "login" ? "Đăng nhập" : "Đăng ký"}</span>
                  </button>
                ))}
              </div>

              <form onSubmit={submit} noValidate className="space-y-3.5">
                <AnimatePresence initial={false}>
                  {isRegistering && (
                    <motion.div key="name" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                      <label htmlFor="auth-name" className="mb-1 block text-sm font-medium text-stone-700">Họ và tên</label>
                      <div className="relative"><UserRound className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" size={17} /><input id="auth-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Tên của bạn" className={`auth-input ${errors.name ? "border-red-300" : ""}`} /></div>
                      {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                    </motion.div>
                  )}
                </AnimatePresence>

                <div>
                  <label htmlFor="auth-identifier" className="mb-1 block text-sm font-medium text-stone-700">Email hoặc số điện thoại</label>
                  <div className="relative"><Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" size={17} /><input id="auth-identifier" autoComplete="username" value={identifier} onChange={(e) => setIdentifier(e.target.value)} placeholder="Email hoặc số điện thoại" className={`auth-input ${errors.identifier ? "border-red-300" : ""}`} /></div>
                  {errors.identifier && <p className="mt-1 text-xs text-red-600">{errors.identifier}</p>}
                </div>

                <PasswordField
                  id="auth-password"
                  label="Mật khẩu"
                  value={password}
                  onChange={setPassword}
                  visible={showPassword}
                  setVisible={setShowPassword}
                  error={errors.password}
                  autoComplete={isRegistering ? "new-password" : "current-password"}
                />

                <AnimatePresence initial={false}>
                  {isRegistering && (
                    <motion.div key="confirm" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                      <PasswordField
                        id="auth-confirm-password"
                        label="Xác nhận mật khẩu"
                        value={confirmPassword}
                        onChange={setConfirmPassword}
                        visible={showConfirmPassword}
                        setVisible={setShowConfirmPassword}
                        error={errors.confirmPassword}
                        autoComplete="new-password"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {message && <motion.p role="status" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-3 text-sm text-amber-900">{message}</motion.p>}
                </AnimatePresence>

                <button type="submit" disabled={isSubmitting} className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-amber-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-200 disabled:opacity-70">
                  {isSubmitting ? <><LoaderCircle size={17} className="animate-spin" /> Đang xử lý...</> : <>{isRegistering ? "Tạo tài khoản" : "Đăng nhập"}<ArrowRight size={17} /></>}
                </button>
              </form>

              <p className="mt-5 text-center text-sm text-stone-600">
                {isRegistering ? "Đã có tài khoản?" : "Chưa có tài khoản?"}{" "}
                <button type="button" onClick={() => changeMode(isRegistering ? "login" : "register")} className="font-semibold text-amber-800 hover:underline">
                  {isRegistering ? "Đăng nhập" : "Đăng ký ngay"}
                </button>
              </p>
              {pageMode && <p className="mt-7 text-center text-xs leading-5 text-stone-400">Tiếp tục đồng nghĩa với việc bạn đồng ý với các điều khoản sử dụng của HueCraft.</p>}
            </div>
          </div>
        </motion.section>
      </div>
    </main>
  );
}

interface PasswordFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  visible: boolean;
  setVisible: (visible: boolean) => void;
  error?: string;
  autoComplete: string;
}

function PasswordField({
  id,
  label,
  value,
  onChange,
  visible,
  setVisible,
  error,
  autoComplete,
}: PasswordFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-stone-700">{label}</label>
      <div className="relative">
        <LockKeyhole className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" size={17} />
        <input id={id} type={visible ? "text" : "password"} autoComplete={autoComplete} value={value} onChange={(e) => onChange(e.target.value)} placeholder={id === "auth-password" ? "Ít nhất 8 ký tự" : "Nhập lại mật khẩu"} className={`auth-input pr-11 ${error ? "border-red-300" : ""}`} />
        <button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? "Ẩn mật khẩu" : "Hiện mật khẩu"} className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-stone-400 hover:text-stone-700">
          {visible ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>
      </div>
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}
