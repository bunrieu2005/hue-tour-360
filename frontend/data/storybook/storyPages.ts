/**
 * DỮ LIỆU TRANG CHO CUỐN SÁCH CÂU CHUYỆN LÀNG NGHỀ
 *
 * Ưu tiên `village.storyPages` (vd Làng Sình: data/storybook/sinhStoryPages.ts).
 * Nếu chưa có, dựng tự động từ nội dung sẵn có: historyHtml → history → process.
 * Không tự bịa nội dung: mọi chữ đều lấy từ dữ liệu làng.
 */

import type { Village } from '@/data/villages';
import { getBookImageAt } from './bookImages';

type Lang = 'vi' | 'en';
type LocalText = string | { vi: string; en?: string };

/** Dạng dữ liệu có thể khai báo trong villages.ts (trường tùy chọn `storyPages`). */
export interface StoryPageInput {
  title: LocalText;
  text: LocalText;
  image?: string;
  imageCaption?: LocalText;
  /** [rộng, cao] của ảnh, để giữ chỗ đúng tỉ lệ khi ảnh đang tải. Mặc định khổ ngang 3:2. */
  imageSize?: [number, number];
  /** Ảnh thứ hai cùng chủ đề, cùng khổ với ảnh đầu: khổ ngang xếp trên dưới, khổ dọc xếp cạnh nhau. */
  secondImage?: { src: string; alt: LocalText; size?: [number, number] };
}

/** Trang đã xử lý ngôn ngữ + ảnh, sẵn sàng hiển thị. */
export interface StoryPage {
  title: string;
  text: string;
  image?: string;
  imageCaption?: string;
  imageSize?: [number, number];
  secondImage?: { src: string; alt: string; size?: [number, number] };
}

const MAX_CHARS = 560;

const LABELS = {
  vi: { history: 'Lịch sử làng nghề', process: 'Quy trình làm nghề', cont: '(tiếp)' },
  en: { history: 'Village history', process: 'The craft process', cont: '(continued)' },
};

function resolve(t: LocalText | undefined, lang: Lang): string {
  if (!t) return '';
  if (typeof t === 'string') return t;
  return (lang === 'en' ? t.en : undefined) || t.vi;
}

function decode(s: string): string {
  return s
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function stripTags(s: string): string {
  return decode(s.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
}

/** Tách historyHtml thành các mục { tiêu đề h2/h3, đoạn văn } – bỏ qua ảnh trong bài. */
function sectionsFromHtml(html: string): { title: string; paragraphs: string[] }[] {
  const out: { title: string; paragraphs: string[] }[] = [];
  const re = /<(h[1-4]|p|li)[^>]*>([\s\S]*?)<\/\1>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    const tag = m[1].toLowerCase();
    const text = stripTags(m[2]);
    if (!text) continue;
    if (tag.startsWith('h')) {
      out.push({ title: text.replace(/^\d+[.)]\s*/, ''), paragraphs: [] });
    } else {
      if (!out.length) out.push({ title: '', paragraphs: [] });
      out[out.length - 1].paragraphs.push(tag === 'li' ? `• ${text}` : text);
    }
  }
  return out.filter((s) => s.paragraphs.length);
}

/** Chia đoạn văn thành nhiều trang, mỗi trang tối đa ~MAX_CHARS ký tự (cắt theo câu). */
function paginate(paragraphs: string[]): string[] {
  const pages: string[] = [];
  let cur = '';
  const add = (piece: string, newParagraph: boolean) => {
    const joined = cur ? cur + (newParagraph ? '\n' : ' ') + piece : piece;
    if (joined.length > MAX_CHARS && cur) {
      pages.push(cur);
      cur = piece;
    } else {
      cur = joined;
    }
  };
  for (const raw of paragraphs) {
    const p = raw.trim();
    if (!p) continue;
    if (p.length <= MAX_CHARS) {
      add(p, true);
      continue;
    }
    const sentences = p.match(/[^.!?…]+[.!?…]+["”)]?\s*|[^.!?…]+$/g) ?? [p];
    sentences.forEach((s, i) => add(s.trim(), i === 0));
  }
  if (cur) pages.push(cur);
  return pages;
}

export function buildStoryPages(village: Village, lang: Lang): StoryPage[] {
  const custom = village.storyPages;
  const L = LABELS[lang];
  let raw: StoryPage[] = [];

  if (custom?.length) {
    raw = custom.map((p) => ({
      title: resolve(p.title, lang),
      text: resolve(p.text, lang),
      image: p.image,
      imageCaption: p.imageCaption ? resolve(p.imageCaption, lang) : undefined,
      imageSize: p.imageSize,
      secondImage: p.secondImage && { ...p.secondImage, alt: resolve(p.secondImage.alt, lang) },
    }));
  } else {
    const html = (lang === 'en' ? village.historyHtml?.en : undefined) || (lang === 'vi' ? village.historyHtml?.vi : undefined);
    const sections = html ? sectionsFromHtml(html) : [];

    if (sections.length) {
      for (const s of sections) {
        paginate(s.paragraphs).forEach((text, i) => {
          const title = s.title || L.history;
          raw.push({ title: i === 0 ? title : `${title} ${L.cont}`, text });
        });
      }
    } else {
      const history = resolve(village.history, lang);
      paginate(history.split(/\n+/)).forEach((text, i) =>
        raw.push({ title: i === 0 ? L.history : `${L.history} ${L.cont}`, text })
      );
    }

    const hasProcess = sections.some((s) => /quy trình|process/i.test(s.title));
    const steps = village.process.steps[lang] ?? village.process.steps.vi;
    if (!hasProcess && steps?.length) {
      const title = resolve(village.process.title, lang) || L.process;
      paginate(steps.map((s, i) => `${i + 1}. ${s}`)).forEach((text, i) =>
        raw.push({ title: i === 0 ? title : `${title} ${L.cont}`, text })
      );
    }
  }

  // Gán ảnh: trang nào chưa khai báo ảnh thì lấy theo chỉ số trang (cố định)
  return raw.map((p, i) => ({ ...p, image: p.image ?? getBookImageAt(village, i) }));
}
