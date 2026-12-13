import type { Language } from '@/context/LanguageContext';
import type { ChapterKey, Localized } from '@/data/editorial/types';
import { fixViText } from '@/utils/vnText';

/** Ngôn ngữ dùng cho nhãn giao diện. `sign` dùng nhãn tiếng Việt (theo cơ chế hiện có). */
export type UiLang = 'vi' | 'en' | 'ja';

export function toUiLang(language: Language): UiLang {
  if (language === 'en' || language === 'ja') return language;
  return 'vi';
}

/** Chọn chuỗi theo ngôn ngữ, có dự phòng: ja → en → vi, en → vi, sign → vi. */
export function pick(text: Partial<Localized> | undefined, language: Language): string {
  if (!text) return '';
  let value: string | undefined;
  if (language === 'en') value = text.en ?? text.vi;
  else if (language === 'ja') value = text.ja ?? text.en ?? text.vi;
  else if (language === 'sign') value = text.sign ?? text.vi;
  else value = text.vi;
  return fixViText(value ?? '');
}

/** Ngôn ngữ thực sự của chuỗi được hiển thị (để gán thuộc tính lang cho trình đọc màn hình). */
export function pickedLang(text: Partial<Localized> | undefined, language: Language): 'vi' | 'en' | 'ja' {
  if (!text) return 'vi';
  if (language === 'en') return text.en ? 'en' : 'vi';
  if (language === 'ja') return text.ja ? 'ja' : text.en ? 'en' : 'vi';
  return 'vi';
}

export const CHAPTER_DEFAULTS: Record<ChapterKey, { kicker: Localized; title: Localized }> = {
  portrait: {
    kicker: { vi: 'Chân dung nghệ nhân', en: 'Portrait of the artisan', ja: '職人の肖像' },
    title: { vi: 'Người giữ hồn di sản', en: 'Keeper of the heritage', ja: '伝統の魂を守る人' },
  },
  life: {
    kicker: { vi: 'Câu chuyện cuộc đời', en: 'A life story', ja: '人生の物語' },
    title: { vi: 'Hành trình cùng nghề truyền thống', en: 'A journey with a traditional craft', ja: '伝統工芸とともに歩む道' },
  },
  craft: {
    kicker: { vi: 'Kỹ thuật & quy trình', en: 'Technique & process', ja: '技法と工程' },
    title: { vi: 'Nghệ thuật phía sau tác phẩm', en: 'The art behind the work', ja: '作品の裏にある技' },
  },
  voices: {
    kicker: { vi: 'Lời kể', en: 'Spoken memories', ja: '語り' },
    title: { vi: 'Những lời kể còn lại', en: 'The words that remain', ja: '残された言葉' },
  },
  legacy: {
    kicker: { vi: 'Truyền nghề', en: 'Passing it on', ja: '継承' },
    title: { vi: 'Người tiếp nối di sản', en: 'Carrying the heritage forward', ja: '伝統を受け継ぐ人々' },
  },
};

