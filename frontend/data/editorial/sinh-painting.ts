import type { Village } from '@/data/villages';
import type { EditorialImage, Localized, VillageEditorial } from './types';

/**
 * VOL.01 – Làng Tranh Sình · Nghệ nhân Kỳ Hữu Phước
 *
 * Nguồn nội dung (không bổ sung thông tin ngoài dữ liệu dự án):
 * - data/villages.ts: description, history, historyHtml, artisan, process
 * - Lời kể audio /voice/voiceLangsinhmp3.mp3 và phụ đề (trước đây nằm trong VillageTour)
 * - Ảnh trong /public/tranhlangsinh-img; chú thích chỉ mô tả những gì thấy trong ảnh
 *   và tên tác phẩm in trên tranh / đã dùng trong VillageVRTour.
 * Bản tiếng Anh là bản dịch của chính các nội dung trên.
 */

const L = (vi: string, en: string): Localized => ({ vi, en });

const IMG = '/tranhlangsinh-img';

const portrait: EditorialImage = {
  src: `${IMG}/nghenhanvoice-lang-sinh.webp`,
  alt: L('Bên bàn trà tại xưởng tranh của nghệ nhân Kỳ Hữu Phước', 'By the tea table at artisan Ky Huu Phuoc’s print workshop'),
  width: 1200,
  height: 1200,
  focus: '50% 18%',
};

const workshopGate: EditorialImage = {
  src: `${IMG}/bao-lang-sinh-2.png`,
  alt: L(
    'Du khách trước xưởng tranh dân gian làng Sình của nghệ nhân Kỳ Hữu Phước',
    "Visitors in front of artisan Ky Huu Phuoc's Sinh folk painting workshop",
  ),
  caption: L(
    'Biển hiệu “Tranh dân gian làng Sình – Nghệ nhân Kỳ Hữu Phước” trước xưởng tranh, nơi du khách tìm về.',
    'The sign “Sinh village folk paintings – Artisan Ky Huu Phuoc” above the workshop where visitors gather.',
  ),
  width: 700,
  height: 487,
};

const workshopInterior: EditorialImage = {
  src: `${IMG}/tranhlangsinh-vr2.png`,
  alt: L('Không gian bên trong xưởng tranh làng Sình', 'Inside the Sinh painting workshop'),
  caption: L(
    'Bên trong xưởng: tranh treo kín vách, bàn ghế sẵn sàng đón khách ngồi trải nghiệm.',
    'Inside the workshop: paintings cover the walls, with tables ready for visitors to try the craft.',
  ),
  width: 2568,
  height: 1926,
};

const woodblocks: EditorialImage = {
  src: `${IMG}/tranhlangsinh-vr2.2.png`,
  alt: L('Bộ bản khắc gỗ 12 con giáp xếp thành vòng tròn', 'A set of twelve zodiac woodblocks arranged in a circle'),
  caption: L('Bộ bản khắc gỗ 12 con giáp trưng bày tại xưởng.', 'The twelve-zodiac woodblock set displayed at the workshop.'),
  width: 1920,
  height: 2560,
  focus: '50% 45%',
};

const toolsTable: EditorialImage = {
  src: `${IMG}/bao-lang-sinh-1.png`,
  alt: L(
    'Bản khắc gỗ, dụng cụ và những bức tranh làng Sình đang tô màu',
    'Woodblocks, tools and Sinh paintings in the middle of being coloured',
  ),
  caption: L(
    'Bản khắc, dụng cụ và những tờ tranh đang tô màu dở trên mặt chõng tre.',
    'Woodblocks, tools and half-coloured prints laid out on a bamboo bed.',
  ),
  width: 712,
  height: 411,
};

const batAm = (file: string, n: string, focus?: string): EditorialImage => ({
  src: `${IMG}/${file}`,
  alt: L(`Tranh làng Sình – bộ Bát Âm, bức ${n}`, `Sinh painting – Bat Am (Eight Sounds) series, panel ${n}`),
  caption: L(`Bộ tranh Bát Âm · bức ${n}`, `Bat Am (Eight Sounds) series · panel ${n}`),
  width: 1920,
  height: 2560,
  focus,
});

