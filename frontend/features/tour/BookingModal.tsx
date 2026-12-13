'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, ChevronDown, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useProgress } from '@/context/ProgressContext';
import { villages, type Village } from '@/data/villages';

const COPY = {
  vi: {
    title: 'Liên hệ đặt lịch trải nghiệm',
    subtitle: 'Điền thông tin để nghệ nhân chuẩn bị không gian và nguyên liệu tốt nhất cho bạn.',
    name: 'Họ và tên',
    email: 'Email',
    phone: 'Số điện thoại',
    date: 'Ngày dự kiến đến',
    place: 'Địa điểm quan tâm',
    note: 'Ghi chú thêm',
    notePlaceholder: 'Chia sẻ thêm về nhu cầu của bạn (ngày giờ dự kiến đến, yêu cầu đặc biệt)...',
    submit: 'Gửi yêu cầu đặt lịch',
    successTitle: 'Đã gửi yêu cầu thành công!',
    successText:
      'Cảm ơn bạn đã quan tâm. Thông tin của bạn đã được chuyển đến nghệ nhân. Chúng tôi sẽ sớm liên hệ qua Số điện thoại / Email để xác nhận lịch hẹn chi tiết.',
    closeWindow: 'Đóng cửa sổ',
    close: 'Đóng',
  },
  en: {
    title: 'Book a craft experience',
    subtitle: 'Share your details so the artisan can prepare the space and materials for you.',
    name: 'Full name',
    email: 'Email',
    phone: 'Phone number',
    date: 'Planned visit date',
    place: 'Village of interest',
    note: 'Additional notes',
    notePlaceholder: 'Tell us more about your plans (expected time of arrival, special requests)...',
    submit: 'Send booking request',
    successTitle: 'Request sent!',
    successText:
      'Thank you for your interest. Your details have been passed on to the artisan. We will contact you by phone or email to confirm the appointment.',
    closeWindow: 'Close window',
    close: 'Close',
  },
};

const inputCls =
  'w-full px-4 py-3 rounded-xl border border-stone-200 bg-white focus:outline-none focus:ring-2 focus:ring-amber-300 focus:border-amber-400 transition-all text-stone-900 placeholder:text-stone-400 shadow-sm';

interface BookingModalProps {
  open: boolean;
  lang: 'vi' | 'en';
  village: Village;
  onClose: () => void;
}

export default function BookingModal({ open, lang, village, onClose }: BookingModalProps) {
  const t = COPY[lang];
  const { addBooking } = useProgress();
  const [bookingDate, setBookingDate] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    setConfirmed(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleConfirm = () => {
    const vName = village.name.vi || 'Làng nghề Cố Đô';
    const dateStr = bookingDate || new Date().toLocaleDateString('vi-VN');
    addBooking(village.id, vName, dateStr);
    setConfirmed(true);
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-black/70 px-4 py-8 backdrop-blur-sm">
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.2 }}
        className="relative my-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-2xl"
      >
        <div className="relative flex items-start justify-between gap-4 overflow-hidden border-b border-amber-100 bg-gradient-to-r from-amber-50 to-orange-50 px-8 py-6">
          <div className="relative z-10">
            <h3 id="booking-title" className="text-2xl font-bold text-stone-900">
              {t.title}
            </h3>
            <p className="mt-1 text-sm text-stone-600">{t.subtitle}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="relative z-10 rounded-full bg-white/70 p-2 text-stone-600 transition-colors hover:bg-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-8">
          {!confirmed ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="booking-name" className="text-sm font-bold text-amber-800">
                    {t.name} <span className="text-red-400">*</span>
                  </label>
                  <input id="booking-name" type="text" autoComplete="name" placeholder="Nguyễn Văn A" className={inputCls} />
                </div>
                <div className="space-y-2">
                  <label htmlFor="booking-email" className="text-sm font-bold text-amber-800">
                    {t.email} <span className="text-red-400">*</span>
                  </label>
                  <input id="booking-email" type="email" autoComplete="email" placeholder="email@domain.com" className={inputCls} />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="booking-phone" className="text-sm font-bold text-amber-800">
                    {t.phone}
                  </label>
                  <input id="booking-phone" type="tel" autoComplete="tel" placeholder="+84 xxx xxx xxx" className={inputCls} />
                </div>
                <div className="space-y-2">
                  <label htmlFor="booking-date" className="text-sm font-bold text-amber-800">
                    {t.date} <span className="text-red-400">*</span>
                  </label>
                  <input id="booking-date" type="date" value={bookingDate} onChange={(e) => setBookingDate(e.target.value)} className={inputCls} />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="booking-place" className="text-sm font-bold text-amber-800">
                  {t.place}
                </label>
                <div className="relative">
                  <select id="booking-place" defaultValue={village.name.vi} className={`${inputCls} cursor-pointer appearance-none`}>
                    {villages.map((v) => (
                      <option key={v.id} value={v.name.vi}>
                        {v.name[lang]}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400" />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="booking-note" className="text-sm font-bold text-amber-800">
                  {t.note}
                </label>
                <textarea id="booking-note" rows={4} placeholder={t.notePlaceholder} className={`${inputCls} resize-none`} />
              </div>

              <div className="pt-4">
                <Button
                  onClick={handleConfirm}
                  className="flex w-fit items-center gap-3 rounded-full px-8 py-6 text-base font-semibold text-stone-950 shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl"
                  style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}
                >
                  {t.submit} <ArrowRight className="h-5 w-5" />
                </Button>
              </div>
            </div>
          ) : (
            <div role="status" className="flex flex-col items-center py-12 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50"
              >
                <CheckCircle2 className="h-10 w-10 text-emerald-600" />
              </motion.div>
              <h4 className="mb-3 text-2xl font-bold text-stone-900">{t.successTitle}</h4>
              <p className="max-w-md leading-relaxed text-stone-600">{t.successText}</p>
              <Button
                onClick={onClose}
                className="mt-8 rounded-full border border-stone-200 bg-white px-8 py-6 font-semibold text-stone-700 shadow-sm transition-colors hover:bg-stone-50"
              >
                {t.closeWindow}
              </Button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
