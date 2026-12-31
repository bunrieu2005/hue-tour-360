/**
 * NỘI DUNG CUỐN SỔ CÂU CHUYỆN – LÀNG HOA GIẤY THANH TIÊN (VI + EN)
 *
 * Mỗi phần tử = 1 trang ảnh (trái) + 1 trang chữ (phải).
 * Trang có 2 ảnh cùng chủ đề: khai báo thêm `secondImage` (cùng khổ với ảnh đầu).
 * Nên giữ mỗi trang dưới ~560 ký tự. Ảnh: public/hoagiaythanhtien-img/bao-hoa-giay-<số>.webp
 * Ảnh luôn hiện trọn vẹn, không bị cắt. Ảnh không phải khổ ngang 3:2 thì khai báo `imageSize`.
 *
 * Nguồn:
 *  [1] nhandan.vn/lang-hoa-ben-dong-huong-post942365.html (2/2026)
 *  [2] nhandan.vn/ve-thanh-tien-tham-lang-hoa-giay-post969492.html (6/2026)
 *  [3] daidoanket.vn/hoa-giay-thanh-tien-net-dep-tam-linh-xu-hue-10132447.html (7/2019)
 *  [4] baovanhoa.vn/hoa-giay-thanh-tien-xuong-pho-54383.html (2/2021)
 *  [5] baovanhoa.vn/xa-hoi/mau-tet-o-lang-hoa-giay-thanh-tien-84611.html (1/2024)
 *  [6] plo.vn/nhung-lang-nghe-nuc-tieng-co-do-bai-1-hoa-giay-thanh-tien-post716267.html (1/2023)
 *  [7] vnexpress.net/ky-luc-gia-giu-hon-sen-giay-2228470.html (4/2012)
 *  [8] vnexpress.net/lang-hoa-giay-don-tet-2185587.html (1/2011)
 *  [9] vietnamnews.vn/life-style/1764315/where-petals-tell-stories-the-paper-flowers-of-thanh-tien-village.html (1/2026)
 *
 * Các nguồn chưa thống nhất: nghề có từ thời các chúa Nguyễn hay triều Nguyễn; số hoa trên một cành
 * (3 + 5 bông [9], 9–10 bông [8]); sen giấy thất truyền khoảng 50 năm [3] hay hơn 60 năm [6].
 */

import type { StoryPageInput } from './storyPages';

const img = (n: number) => `/hoagiaythanhtien-img/bao-hoa-giay-${n}.webp`;
const PORTRAIT: [number, number] = [1200, 1800];

