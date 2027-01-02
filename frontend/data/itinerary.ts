type Text = { vi: string; en: string };

export interface ItineraryStep {
  time: Text;
  title: Text;
  desc: Text;
  /** hình trong public/; bỏ trống thì dùng hình của làng đang xem */
  art?: { src: string; w: number; h: number };
}

/** NĂM CHẶNG CỦA MỘT BUỔI SÁNG. Sửa giờ và chữ ở đây; hình vẽ bằng scripts/ve-ban-do.mjs (xe, khaytra, bannghe, tuiqua). */
const CHUNG: ItineraryStep[] = [
  {
    time: { vi: '7h30 – 8h00', en: '7:30 – 8:00' },
    title: { vi: 'Lên xe về làng', en: 'Set off for the village' },
    desc: {
      vi: 'Tập trung ở trung tâm thành phố Huế, nghe qua lịch trình rồi lên xe.',
      en: 'Meet in central Hue, hear the plan for the morning and board the bus.',
    },
    art: { src: '/lo-trinh/xe.webp', w: 589, h: 374 },
  },
  {
    time: { vi: '8h00 – 9h00', en: '8:00 – 9:00' },
    title: { vi: 'Dạo làng, nghe chuyện nghề', en: 'Look around, hear the story' },
    desc: {
      vi: 'Xem nơi làm nghề và nghe nghệ nhân kể chuyện của làng.',
      en: 'See where the work is done and listen to the artisan tell the village’s story.',
    },
  },
  {
    time: { vi: '9h00 – 9h30', en: '9:00 – 9:30' },
    title: { vi: 'Nghỉ uống trà', en: 'Tea break' },
    desc: {
      vi: 'Uống trà thảo mộc, ăn bánh mứt Huế, trò chuyện và chụp ảnh.',
      en: 'Herbal tea, Hue cakes and candied fruit, with time to chat and take photos.',
    },
    art: { src: '/lo-trinh/khaytra.webp', w: 525, h: 365 },
  },
  {
    time: { vi: '9h30 – 10h30', en: '9:30 – 10:30' },
    title: { vi: 'Tự tay làm nghề', en: 'Try the craft yourself' },
    desc: {
      vi: 'Làm từng công đoạn cho đến khi ra thành phẩm, có nghệ nhân chỉ bên cạnh.',
      en: 'Work through each step to a finished piece, with the artisan guiding you.',
    },
    art: { src: '/lo-trinh/bannghe.webp', w: 560, h: 400 },
  },
  {
    time: { vi: '10h30 – 11h30', en: '10:30 – 11:30' },
    title: { vi: 'Nhận quà, ra về', en: 'Pack up and head back' },
    desc: {
      vi: 'Gói thành phẩm mang về, mua thêm quà lưu niệm rồi lên xe trở lại Huế.',
      en: 'Wrap up what you made, pick up a souvenir and ride back to Hue.',
    },
    art: { src: '/lo-trinh/tuiqua.webp', w: 445, h: 464 },
  },
];

/** Chặng nào của làng nào cần nói riêng thì ghi đè ở đây, số là thứ tự chặng (0–4). Giờ giấc vẫn dùng chung. */
const RIENG: Record<string, Record<number, Partial<ItineraryStep>>> = {
  'sinh-painting': {
    3: {
      title: { vi: 'Tự tay in tranh', en: 'Print your own picture' },
      desc: { vi: 'Quét mực lên ván khắc, in ra giấy rồi tô màu, có nghệ nhân chỉ bên cạnh.', en: 'Ink the woodblock, print it on paper and colour it in, with the artisan guiding you.' },
    },
  },
  'thanh-tien-paper-flower': {
    1: {
      title: { vi: 'Ngắm hiên hoa, nghe chuyện', en: 'See the flower porches' },
      desc: { vi: 'Xem hoa giấy bày kín hiên nhà và nghe nghệ nhân kể chuyện cành hoa ngũ sắc.', en: 'Porches full of paper blooms, and the artisan’s tale of the five-coloured branch.' },
    },
    3: {
      title: { vi: 'Tự tay ghép hoa', en: 'Put a flower together' },
      desc: { vi: 'Tạo nếp cho cánh, xâu từng lớp vào cuống tre rồi buộc thành cành.', en: 'Crease the petals, thread them onto a bamboo stem and tie your branch.' },
      art: { src: '/lo-trinh/banhoa.webp', w: 560, h: 400 },
    },
    4: {
      desc: { vi: 'Gói hoa mình làm mang về, mua thêm quà lưu niệm rồi lên xe trở lại Huế.', en: 'Wrap up the flowers you made, pick up a souvenir and ride back to Hue.' },
    },
  },
  'thuy-xuan-incense': {
    1: {
      title: { vi: 'Dạo đường hương, nghe chuyện', en: 'Walk the incense road' },
      desc: { vi: 'Ngắm những bó hương xòe như hoa và nghe người làng kể chuyện nghề.', en: 'Incense fanned out like flowers, and stories of the craft from the villagers.' },
    },
    3: {
      title: { vi: 'Tự tay lăn hương', en: 'Roll your own incense' },
      desc: { vi: 'Bốc bột, đặt tăm tre lên ván rồi lăn cho tròn, có người làng chỉ từng chút.', en: 'Take some dough, lay a stick on the board and roll it round, with a villager guiding you.' },
      art: { src: '/lo-trinh/banhuong.webp', w: 560, h: 400 },
    },
    4: {
      desc: { vi: 'Mang cây hương mình lăn về, mua thêm bó hương làm quà rồi lên xe trở lại Huế.', en: 'Take home the incense you rolled, buy a bundle as a gift and ride back to Hue.' },
    },
  },
};

export const getItinerary = (villageId: string): ItineraryStep[] => CHUNG.map((step, i) => ({ ...step, ...RIENG[villageId]?.[i] }));
