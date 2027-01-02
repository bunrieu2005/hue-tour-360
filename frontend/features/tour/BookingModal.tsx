'use client';

/**
 * ĐẶT LỊCH TRẢI NGHIỆM – cảnh giấy dựng 2.5D
 * Hai bước: điền phiếu → gửi phiếu.
 * Máy chủ CHƯA có chỗ nhận đặt lịch, nên phiếu được gửi bằng email hoặc tin nhắn Facebook của chính khách;
 * lời thông báo cũng nói đúng như vậy. Khi có API, gọi trong handleSubmit rồi sửa lại bước 2.
 */

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, Copy, Mail, MessageCircle, Minus, Phone, Plus, X } from 'lucide-react';
import { useProgress } from '@/context/ProgressContext';
import type { Village } from '@/data/villages';
import { MAP_VILLAGES, getMapVillage } from '@/features/village-map/mapData';
import s from './BookingModal.module.css';

/** Trùng với thông tin ở chân trang (FooterHueCraft) và thanh menu */
const LIEN_HE = {
  email: 'huecraft@gmail.com',
  dienThoai: '0789 852 610',
  tel: '+84789852610',
  facebook: 'https://www.facebook.com/profile.php?id=61555166211945',
};

const COPY = {
  vi: {
    title: 'Hẹn ngày về làng',
    subtitle: 'Cho HueCraft biết bạn muốn ghé làng nào, ngày nào. Nghệ nhân sẽ chuẩn bị chỗ ngồi và nguyên liệu.',
    place: 'Bạn muốn ghé làng nào?',
    name: 'Họ và tên',
    phone: 'Số điện thoại',
    email: 'Email',
    optional: 'không bắt buộc',
    date: 'Ngày dự kiến đến',
    people: 'Số người',
    less: 'Bớt một người',
    more: 'Thêm một người',
    note: 'Ghi chú',
    notePlaceholder: 'Giờ đến, có trẻ nhỏ đi cùng, cần phiên dịch…',
    submit: 'Xem lại phiếu',
    errName: 'Bạn cho HueCraft xin tên để tiện gọi.',
    errPhone: 'Số điện thoại chưa đúng, bạn kiểm tra lại nhé.',
    errEmail: 'Email chưa đúng, bạn kiểm tra lại nhé.',
    errDate: 'Bạn chọn một ngày từ hôm nay trở đi.',
    readyTitle: 'Còn một bước: gửi phiếu',
    readyText: 'Chọn cách gửi tiện cho bạn. HueCraft sẽ liên hệ lại để chốt giờ với nghệ nhân.',
    ticket: 'Phiếu hẹn về làng',
    guest: 'Khách',
    when: 'Ngày đến',
    count: (n: number) => `${n} người`,
    sendMail: 'Gửi bằng email',
    sendFb: 'Chép phiếu, mở Facebook',
    copied: 'Đã chép phiếu. Bạn dán vào tin nhắn gửi HueCraft nhé.',
    copyFail: 'Trình duyệt không cho chép. Bạn gọi hoặc gửi email giúp HueCraft nhé.',
    call: 'Hoặc gọi',
    edit: 'Sửa phiếu',
    stamp: ['Hẹn', 'gặp'],
    close: 'Đóng',
    mailSubject: (v: string) => `Đặt lịch trải nghiệm ${v}`,
  },
  en: {
    title: 'Plan your village visit',
    subtitle: 'Tell HueCraft which village and which day. The artisan will get your seat and materials ready.',
    place: 'Which village would you like to visit?',
    name: 'Full name',
    phone: 'Phone number',
    email: 'Email',
    optional: 'optional',
    date: 'Planned visit date',
    people: 'People',
    less: 'One fewer person',
    more: 'One more person',
    note: 'Notes',
    notePlaceholder: 'Arrival time, children coming along, interpreter needed…',
    submit: 'Review my request',
    errName: 'Please tell us your name.',
    errPhone: 'That phone number does not look right. Please check it.',
    errEmail: 'That email does not look right. Please check it.',
    errDate: 'Please choose today or a later date.',
    readyTitle: 'One step left: send it',
    readyText: 'Pick the easiest way for you. HueCraft will get back to you to settle the time with the artisan.',
    ticket: 'Village visit request',
    guest: 'Guest',
    when: 'Date',
    count: (n: number) => (n === 1 ? '1 person' : `${n} people`),
    sendMail: 'Send by email',
    sendFb: 'Copy it, open Facebook',
    copied: 'Copied. Paste it into your message to HueCraft.',
    copyFail: 'Your browser blocked copying. Please call or email HueCraft instead.',
    call: 'Or call',
    edit: 'Edit request',
    stamp: ['See', 'you'],
    close: 'Close',
    mailSubject: (v: string) => `Visit request: ${v}`,
  },
};

