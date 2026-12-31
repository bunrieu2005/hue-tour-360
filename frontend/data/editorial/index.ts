import { villages, type Village } from '@/data/villages';
import { VILLAGE_METADATA } from '@/data/villageDisplay';
import { buildSinhPaintingEditorial } from './sinh-painting';
import type { EditorialImage, Localized, VillageEditorial } from './types';

export * from './types';

/**
 * Sổ đăng ký sách di sản theo villageId.
 * Thêm làng mới: tạo file `data/editorial/<village-id>.ts` theo mẫu sinh-painting.ts
 * rồi đăng ký vào đây. Giao diện không cần thay đổi.
 */
const BUILDERS: Record<string, (village: Village) => VillageEditorial> = {
  'sinh-painting': buildSinhPaintingEditorial,
};

/** Ảnh nghệ nhân đã có sẵn trong dự án (trước đây khai báo trong VillageTour). */
const PORTRAITS: Record<string, Omit<EditorialImage, 'alt'>> = {
  'thanh-tien-paper-flower': { src: '/hoagiaythanhtien-img/nghenhanvoice-hoa-giay.webp', width: 1200, height: 1200, focus: '50% 20%' },
  'thuy-xuan-incense': { src: '/huongthuyxuan-img/nghenhanvoice-huong-thuy-xuan.webp', width: 1200, height: 1200, focus: '50% 20%' },
  'phuoc-tich-pottery': { src: '/gomphuoctich-img/nghenhanvoice-gpt.png', width: 406, height: 361, focus: '50% 25%' },
  'a-luoi-weaving': { src: '/detaluoi-img/nghenhanvoice-aluoi.png', width: 609, height: 699, focus: '50% 20%' },
};

const CRAFTS: Record<string, Localized> = {
  'sinh-painting': { vi: 'Tranh dân gian', en: 'Folk painting' },
  'thanh-tien-paper-flower': { vi: 'Hoa giấy', en: 'Paper flowers' },
  'thuy-xuan-incense': { vi: 'Hương trầm', en: 'Incense' },
  'non-la-conical-hat': { vi: 'Nón lá', en: 'Conical hats' },
  'phuoc-tich-pottery': { vi: 'Gốm cổ', en: 'Pottery' },
  'a-luoi-weaving': { vi: 'Dệt zèng', en: 'Zeng weaving' },
};

/** "Nghệ nhân Lương Thanh Hiền - Gốm Phước Tích" → "Lương Thanh Hiền" */
export function cleanArtisanName(raw: string): string {
  return raw
    .replace(/^\s*Nghệ nhân\s+/i, '')
    .split(/\s+[-–—]\s+/)[0]
    .trim();
}

/** "45 năm" → 45; chuỗi không phải số năm → undefined */
function parseYears(experience: string): number | undefined {
  const match = experience.match(/^\s*(\d+)\s*năm\s*$/i);
  return match ? Number(match[1]) : undefined;
}

/** Sách tối thiểu dựng hoàn toàn từ dữ liệu villages.ts — không thêm nội dung mới. */
function buildFallbackEditorial(village: Village, volume: number): VillageEditorial {
  const { artisan } = village;
  const name = cleanArtisanName(artisan.name);
  const portrait = PORTRAITS[village.id];
  const years = parseYears(artisan.experience);

  return {
    villageId: village.id,
    volume,
    villageName: village.name,
    craft: CRAFTS[village.id] ?? village.process.title,
    artisan: {
      name,
      title: { vi: 'Nghệ nhân', en: 'Artisan' },
      portrait: portrait
        ? { ...portrait, alt: { vi: `Chân dung nghệ nhân ${name}`, en: `Portrait of artisan ${name}` } }
        : undefined,
      age: artisan.age > 0 ? artisan.age : undefined,
      yearsOfExperience: years,
      experienceText: years === undefined && artisan.experience ? { vi: artisan.experience } : undefined,
      summary: artisan.story?.vi?.trim() ? artisan.story : undefined,
    },
    cover: { tagline: village.description },
    chapters: {
      portrait: { blocks: [{ type: 'profile' }] },
      life: {
        title: { vi: 'Câu chuyện làng nghề', en: 'The story of the village' },
        blocks: village.historyHtml?.vi
          ? [{ type: 'html', html: village.historyHtml, fallback: village.history }]
          : [{ type: 'paragraph', text: village.history }],
      },
      craft: {
        blocks: [
          { type: 'steps', title: village.process.title, items: village.process.steps.vi.map((vi, i) => ({ vi, en: village.process.steps.en[i] })) },
          { type: 'pending' },
        ],
      },
      voices: {
        tone: 'ink',
        blocks: [{ type: 'audio', title: { vi: `Lời kể của nghệ nhân ${name}`, en: `In the words of artisan ${name}` } }],
      },
    },
  };
}

export function getVillageEditorial(villageId: string): VillageEditorial | undefined {
  const index = villages.findIndex((v) => v.id === villageId);
  if (index < 0) return undefined;
  const village = villages[index];
  const book = BUILDERS[villageId]?.(village) ?? buildFallbackEditorial(village, index + 1);
  const tag = VILLAGE_METADATA[villageId]?.heritageTag;
  return { ...book, heritageTag: book.heritageTag ?? (tag ? { vi: tag.vi, en: tag.en, sign: tag.sign } : undefined) };
}