export const THANH_TIEN_STORY_PAGES: StoryPageInput[] = [
  // [2][5][9]
  {
    title: { vi: 'Hiên nhà nở đầy hoa', en: 'A porch in full bloom' },
    text: {
      vi: 'Xuôi dòng sông Hương về phía hạ lưu chừng 8–10 km, bạn sẽ gặp Thanh Tiên. Làng trước đây thuộc xã Phú Mậu, nay thuộc phường Dương Nỗ, thành phố Huế, ở gần làng tranh dân gian Sình.\nỞ đây có những hiên nhà hoa nở bốn mùa: hoa treo thành chùm dưới mái, hoa cắm trong chậu sứ, hoa đứng đợi khách trên bàn trà. Đến gần mới biết tất cả đều làm từ giấy và tre.',
      en: 'Follow the Perfume River some 8–10 km downstream and you reach Thanh Tien. Formerly in Phu Mau commune, it now belongs to Duong No ward, Hue City, close to Sinh, the folk painting village.\nHere some porches bloom in every season: flowers hang in clusters from the eaves, fill porcelain pots and wait for guests on the tea table. Only up close do you see that they are all made of paper and bamboo.',
    },
    image: img(1),
    imageCaption: { vi: 'Hiên nhà làm hoa giấy ở Thanh Tiên', en: 'The porch of a paper flower home in Thanh Tien' },
    secondImage: { src: img(2), alt: { vi: 'Những chậu hoa giấy bày trên hiên nhà', en: 'Pots of paper flowers on the porch' } },
  },
  // [1][3][5]
  {
    title: { vi: 'Hơn ba trăm mùa hoa', en: 'More than 300 years of flowers' },
    text: {
      vi: 'Báo chí và người làng đều kể nghề hoa giấy đã hơn 300 năm tuổi, có từ thời các chúa Nguyễn.\nChuyện xưa kể rằng khi vua Gia Long lên ngôi và cho các nơi dâng hoa quý về kinh, một vị quan người Thanh Tiên đã dâng cành hoa giấy ngũ sắc, mang ý nghĩa đạo làm người. Nhà vua liền khuyến khích làng làm hoa để bày biện và bán ở kinh đô. Từ đó, hoa Thanh Tiên theo chân người Huế vào từng mái nhà.',
      en: 'Newspapers and villagers alike say the craft is more than 300 years old, dating from the time of the Nguyen lords.\nAn old story tells that when Emperor Gia Long took the throne and asked every region to send a precious flower to the capital, an official from Thanh Tien offered a five-coloured paper branch symbolising moral virtue. The emperor then encouraged the village to make flowers for the capital. From then on they found their way into homes across Hue.',
    },
    image: img(3),
    imageCaption: { vi: 'Không gian trưng bày hoa giấy Thanh Tiên', en: 'A display of Thanh Tien paper flowers' },
    secondImage: { src: img(4), alt: { vi: 'Hàng trăm bông hoa giấy trải kín sàn nhà', en: 'Hundreds of paper flowers covering the floor' } },
  },
  // [3][6][9]
  {
    title: { vi: 'Hoa dâng nơi trang trọng', en: 'Flowers for sacred places' },
    text: {
      vi: 'Hoa giấy Thanh Tiên sinh ra trước hết để thờ cúng. Theo tục xưa, hoa được dâng ở những nơi trang trọng trong nhà như trang Bà, trang Ông, am cảnh và bàn thờ ông Táo.\nMỗi năm người ta chỉ thay hoa một lần, vào dịp Tết. Cành hoa cũ đã ở cùng gia đình suốt bốn mùa mưa nắng nhường chỗ cho cành hoa mới, như một lời chào năm mới gửi tới ông bà tổ tiên. Hoa giấy không héo, nên lòng thành cũng được giữ tươi quanh năm.',
      en: 'Thanh Tien flowers were made first of all for worship. By old custom they were offered in the most honoured places of the home: the altars of guardian deities, the small outdoor shrine and the altar of the Kitchen Gods.\nThey are changed only once a year, at Tet. The old branch, which has kept the family company through every season, gives way to a new one, like a New Year greeting to the ancestors. Paper never wilts, so the offering stays fresh all year.',
    },
    image: img(5),
    imageCaption: { vi: 'Hoa giấy bên chiếc tủ gỗ chạm hoa văn', en: 'Paper flowers beside a carved wooden cabinet' },
  },
  // [2][9]; ảnh đại diện nghệ nhân do nhóm HueCraft chọn
  {
    title: { vi: 'Người giữ mùa hoa', en: 'The keeper of the season' },
    text: {
      vi: 'Nghệ nhân Trần Phú đã gắn bó với nghề hơn 45 năm. Giữa căn nhà rực rỡ sắc hoa, ông ngồi lặng lẽ, mắt chăm chú theo từng cánh giấy.\nTheo ông, công đoạn khó nhất không nằm ở kỹ thuật mà ở sự bền bỉ và tỉ mỉ của người làm nghề. Thu nhập từ hoa vẫn bấp bênh, nên lớp trẻ còn ngần ngại nối nghiệp. Vậy mà ông vẫn ngồi vào bàn, bắt đầu lại từ một que tre và một mảnh giấy màu.',
      en: 'Artisan Tran Phu has spent more than 45 years in the craft. In a house ablaze with colour he sits quietly, his eyes following every paper petal.\nThe hardest part, he says, is not technique but the patience and care of the maker. Flowers still bring an uncertain income, and young people hesitate to follow. Yet he keeps returning to the table, starting again from a bamboo stick and a piece of coloured paper.',
    },
    image: img(6),
    imageSize: PORTRAIT,
    imageCaption: { vi: 'Nghệ nhân Trần Phú giữa không gian hoa giấy', en: 'Artisan Tran Phu among his paper flowers' },
    secondImage: { src: img(7), size: PORTRAIT, alt: { vi: 'Nghệ nhân Trần Phú làm hoa bên bàn', en: 'Artisan Tran Phu making flowers at his table' } },
  },
  // [2][4][8][9]
  {
    title: { vi: 'Bắt đầu từ cây tre vườn nhà', en: 'It begins with garden bamboo' },
    text: {
      vi: 'Từ khoảng tháng 8 âm lịch, người làng đã lo chuẩn bị tre. Tre già được chặt, chẻ, phơi khô rồi vót thành que mảnh, sau đó nhuộm xanh để làm cành. Gặp mưa dầm, tre ẩm mốc là coi như bỏ.\nMàu giấy ngày trước lấy từ lá cây, vỏ quả và nhựa thông, mỗi nhà giữ một bí quyết riêng. Nay ít nhà còn tự nhuộm, phần nhiều dùng giấy màu làm sẵn. Nhưng que tre xanh thì vẫn vậy, thẳng hàng trong xốp, chờ hoa về đậu.',
      en: 'From around the eighth lunar month, villagers begin preparing bamboo. Mature stalks are cut, split, dried and shaved into slender sticks, then dyed green for stems. If long rains turn the bamboo mouldy, it is lost.\nPaper was once coloured with leaves, fruit peel and pine resin, each family keeping its own secret. Today few still dye their own and most use ready-coloured paper. The green sticks are the same as ever, standing in rows and waiting for their flowers.',
    },
    image: img(8),
    imageSize: PORTRAIT,
    imageCaption: { vi: 'Que tre nhuộm xanh và những bông hoa vừa gắn', en: 'Green-dyed bamboo stems and newly fixed blossoms' },
  },
  // [2][9] + quan sát từ ảnh
  {
    title: { vi: 'Từng lớp cánh nở ra', en: 'Petal upon petal' },
    text: {
      vi: 'Giấy màu được đục thành cánh trên khuôn gỗ, rồi tạo nếp nhăn bằng dụng cụ gỗ đơn giản để cánh hoa có gân, có độ cong như thật.\nSau đó là lúc ghép hoa. Người thợ chấm một chút keo, xâu lần lượt từng lớp cánh vào que tre đã có sẵn nhụy: hồng, trắng, cam, vàng. Tay xoay nhẹ cho các lớp so le nhau. Súng bắn keo là chuyện của thời nay, còn độ khéo của đôi tay thì vẫn như ngày trước.',
      en: 'Coloured paper is chiselled into petals over a wooden mould, then creased with simple wooden tools so that each one has veins and a natural curve.\nNext comes assembly. With a dab of glue, the maker threads the layers one by one onto a stem already tipped with stamens: pink, white, orange, yellow, turning each so the petals alternate. The glue gun belongs to our time; the skill in the hands is the same as before.',
    },
    image: img(9),
    imageCaption: { vi: 'Chấm keo vào từng cánh hoa', en: 'Adding glue to each layer of petals' },
    secondImage: { src: img(10), alt: { vi: 'Xâu các lớp cánh vào que tre', en: 'Threading the petals onto a bamboo stem' } },
  },
  // [3][9]
  {
    title: { vi: 'Đạo làm người trên một cành hoa', en: 'Virtue on a single branch' },
    text: {
      vi: 'Một cành hoa cúng truyền thống không cắm tùy ý. Ba bông lớn ở giữa tượng trưng cho tam cương, năm bông nhỏ xung quanh là ngũ thường: nhân, lễ, nghĩa, trí, tín.\nTrên cành có nhiều loài hoa quen thuộc như lan, huệ, hồng, cúc, dã quỳ, có khi điểm thêm bông lúa xanh, nhắc người ta nhớ về gốc gác ruộng đồng. Vì vậy, dâng một cành hoa giấy cũng là nhắc nhau giữ nếp nhà và sống cho phải đạo.',
      en: 'A traditional altar branch is never arranged at random. Three large blossoms in the centre stand for the three bonds of Confucian society; five smaller ones around them are the five virtues: benevolence, propriety, righteousness, wisdom and trust.\nFamiliar flowers share the branch: orchid, lily, rose, chrysanthemum, wild sunflower, sometimes with a green ear of rice recalling the village’s farming roots. To offer one is also a reminder to live rightly.',
    },
    image: img(11),
    imageSize: PORTRAIT,
    imageCaption: { vi: 'Bông hoa vừa hoàn thành trên tay người thợ', en: 'A finished flower in the maker’s hand' },
  },
  // [1][4][5][8]
  {
    title: { vi: 'Khi làng vào vụ Tết', en: 'When Tet season comes' },
    text: {
      vi: 'Tháng 11 và tháng Chạp âm lịch là lúc làng bận nhất. Người buộc cành, người gắn nhụy, hoa xếp thành từng thùng chờ đi chợ. Vào cao điểm, nhiều hộ phải gọi thêm người trong làng đến làm cùng.\nTrước đây có trên 100 hộ theo nghề; đến năm 2024, báo Văn Hóa ghi nhận chỉ còn gần 10 hộ. Nhưng đơn hàng đang trở lại, hoa nay được làm quanh năm, và đi xa hơn những phiên chợ Tết xứ Huế.',
      en: 'The 11th and 12th lunar months are the busiest. Some tie branches, others fix stamens, and boxes of flowers wait to go to market. At the peak, many households call in neighbours to help.\nMore than 100 families once made flowers; by 2024, Van Hoa newspaper counted fewer than ten. Yet orders are returning, flowers are now made all year round, and they travel well beyond the Tet markets of Hue.',
    },
    image: img(12),
    imageCaption: { vi: 'Buộc hoa thành cành', en: 'Tying blossoms into a branch' },
  },
  // [1][3][4][6][7]
  {
    title: { vi: 'Sen giấy trở về', en: 'The return of the paper lotus' },
    text: {
      vi: 'Có một thời gian dài, hoa sen giấy vắng bóng ở Thanh Tiên. Họa sĩ Thân Văn Huy, một người con của làng, cùng em trai là Thân Đình Hoài đã thử hàng trăm lần để tìm lại kỹ thuật cũ. Năm 2008, sen giấy ra mắt tại Festival Huế.\nTừng cánh sen được nhuộm chuyển sắc và tạo gân bằng tay. Một thợ giỏi mỗi ngày cũng chỉ làm được khoảng 15–20 bông. Nay họa sĩ đã đi xa, nhưng đóa sen ông gây dựng lại vẫn nở trên tay người làng.',
      en: 'For decades the paper lotus had vanished from Thanh Tien. Painter Than Van Huy, a son of the village, and his younger brother Than Dinh Hoai made hundreds of attempts to recover the old technique. In 2008 the lotus appeared at the Hue Festival.\nEach petal is shaded and veined by hand, and even a skilled maker finishes only 15–20 a day. The painter has since passed away, but the lotus he brought back still blooms in the villagers’ hands.',
    },
    image: img(13),
    imageCaption: { vi: 'Cô gái bên cành sen giấy', en: 'A young woman with a paper lotus' },
    secondImage: { src: img(14), alt: { vi: 'Sen giấy hồng và vàng giữa sắc hoa', en: 'Pink and yellow paper lotuses among the flowers' } },
  },
  // [1][2][3][4][5]
  {
    title: { vi: 'Mang một mùa xuân về nhà', en: 'Take a little spring home' },
    text: {
      vi: 'Năm 2013, Thanh Tiên được công nhận là làng nghề truyền thống. Năm 2019, làng trở thành điểm du lịch. Hoa giấy hôm nay không chỉ ở trên bàn thờ mà còn vào khách sạn, triển lãm và theo khách đi nhiều nước.\nGhé làng, bạn có thể xem thợ làm nghề, tự tay ghép một bông hoa rồi chụp ảnh bên những cây hoa rực rỡ. Bông hoa đầu tiên có thể hơi vụng, nhưng đó là mùa xuân bạn tự làm ra và sẽ không bao giờ tàn.',
      en: 'Thanh Tien was recognised as a traditional craft village in 2013 and became a tourism site in 2019. Its flowers no longer live only on altars: they decorate hotels and exhibitions and travel abroad with visitors.\nCome and watch the makers, put together a flower of your own and take photos beside the blazing flower trees. Your first bloom may be a little clumsy, but it is a spring you made yourself, and it will never fade.',
    },
    image: img(15),
    imageSize: PORTRAIT,
    imageCaption: { vi: 'Bên cây hoa giấy trước nhà', en: 'Beside a paper flower tree in front of the house' },
  },
];
