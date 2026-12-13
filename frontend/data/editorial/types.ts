/**
 * HueCraft – Heritage Editorial Book
 * Kiểu dữ liệu dùng chung cho "cuốn sách di sản" của mọi làng nghề.
 * Giao diện (features/editorial) chỉ đọc dữ liệu theo các kiểu này —
 * không viết cứng nội dung của bất kỳ làng nào vào component.
 */

/** Chuỗi đa ngôn ngữ. `vi` bắt buộc; thiếu ngôn ngữ khác sẽ dùng bản dự phòng. */
export interface Localized {
  vi: string;
  en?: string;
  ja?: string;
  /** Ngôn ngữ ký hiệu (mô tả trực quan ngắn). Thiếu thì dùng `vi`. */
  sign?: string;
}

export interface EditorialImage {
  src: string;
  alt: Localized;
  caption?: Localized;
  /** Kích thước gốc — giúp next/image giữ tỷ lệ, tránh nhảy bố cục. */
  width: number;
  height: number;
  /** Vị trí lấy nét khi ảnh bị cắt (object-position), ví dụ "50% 20%". */
  focus?: string;
}

export interface TranscriptLine {
  /** Thời điểm (giây) dòng lời kể bắt đầu trong file audio. */
  time: number;
  text: Localized;
}

export type EditorialBlock =
  /** Đoạn mở đầu cỡ lớn, có chữ cái đầu trang trí. */
  | { type: 'lead'; text: Localized }
  | { type: 'paragraph'; text: Localized }
  | { type: 'heading'; text: Localized; kicker?: Localized }
  /** Trích dẫn. `attribution` cho biết ai nói — chỉ dùng lời thật đã có trong dữ liệu. */
  | { type: 'quote'; text: Localized; attribution?: Localized; size?: 'md' | 'lg' }
  /** Ảnh đơn. `wide` tràn rộng hơn cột chữ. */
  | { type: 'figure'; image: EditorialImage; layout?: 'column' | 'wide' }
  /** Ảnh + chữ xen kẽ trái/phải kiểu tạp chí. */
  | {
      type: 'feature';
      image: EditorialImage;
      kicker?: Localized;
      heading: Localized;
      body: Localized[];
      reverse?: boolean;
    }
  | { type: 'timeline'; title?: Localized; note?: Localized; items: { when: Localized; text: Localized }[] }
  | { type: 'steps'; title?: Localized; items: Localized[] }
  | { type: 'gallery'; title?: Localized; images: EditorialImage[] }
  /** Bộ sự kiện ngắn (nhãn – giá trị), ví dụ phần "Người tiếp nối". */
  | { type: 'notes'; items: { label: Localized; text: Localized }[] }
  /** Lời kể audio. Không có `src` → hiển thị trạng thái "chưa có bản ghi". */
  | {
      type: 'audio';
      src?: string;
      title: Localized;
      /** Ngôn ngữ của giọng nói trong file audio. */
      spokenLanguage?: 'vi' | 'en';
      transcript?: TranscriptLine[];
    }
  | { type: 'video'; src: string; poster?: string; caption?: Localized }
  /** HTML tĩnh có sẵn trong dữ liệu dự án (historyHtml) — chỉ dùng nguồn nội bộ tin cậy. */
  | { type: 'html'; html: Partial<Localized>; fallback?: Localized }
  /** Khối giới thiệu nghệ nhân (ảnh + thông tin) — lấy từ `artisan` của cuốn sách. */
  | { type: 'profile' }
  /** Nội dung đang được cập nhật. */
  | { type: 'pending'; text?: Localized };

/** Năm chương cố định của concept; làng nào chưa có chương nào sẽ hiện "đang cập nhật". */
export const CHAPTER_KEYS = ['portrait', 'life', 'craft', 'voices', 'legacy'] as const;
export type ChapterKey = (typeof CHAPTER_KEYS)[number];

export interface EditorialChapter {
  /** Ghi đè tiêu đề mặc định của chương (nếu nội dung làng khác trọng tâm). */
  title?: Localized;
  subtitle?: Localized;
  /** Nền giấy (sáng) hoặc nền mực (tối). */
  tone?: 'paper' | 'ink';
  blocks: EditorialBlock[];
}

export interface EditorialArtisan {
  /** Họ tên không kèm danh xưng, ví dụ "Kỳ Hữu Phước". */
  name: string;
  /** Danh xưng hiển thị phía trên tên, ví dụ "Nghệ nhân". */
  title?: Localized;
  portrait?: EditorialImage;
  age?: number;
  yearsOfExperience?: number;
  /** Chuỗi kinh nghiệm gốc khi không quy đổi được thành số năm. */
  experienceText?: Localized;
  hometown?: Localized;
  summary?: Localized;
  quote?: Localized;
}

export interface VillageEditorial {
  villageId: string;
  /** Số tập trong bộ sưu tập (VOL.01…). */
  volume: number;
  villageName: Localized;
  /** Nhãn chuyên mục, ví dụ "Tranh dân gian". */
  craft: Localized;
  heritageTag?: Localized;
  artisan: EditorialArtisan;
  cover: {
    tagline?: Localized;
  };
  chapters: Partial<Record<ChapterKey, EditorialChapter>>;
  /** Có trải nghiệm VR360 cho làng này hay không. */
  hasVR360?: boolean;
}