const painting = (file: string, vi: string, en: string): EditorialImage => ({
  src: `${IMG}/${file}`,
  alt: L(`Tranh làng Sình: ${vi}`, `Sinh painting: ${en}`),
  caption: L(vi, en),
  width: 2568,
  height: 1926,
});

const zodiacCalendar: EditorialImage = {
  src: `${IMG}/tranhlangsinh-vr2.3.png`,
  alt: L('Lịch 12 con giáp năm 2027 mang phong cách tranh làng Sình', 'A 2027 twelve-zodiac calendar in the Sinh painting style'),
  caption: L(
    'Lịch 12 con giáp năm 2027 mang phong cách tranh làng Sình, trưng bày tại xưởng.',
    'A 2027 twelve-zodiac calendar in the Sinh painting style, on display at the workshop.',
  ),
  width: 1920,
  height: 2560,
};

const bachTueDo: EditorialImage = {
  src: `${IMG}/tranhlangsinh-vr2.4.png`,
  alt: L('Bảng Bách Tuế Đồ 2026 treo tại xưởng', 'The 2026 Bach Tue Do (hundred-year chart) hanging at the workshop'),
  caption: L('Bách Tuế Đồ 2026 treo tại xưởng tranh.', 'The 2026 Bach Tue Do (hundred-year chart) at the workshop.'),
  width: 1920,
  height: 2560,
};

const ARTISAN_VOICE = L('— Nghệ nhân Kỳ Hữu Phước', '— Artisan Ky Huu Phuoc');