const MAX_NGUOI = 50;
type Loi = Partial<Record<'name' | 'phone' | 'email' | 'date', string>>;
const TRONG = { name: '', phone: '', email: '', date: '', people: 2, note: '' };

/** yyyy-mm-dd theo giờ máy khách (toISOString sẽ lệch ngày vào buổi sáng ở Việt Nam) */
const homNay = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

interface BookingModalProps {
  open: boolean;
  lang: 'vi' | 'en';
  village: Village;
  onClose: () => void;
}

export default function BookingModal({ open, lang, village, onClose }: BookingModalProps) {
  const t = COPY[lang];
  const calm = useReducedMotion();
  const { addBooking } = useProgress();
  const [placeId, setPlaceId] = useState(village.id);
  const [f, setF] = useState(TRONG);
  const [errors, setErrors] = useState<Loi>({});
  const [ready, setReady] = useState(false);
  const [copyState, setCopyState] = useState<'' | 'ok' | 'fail'>('');
  const saved = useRef('');
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const readyRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => setPlaceId(village.id), [village.id]);

  useEffect(() => {
    if (!open) return;
    setReady(false);
    setCopyState('');
    const before = document.activeElement as HTMLElement | null;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab') return;
      // giữ phím Tab ở trong khung
      const items = [...(dialogRef.current?.querySelectorAll<HTMLElement>('button, a[href], input, textarea') ?? [])].filter((el) => el.tabIndex >= 0 && el.offsetParent);
      const edge = e.shiftKey ? items[0] : items[items.length - 1];
      if (document.activeElement !== edge) return;
      e.preventDefault();
      (e.shiftKey ? items[items.length - 1] : items[0])?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      before?.focus?.();
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!ready) return;
    dialogRef.current?.scrollTo({ top: 0 });
    readyRef.current?.focus({ preventScroll: true });
  }, [ready]);

  if (!open) return null;

  const place = getMapVillage(placeId) ?? MAP_VILLAGES[0];
  const set = <K extends keyof typeof TRONG>(k: K, v: (typeof TRONG)[K]) => {
    setF((old) => ({ ...old, [k]: v }));
    if (k in errors) setErrors((old) => ({ ...old, [k]: undefined }));
  };
  const dateText = f.date.split('-').reverse().join('/');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const bad: Loi = {};
    if (!f.name.trim()) bad.name = t.errName;
    if (!/^\+?\d{8,15}$/.test(f.phone.replace(/[\s.()-]/g, ''))) bad.phone = t.errPhone;
    if (f.email.trim() && !/^\S+@\S+\.\S+$/.test(f.email.trim())) bad.email = t.errEmail;
    if (!f.date || f.date < homNay()) bad.date = t.errDate;
    setErrors(bad);
    const first = (['name', 'phone', 'date', 'email'] as const).find((k) => bad[k]);
    if (first) {
      document.getElementById(`booking-${first}`)?.focus();
      return;
    }
    // sửa phiếu rồi xem lại thì không tạo thêm vé trùng ở trang Phần thưởng
    const key = `${place.id}|${f.date}`;
    if (saved.current !== key) {
      addBooking(place.id, place.name.vi, dateText);
      saved.current = key;
    }
    setCopyState('');
    setReady(true);
  };

  const message = [
    `${t.ticket}: ${place.name[lang]} (${place.craft[lang]})`,
    `${t.name}: ${f.name.trim()}`,
    `${t.phone}: ${f.phone.trim()}`,
    f.email.trim() && `${t.email}: ${f.email.trim()}`,
    `${t.when}: ${dateText}`,
    `${t.people}: ${f.people}`,
    f.note.trim() && `${t.note}: ${f.note.trim()}`,
  ].filter(Boolean).join('\n');
  const mailHref = `mailto:${LIEN_HE.email}?subject=${encodeURIComponent(t.mailSubject(place.name[lang]))}&body=${encodeURIComponent(message.replace(/\n/g, '\r\n'))}`;

  const copyAndOpen = () => {
    // mở trang ngay trong cú bấm, nếu chờ chép xong trình duyệt sẽ chặn cửa sổ mới
    const copying = navigator.clipboard?.writeText(message) ?? Promise.reject(new Error('no clipboard'));
    copying.then(() => setCopyState('ok'), () => setCopyState('fail'));
    window.open(LIEN_HE.facebook, '_blank', 'noopener,noreferrer');
  };

  const field = (k: 'name' | 'phone' | 'email' | 'date', type: string, auto: string, optional = false) => (
    <div className={s.field}>
      <label htmlFor={`booking-${k}`}>{t[k]}{optional && <small> ({t.optional})</small>}</label>
      <input
        id={`booking-${k}`}
        type={type}
        autoComplete={auto}
        min={type === 'date' ? homNay() : undefined}
        value={f[k]}
        onChange={(e) => set(k, e.target.value)}
        aria-required={!optional}
        aria-invalid={Boolean(errors[k])}
        aria-describedby={errors[k] ? `booking-${k}-err` : undefined}
      />
      {errors[k] && <p id={`booking-${k}-err`} className={s.error}>{errors[k]}</p>}
    </div>
  );

  return (
    <div className={s.overlay} onPointerDown={(e) => e.target === e.currentTarget && onClose()}>
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        className={s.dialog}
        initial={calm ? false : { opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 0.8, 0.24, 1] }}
      >
        <button ref={closeRef} type="button" onClick={onClose} aria-label={t.close} className={s.close}><X aria-hidden="true" size={22} /></button>

        {/* mô hình giấy của làng đang chọn */}
        <div className={s.scene} aria-hidden="true">
          <Image src="/ban-do/may2.webp" alt="" width={477} height={269} className={s.cloudA} />
          <Image src="/ban-do/may1.webp" alt="" width={621} height={285} className={s.cloudB} />
          <Image src="/ban-do/nui2.webp" alt="" width={877} height={525} className={s.hill} />
          <div className={s.space}><div className={s.ground} /></div>
          <Image src="/ban-do/tre.webp" alt="" width={413} height={541} className={s.treeA} />
          <Image src="/ban-do/cau.webp" alt="" width={413} height={541} className={s.treeB} />
          <motion.div key={place.id} className={s.village} style={{ transformPerspective: 900 }} initial={calm ? false : { rotateX: -80, opacity: 0 }} animate={{ rotateX: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 130, damping: 14 }}>
            <Image src={`/ban-do/${place.art}.webp`} alt="" width={685} height={685} />
          </motion.div>
          <Image src="/ban-do/do.webp" alt="" width={525} height={317} className={s.boat} />
          <p className={s.sign}><b>{place.name[lang]}</b><span>{place.distance[lang]}</span></p>
        </div>

        {!ready ? (
          <form className={s.form} onSubmit={handleSubmit} noValidate>
            <h3 id="booking-title" className={s.title}>{t.title}</h3>
            <p className={s.sub}>{t.subtitle}</p>

            <fieldset className={s.places}>
              <legend>{t.place}</legend>
              <div>
                {MAP_VILLAGES.map((v) => (
                  <label key={v.id} className={s.place}>
                    <input type="radio" name="booking-place" value={v.id} checked={v.id === place.id} onChange={() => setPlaceId(v.id)} />
                    <Image src={`/ban-do/${v.art}.webp`} alt="" width={120} height={120} />
                    <span>{v.name[lang]}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className={s.grid}>
              {field('name', 'text', 'name')}
              {field('phone', 'tel', 'tel')}
              {field('date', 'date', 'off')}
              <div className={s.field}>
                <span id="booking-people" className={s.label}>{t.people}</span>
                <div role="group" aria-labelledby="booking-people" className={s.stepper}>
                  <button type="button" aria-label={t.less} disabled={f.people <= 1} onClick={() => set('people', f.people - 1)}><Minus aria-hidden="true" size={18} /></button>
                  <output aria-live="polite">{f.people}</output>
                  <button type="button" aria-label={t.more} disabled={f.people >= MAX_NGUOI} onClick={() => set('people', f.people + 1)}><Plus aria-hidden="true" size={18} /></button>
                </div>
              </div>
              <div className={s.wide}>{field('email', 'email', 'email', true)}</div>
              <div className={`${s.field} ${s.wide}`}>
                <label htmlFor="booking-note">{t.note}<small> ({t.optional})</small></label>
                <textarea id="booking-note" rows={2} placeholder={t.notePlaceholder} value={f.note} onChange={(e) => set('note', e.target.value)} />
              </div>
            </div>

            <button type="submit" className={s.main}>{t.submit}<ArrowRight aria-hidden="true" size={19} /></button>
          </form>
        ) : (
          <div className={s.form}>
            <h3 id="booking-title" ref={readyRef} tabIndex={-1} className={s.title}>{t.readyTitle}</h3>
            <p className={s.sub}>{t.readyText}</p>

            <motion.div className={s.ticket} initial={calm ? false : { y: 24, rotate: -3, opacity: 0 }} animate={{ y: 0, rotate: -0.8, opacity: 1 }} transition={{ type: 'spring', stiffness: 160, damping: 16 }}>
              <div>
                <small>{t.ticket}</small>
                <b className={s.ticketName}>{place.name[lang]}</b>
                <dl>
                  <div><dt>{t.guest}</dt><dd>{f.name.trim()}, {t.count(f.people)}</dd></div>
                  <div><dt>{t.when}</dt><dd>{dateText}</dd></div>
                  <div><dt>{t.phone}</dt><dd>{f.phone.trim()}</dd></div>
                  {f.email.trim() && <div><dt>{t.email}</dt><dd>{f.email.trim()}</dd></div>}
                  {f.note.trim() && <div><dt>{t.note}</dt><dd>{f.note.trim()}</dd></div>}
                </dl>
              </div>
              <div className={s.stub} aria-hidden="true">
                <Image src={`/ban-do/${place.art}.webp`} alt="" width={240} height={240} />
                <motion.span className={s.stamp} initial={calm ? false : { scale: 2.4, opacity: 0, rotate: 12 }} animate={{ scale: 1, opacity: 1, rotate: -12 }} transition={{ delay: 0.35, type: 'spring', stiffness: 300, damping: 18 }}>{t.stamp[0]}<br />{t.stamp[1]}</motion.span>
              </div>
            </motion.div>

            <div className={s.send}>
              <a href={mailHref} className={s.main}><Mail aria-hidden="true" size={19} />{t.sendMail}</a>
              <button type="button" onClick={copyAndOpen} className={s.second}>
                {copyState === 'ok' ? <Check aria-hidden="true" size={18} /> : copyState === 'fail' ? <Copy aria-hidden="true" size={18} /> : <MessageCircle aria-hidden="true" size={18} />}
                {t.sendFb}
              </button>
            </div>
            <p role="status" className={s.status}>{copyState === 'ok' ? t.copied : copyState === 'fail' ? t.copyFail : ''}</p>
            <div className={s.foot}>
              <a href={`tel:${LIEN_HE.tel}`}><Phone aria-hidden="true" size={16} />{t.call} {LIEN_HE.dienThoai}</a>
              <button type="button" onClick={() => setReady(false)}>{t.edit}</button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