const UI = {
  vi: {
    chapter: 'Chương',
    contents: 'Mục lục',
    cover: 'Bìa sách',
    closing: 'Khép lại',
    collection: 'Bộ sưu tập Di sản Huế',
    start: 'Bắt đầu khám phá',
    listen: 'Nghe lời kể',
    age: 'Tuổi',
    years: 'Gắn bó với nghề',
    yearsValue: (n: number) => `${n} năm`,
    hometown: 'Quê quán',
    readMode: 'Đọc sách',
    experienceMode: 'Trải nghiệm',
    modeLabel: 'Chế độ xem',
    itinerary: 'Xem lộ trình',
    booking: 'Đặt lịch trải nghiệm',
    prev: 'Chương trước',
    next: 'Chương tiếp theo',
    pending: 'Nội dung chương này đang được cập nhật.',
    pendingShort: 'Đang cập nhật',
    noRecording: 'Chưa có bản ghi lời kể',
    noRecordingHint: 'Bản ghi âm của nghệ nhân sẽ được bổ sung khi có tư liệu thực tế.',
    play: 'Nghe lời kể',
    pause: 'Tạm dừng',
    seek: 'Vị trí phát',
    transcript: 'Lời kể',
    spokenIn: 'Bản ghi bằng tiếng Việt',
    translated: 'Bản ghi bằng tiếng Việt · phụ đề dịch',
    jumpTo: 'Nghe từ đoạn này',
    closingTitle: 'Khép lại cuốn sách',
    closingQuote: 'Mỗi làng nghề là một câu chuyện. Mỗi nghệ nhân là một người lưu giữ ký ức của thời gian.',
    backToTop: 'Về đầu cuốn sách',
    otherVillages: 'Khám phá làng nghề khác',
    allVillages: 'Tất cả làng nghề',
    vr: 'Tham quan VR360',
    map: 'Xem bản đồ',
    closeVr: 'Đóng VR360',
    progress: 'Tiến độ đọc',
    openMenu: 'Mở mục lục',
    closeMenu: 'Đóng mục lục',
    language: 'Ngôn ngữ',
    page: 'Trang',
    timelineNote: 'Ghi chú',
    by: 'Nghệ nhân',
    experienceTitle: 'Trải nghiệm làm nghề',
    experienceHint: 'Tự tay thử các công đoạn của nghề truyền thống.',
    backToBook: 'Quay lại cuốn sách',
  },
  en: {
    chapter: 'Chapter',
    contents: 'Contents',
    cover: 'Cover',
    closing: 'Epilogue',
    collection: 'Hue Heritage Collection',
    start: 'Begin the journey',
    listen: 'Listen to the story',
    age: 'Age',
    years: 'Years in the craft',
    yearsValue: (n: number) => `${n} years`,
    hometown: 'Hometown',
    readMode: 'Read the book',
    experienceMode: 'Experience',
    modeLabel: 'View mode',
    itinerary: 'View itinerary',
    booking: 'Book a workshop',
    prev: 'Previous chapter',
    next: 'Next chapter',
    pending: 'This chapter is being updated.',
    pendingShort: 'Coming soon',
    noRecording: 'No recording yet',
    noRecordingHint: "The artisan's recorded story will be added once real material is available.",
    play: 'Play the story',
    pause: 'Pause',
    seek: 'Playback position',
    transcript: 'Transcript',
    spokenIn: 'Recorded in Vietnamese',
    translated: 'Recorded in Vietnamese · translated transcript',
    jumpTo: 'Play from this line',
    closingTitle: 'Closing the book',
    closingQuote: 'Every craft village is a story. Every artisan is a keeper of the memory of time.',
    backToTop: 'Back to the cover',
    otherVillages: 'Explore other villages',
    allVillages: 'All craft villages',
    vr: 'VR360 tour',
    map: 'View map',
    closeVr: 'Close VR360',
    progress: 'Reading progress',
    openMenu: 'Open contents',
    closeMenu: 'Close contents',
    language: 'Language',
    page: 'Page',
    timelineNote: 'Note',
    by: 'Artisan',
    experienceTitle: 'Try the craft',
    experienceHint: 'Try the steps of the traditional craft yourself.',
    backToBook: 'Back to the book',
  },
  ja: {
    chapter: '第',
    contents: '目次',
    cover: '表紙',
    closing: '終章',
    collection: 'フエ伝統工芸コレクション',
    start: '物語をはじめる',
    listen: '語りを聞く',
    age: '年齢',
    years: '職人歴',
    yearsValue: (n: number) => `${n}年`,
    hometown: '出身',
    readMode: '本を読む',
    experienceMode: '体験',
    modeLabel: '表示モード',
    itinerary: '行程を見る',
    booking: 'ワークショップ予約',
    prev: '前の章',
    next: '次の章',
    pending: 'この章は準備中です。',
    pendingShort: '準備中',
    noRecording: '録音はまだありません',
    noRecordingHint: '職人の語りの録音は、資料が揃い次第追加されます。',
    play: '語りを再生',
    pause: '一時停止',
    seek: '再生位置',
    transcript: '語りの文字起こし',
    spokenIn: 'ベトナム語の録音',
    translated: 'ベトナム語の録音・翻訳字幕',
    jumpTo: 'ここから再生',
    closingTitle: '本を閉じる',
    closingQuote: 'ひとつの工芸村はひとつの物語。ひとりの職人は、時の記憶を守る人。',
    backToTop: '表紙に戻る',
    otherVillages: 'ほかの工芸村へ',
    allVillages: 'すべての工芸村',
    vr: 'VR360ツアー',
    map: '地図を見る',
    closeVr: 'VR360を閉じる',
    progress: '読書の進み具合',
    openMenu: '目次を開く',
    closeMenu: '目次を閉じる',
    language: '言語',
    page: 'ページ',
    timelineNote: '注記',
    by: '職人',
    experienceTitle: '工芸体験',
    experienceHint: '伝統工芸の工程を自分で体験してみましょう。',
    backToBook: '本に戻る',
  },
};

export type UiCopy = (typeof UI)['vi'];

export function getUiCopy(language: Language): UiCopy {
  return UI[toUiLang(language)];
}

/** "01", "02"… */
export const chapterNumber = (index: number) => String(index + 1).padStart(2, '0');

/** Nhãn chương: "Chương 01" / "Chapter 01" / "第01章" */
export function chapterLabel(language: Language, index: number): string {
  const n = chapterNumber(index);
  return toUiLang(language) === 'ja' ? `第${n}章` : `${getUiCopy(language).chapter} ${n}`;
}