export function buildSinhPaintingEditorial(village: Village): VillageEditorial {
  const { artisan, process } = village;

  return {
    villageId: village.id,
    volume: 1,
    villageName: village.name,
    craft: L('Tranh dân gian', 'Folk painting'),
    artisan: {
      name: 'Kỳ Hữu Phước',
      title: L('Nghệ nhân', 'Artisan'),
      portrait,
      age: artisan.age,
      yearsOfExperience: 50,
      hometown: L('Làng Sình, Huế', 'Sinh village, Hue'),
      summary: L(
        'Sinh ra trong gia đình có truyền thống làm tranh nhiều đời tại làng Sình, nghệ nhân Kỳ Hữu Phước đã gắn bó với nghề hơn 50 năm. Ông là một trong số ít người còn giữ bí quyết pha chế màu tự nhiên từ lá, hoa và khoáng vật.',
        'Born into a family that has made paintings in Sinh village for generations, artisan Ky Huu Phuoc has devoted more than 50 years to the craft. He is one of the few who still keep the secret of mixing natural pigments from leaves, flowers and minerals.',
      ),
      quote: L(
        'Mỗi nét vẽ, mỗi màu sắc đều mang trong mình tâm hồn của người nghệ nhân.',
        "Each stroke, each colour carries the artisan's soul.",
      ),
    },
    cover: {
      tagline: L(
        'Hơn năm mươi năm gìn giữ những bản khắc gỗ và sắc màu tự nhiên của tranh dân gian làng Sình.',
        'More than fifty years safeguarding the woodblocks and natural colours of Sinh folk painting.',
      ),
    },
    hasVR360: true,
    chapters: {
      portrait: {
        blocks: [{ type: 'profile' }],
      },

      life: {
        blocks: [
          {
            type: 'quote',
            size: 'md',
            text: L(
              'Nghề này của cha ông để lại, có từ hàng trăm năm trước, gắn liền với vùng đất Lại Ân bên dòng sông Hương.',
              'This craft was handed down by our ancestors hundreds of years ago, bound to the land of Lai An beside the Perfume River.',
            ),
            attribution: ARTISAN_VOICE,
          },
          {
            type: 'lead',
            text: L(
              'Làng Sình nằm ở thôn Lại Ân, ven sông Hương, liền kề ngã ba nơi sông Hương hợp với sông Bồ. Nghệ nhân Kỳ Hữu Phước sinh ra trong một gia đình có truyền thống làm tranh nhiều đời tại đây.',
              'Sinh village lies in Lai An hamlet on the Perfume River, beside the confluence where the Perfume meets the Bo River. Artisan Ky Huu Phuoc was born here into a family that has made paintings for generations.',
            ),
          },
          { type: 'figure', layout: 'wide', image: workshopGate },
          {
            type: 'paragraph',
            text: L(
              'Hơn năm mươi năm qua, ông gắn bó với nghề cha ông để lại. Tranh Sình vốn là loại tranh thờ cúng, phổ biến trong các dịp lễ Tết và cầu an — với người nghệ nhân, mỗi bức tranh còn là lời cầu nguyện gửi đến tổ tiên.',
              'For more than fifty years he has kept the craft his forebears left behind. Sinh paintings are ritual pictures, used at Tet and in blessing ceremonies — and for the artisan, each one is also a prayer sent to the ancestors.',
            ),
          },
          {
            type: 'timeline',
            title: L('Dấu mốc của làng nghề', 'Milestones of the craft village'),
            note: L(
              'Các mốc thời gian riêng trong cuộc đời nghệ nhân đang được cập nhật.',
              "Milestones from the artisan's own life are being documented.",
            ),
            items: [
              {
                when: L('Thế kỷ XV', '15th century'),
                text: L(
                  'Cư dân từ các vùng lân cận tìm đến lập nên làng Sình. Có thời điểm, làng là một trong những trung tâm buôn bán sầm uất bậc nhất xứ kinh kỳ.',
                  'Settlers from neighbouring regions founded Sinh village, which at one time was among the busiest trading hubs of the capital region.',
                ),
              },
              {
                when: L('Triều Nguyễn', 'Nguyen dynasty'),
                text: L('Làng từng cung cấp tranh trang trí cho Hoàng cung.', 'The village supplied decorative paintings to the Royal Court.'),
              },
              {
                when: L('Hơn 400 năm', 'Over 400 years'),
                text: L(
                  'Nghề tranh được gìn giữ qua nhiều thế hệ, gắn với lễ Tết và tín ngưỡng cầu an.',
                  'The painting craft has been kept alive through many generations, tied to Tet and blessing rituals.',
                ),
              },
              {
                when: L('Hôm nay', 'Today'),
                text: L(
                  'Du khách tìm về làng để tự tay trải nghiệm các công đoạn làm tranh và nghe nghệ nhân chia sẻ câu chuyện.',
                  'Visitors come to the village to try each step of painting-making and hear the artisans tell their stories.',
                ),
              },
            ],
          },
          { type: 'figure', layout: 'column', image: workshopInterior },
        ],
      },

      craft: {
        blocks: [
          {
            type: 'lead',
            text: L(
              'Tranh Sình được in từ bản khắc gỗ lên giấy dó, rồi tô màu thủ công bằng màu tự nhiên — đỏ từ gạch son, vàng từ nghệ, xanh từ lá cây, đen từ than.',
              'Sinh paintings are printed from carved woodblocks onto do paper, then coloured by hand with natural pigments — red from cinnabar, yellow from turmeric, green from leaves, black from charcoal.',
            ),
          },
          {
            type: 'feature',
            image: woodblocks,
            kicker: L('Công cụ', 'Tools'),
            heading: L('Bản khắc gỗ', 'The woodblock'),
            body: [
              L(
                'Hoa văn được khắc trên bản gỗ theo những mẫu truyền thống đã lưu truyền qua nhiều đời.',
                'Patterns are carved into wooden blocks following traditional designs passed down through generations.',
              ),
              L(
                'Bản khắc được in lên giấy dó bằng mực đen làm từ bồ hóng và keo thực vật.',
                'The block is printed onto do paper with black ink made from soot and plant glue.',
              ),
            ],
          },
          {
            type: 'feature',
            reverse: true,
            image: toolsTable,
            kicker: L('Nguyên liệu', 'Materials'),
            heading: L('Giấy dó và màu tự nhiên', 'Do paper and natural colour'),
            body: [
              L('Giấy dó là loại giấy thủ công mịn, bền và thấm màu tốt.', 'Do paper is a fine, durable handmade paper that absorbs colour well.'),
              L(
                'Màu được pha từ thiên nhiên: đỏ từ gạch son, vàng từ nghệ, xanh từ lá cây, đen từ than.',
                'Colours come from nature: red from cinnabar, yellow from turmeric, green from leaves, black from charcoal.',
              ),
            ],
          },
          {
            type: 'steps',
            title: process.title,
            items: process.steps.vi.map((vi, i) => ({ vi, en: process.steps.en[i] })),
          },
          {
            type: 'feature',
            image: batAm('tranhlangsinh-vr2.1.7.png', 'II', '50% 35%'),
            kicker: L('Bí quyết nghề', 'Secrets of the craft'),
            heading: L('Nhạt trước, đậm sau', 'Light first, dark last'),
            body: [
              L(
                'Từng vùng màu được tô thủ công theo thứ tự nhạt trước, đậm sau, rồi hoàn thiện chi tiết và phơi khô tự nhiên.',
                'Each area is coloured by hand from light to dark shades, then the details are finished and the painting dries naturally.',
              ),
              L(
                'Nghệ nhân Kỳ Hữu Phước là một trong số ít người còn giữ bí quyết pha chế màu tự nhiên từ lá, hoa và khoáng vật.',
                'Artisan Ky Huu Phuoc is one of the few who still keep the secret of mixing natural pigments from leaves, flowers and minerals.',
              ),
            ],
          },
          {
            type: 'gallery',
            title: L('Tác phẩm treo trong xưởng', 'Works on the workshop walls'),
            images: [
              painting('tranhlangsinh-vr2.1.4.png', 'Thời vụ – Trâu đạp lúa', 'Seasons – Buffalo threshing rice'),
              painting('tranhlangsinh-vr2.1.3.png', 'Thời vụ – Thu hoạch', 'Seasons – Harvest'),
              painting('tranhlangsinh-vr2.1.5.png', 'Trò chơi dân gian – Kéo co', 'Folk games – Tug of war'),
              painting('tranhlangsinh-vr2.1.10.png', 'Phụ nữ – Chăm sóc', 'Women – Caring'),
              painting('tranhlangsinh-vr2.1.1.png', 'Côn trùng – Vịt, tôm', 'Creatures – Ducks and shrimp'),
              painting('tranhlangsinh-vr2.1.2.png', 'Côn trùng – Ve, kiến', 'Creatures – Cicada and ants'),
              batAm('tranhlangsinh-vr2.1.6.png', 'I'),
              batAm('tranhlangsinh-vr2.1.8.png', 'III'),
              batAm('tranhlangsinh-vr2.1.9.png', 'IV'),
            ],
          },
        ],
      },

      voices: {
        tone: 'ink',
        blocks: [
          {
            type: 'audio',
            src: '/voice/voiceLangsinhmp3.mp3',
            spokenLanguage: 'vi',
            title: L('Nghệ nhân Kỳ Hữu Phước kể chuyện', 'Artisan Ky Huu Phuoc tells his story'),
            transcript: [
              {
                time: 10,
                text: L(
                  'Xin chào! Tôi là nghệ nhân Kỳ Hữu Phước, đã hơn năm mươi năm gắn bó với tranh làng Sình.',
                  'Hello! I am artisan Ky Huu Phuoc, and I have devoted more than fifty years to Sinh village painting.',
                ),
              },
              {
                time: 15,
                text: L(
                  'Nghề này của cha ông để lại, có từ hàng trăm năm trước, gắn liền với vùng đất Lại Ân bên dòng sông Hương.',
                  'This craft was handed down by our ancestors hundreds of years ago, bound to the land of Lai An beside the Perfume River.',
                ),
              },
              {
                time: 20,
                text: L('Có những năm tháng khó khăn, nghề tranh tưởng chừng mai một.', 'There were hard years when the painting craft seemed about to fade away.'),
              },
              {
                time: 25,
                text: L(
                  'Nhưng tôi vẫn lặng lẽ giữ lấy từng bản khắc gỗ, như giữ lấy hồn cốt của tổ tiên.',
                  'But I quietly kept every carved woodblock, as if keeping the very soul of our ancestors.',
                ),
              },
              {
                time: 30,
                text: L(
                  'Mỗi nét vẽ, mỗi gam màu đều được làm thủ công, từ giấy dó đến màu tự nhiên.',
                  'Every stroke and every shade is made by hand, from the do paper to the natural colours.',
                ),
              },
              { time: 35, text: L('Ngày nay, khách phương xa tìm về ngày một nhiều.', 'Today, more and more visitors come from afar.') },
              {
                time: 40,
                text: L(
                  'Tranh làng Sình lại có dịp sống dậy, mang theo câu chuyện văn hóa của một vùng đất cố đô.',
                  'Sinh paintings have a chance to live again, carrying the cultural story of the ancient capital.',
                ),
              },
            ],
          },
          {
            type: 'quote',
            size: 'lg',
            text: L(
              'Tranh Sình không chỉ là hình vẽ mà còn là câu chuyện văn hóa, là lời cầu nguyện gửi đến tổ tiên.',
              'Sinh paintings are not just images — they are cultural stories, prayers sent to the ancestors.',
            ),
            attribution: ARTISAN_VOICE,
          },
        ],
      },

      legacy: {
        blocks: [
          {
            type: 'lead',
            text: L(
              'Ông đang truyền dạy nghề cho con cháu với mong muốn bảo tồn di sản quý báu mà cha ông để lại.',
              'He is teaching the craft to his children and grandchildren, hoping to preserve the precious heritage of his forebears.',
            ),
          },
          {
            type: 'notes',
            items: [
              {
                label: L('Truyền nghề', 'Passing it on'),
                text: L('Nghề được truyền dạy cho con cháu trong gia đình.', 'The craft is taught to the children and grandchildren of the family.'),
              },
              {
                label: L('Thách thức', 'Challenges'),
                text: L(
                  '“Có những năm tháng khó khăn, nghề tranh tưởng chừng mai một.” — lời nghệ nhân.',
                  '“There were hard years when the painting craft seemed about to fade away.” — the artisan.',
                ),
              },
              {
                label: L('Bảo tồn', 'Preservation'),
                text: L(
                  'Xưởng tranh đón du khách tự tay trải nghiệm các công đoạn, nghe nghệ nhân kể chuyện và mua tranh làm quà.',
                  'The workshop welcomes visitors to try each step, hear the artisan’s stories and take paintings home as gifts.',
                ),
              },
              {
                label: L('Mong muốn', 'Hope'),
                text: L('Gìn giữ di sản quý báu của cha ông cho thế hệ sau.', 'To keep the precious heritage of his ancestors alive for the next generation.'),
              },
            ],
          },
          {
            type: 'quote',
            size: 'md',
            text: L(
              'Ngày nay, khách phương xa tìm về ngày một nhiều. Tranh làng Sình lại có dịp sống dậy, mang theo câu chuyện văn hóa của một vùng đất cố đô.',
              'Today, more and more visitors come from afar. Sinh paintings have a chance to live again, carrying the cultural story of the ancient capital.',
            ),
            attribution: ARTISAN_VOICE,
          },
          {
            type: 'gallery',
            title: L('Tranh Sình trong đời sống hôm nay', 'Sinh painting in everyday life today'),
            images: [zodiacCalendar, bachTueDo],
          },
          {
            type: 'pending',
            text: L(
              'Thông tin về thế hệ kế tiếp và các hoạt động bảo tồn của làng đang được cập nhật.',
              'Details about the next generation and the village’s preservation work are being documented.',
            ),
          },
        ],
      },
    },
  };
}
