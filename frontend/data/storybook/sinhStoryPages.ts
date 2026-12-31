/**
 * NỘI DUNG CUỐN SỔ CÂU CHUYỆN – LÀNG SÌNH (VI + EN)
 *
 * Mỗi phần tử = 1 trang ảnh (trái) + 1 trang chữ (phải).
 * Nên giữ mỗi trang dưới ~560 ký tự. Ảnh: public/tranhlangsinh-img/bao-lang-sinh-<số>.webp
 * Ảnh luôn hiện trọn vẹn, không bị cắt. Ảnh không phải khổ ngang 3:2 thì khai báo `imageSize`.
 *
 * Nguồn:
 *  [1] nhandan.vn/doc-dao-tranh-lang-sinh-xu-hue-post228489.html (2015)
 *  [2] daidoanket.vn/tranh-dan-gian-lang-sinh-10202589.html (2021)
 *  [3] vietnamplus.vn/tranh-dan-gian-lang-sinh-net-dep-van-hoa-tam-linh-xu-hue-post926921.vnp (2024)
 *  [4] vietnamplus.vn/no-luc-bao-ton-tranh-dan-gian-lang-sinh-cua-vung-dat-co-do-post1009821.vnp (2025)
 *  [5] vneconomy.vn/giu-hon-tranh-lang-sinh-giua-nhip-song-hien-dai.htm (2026)
 *  [6] daibieunhandan.vn/giu-hon-tranh-lang-sinh-qua-gan-ket-cong-dong-10447708.html (2026)
 *  [7] nhandan.vn/soi-dong-hoi-vat-lang-sinh-dau-xuan-binh-ngo-post945020.html (2026)
 */

import type { StoryPageInput } from './storyPages';

const img = (n: number) => `/tranhlangsinh-img/bao-lang-sinh-${n}.webp`;

export const SINH_STORY_PAGES: StoryPageInput[] = [
  // [1][3][5]
  {
    title: { vi: 'Ngôi làng bên bờ sông Hương', en: 'A village on the Perfume River' },
    text: {
      vi: 'Làng Sình có tên chữ là Lại Ân, nằm ven sông Hương, cách trung tâm Huế chừng 9–10 km. Trước đây làng thuộc xã Phú Mậu, huyện Phú Vang; nay thuộc phường Dương Nỗ, thành phố Huế.\nLàng hình thành khá sớm ở Đàng Trong, gần cảng thị Thanh Hà – Bao Vinh thời các chúa Nguyễn. Trong nhịp sống bến sông ấy, người làng gìn giữ một nghề đặc biệt: in và tô những tờ tranh giấy dành cho việc thờ cúng.',
      en: 'Sinh, formally named Lai An, lies beside the Perfume River about 9–10 km from the centre of Hue. Once part of Phu Mau commune in Phu Vang district, it now belongs to Duong No ward, Hue City.\nIt was among the earlier villages of Dang Trong, the southern realm, close to the port of Thanh Ha – Bao Vinh under the Nguyen lords. Here villagers kept an unusual craft: printing and colouring paper pictures made for worship.',
    },
    image: img(1),
    imageCaption: { vi: 'Đò neo bên bờ sông', en: 'A covered boat moored by the riverbank' },
  },
  // [2][4][5][6]
  {
    title: { vi: 'Nghề tranh hơn 400 năm', en: 'A craft of over 400 years' },
    text: {
      vi: 'Nhiều tài liệu cho rằng nghề tranh đã có hơn 400 năm, ra đời không lâu sau khi lập làng. Cũng có ý kiến cho rằng nghề chỉ xuất hiện từ thế kỷ XIX.\nTheo lời kể trong làng, ông tổ nghề từ vùng Bắc Ninh vào, mang theo kỹ thuật in mộc bản. Vì vậy tranh Sình có nét gần với tranh Đông Hồ. Một số nhà nghiên cứu lại nhắc đến những người thợ di cư từ Thanh Hóa. Dù nguồn gốc còn nhiều cách kể, nghề đã bén rễ và mang dáng vẻ riêng của xứ Huế.',
      en: 'Many accounts put the craft at more than 400 years old, beginning soon after the village was founded, though some date it only to the 19th century.\nVillage tradition says its founder came from Bac Ninh in the north, bringing woodblock printing with him, which would explain the kinship with Dong Ho prints. Some researchers point instead to artisans from Thanh Hoa. Whatever its origin, the craft took root and grew a character of its own in Hue.',
    },
    image: img(2),
    imageCaption: { vi: 'Biển hiệu xưởng tranh dân gian làng Sình', en: 'The sign of a Sinh folk painting workshop' },
  },
  // [1][3][4]
  {
    title: { vi: 'Tranh sinh ra để cúng', en: 'Pictures made for prayer' },
    text: {
      vi: 'Nếu tranh Đông Hồ thường được mua về trang trí ngày Tết thì tranh Sình trước hết là tranh thờ cúng. Người dân dùng tranh trong lễ cầu an, giải hạn và dịp Tết, gửi vào đó lời cầu mong bình yên cho gia đình, mùa màng và vật nuôi.\nPhần lớn tranh được hóa, tức là đốt đi, sau khi cúng. Có lẽ vì vậy mà tờ tranh Sình mang một vẻ đẹp rất riêng: được làm ra cẩn thận bằng tay để rồi trở thành tro khói, thay lời người gửi đến cõi thiêng.',
      en: 'While Dong Ho prints were often bought to decorate homes at Tet, Sinh pictures were made first of all for worship. People use them in rites for peace, to ward off misfortune and at Lunar New Year, praying for family, harvest and livestock.\nMost are burned once the ceremony ends. Perhaps that is their particular beauty: carefully made by hand, only to become smoke and ash, carrying a wish to the sacred world.',
    },
    image: img(3),
    imageSize: [1200, 1800],
    imageCaption: { vi: 'Bà Trần Thị Gái xếp lại những tờ tranh đã tô màu', en: 'Mrs Tran Thi Gai arranging hand-coloured prints' },
  },
  // [1][3][4][5]
  {
    title: { vi: 'Ba nhóm tranh, hơn 50 đề tài', en: 'Three groups, some fifty subjects' },
    text: {
      vi: 'Tranh Sình có khoảng 50 đề tài, chia thành ba nhóm.\nTranh nhân vật gồm tượng Bà (tượng Đế, tượng Chùa, tượng Ngang) dán trên bàn thờ quanh năm; cùng con ảnh, ông Điệu, ông Đốc và Tờ bếp dùng để hóa.\nTranh đồ vật vẽ áo quần, tiền bạc, vật dụng, cung tên để gửi cho người cõi âm.\nTranh con vật có trâu, bò, lợn, gà, voi, cọp và 12 con giáp.',
      en: 'Sinh pictures cover around fifty subjects in three groups.\nFigures: the Lady images (tuong Ba), kept on the altar all year, together with votive men and women, Ong Dieu, Ong Doc and the kitchen print, which are burned.\nObjects: clothes, money, household tools, bows and arrows, sent to the spirit world.\nAnimals: buffalo, cattle, pigs, chickens, elephants, tigers and the twelve zodiac animals.',
    },
    image: img(4),
    imageCaption: { vi: 'Bộ mộc bản con giáp trên bàn xưởng', en: 'Zodiac woodblocks on the workshop table' },
  },
  // [2][3][4]
  {
    title: { vi: 'Giấy dó và ánh điệp', en: 'Do paper and shell powder' },
    text: {
      vi: 'Nền tranh truyền thống là giấy dó quét điệp. Người làng chèo thuyền dọc phá Tam Giang đến vùng Cầu Hai, Lăng Cô để cào điệp, một loại sò vỏ mỏng. Vỏ điệp được giã nhỏ, trộn với hồ rồi quét hai lượt lên giấy, tạo mặt giấy trắng và hơi lấp lánh.\nTừ thập niên 1960, giấy làm từ rơm và giấy công nghiệp dần thay thế giấy dó ở nhiều dòng tranh cúng. Giấy dó quét điệp vẫn được dùng cho các bộ tranh trang trí.',
      en: 'The traditional base is do paper brushed with shell. Villagers rowed along Tam Giang lagoon to the Cau Hai and Lang Co area to gather a thin-shelled scallop. The shells were pounded, mixed with paste and brushed on in two coats, giving a white, faintly glittering surface.\nFrom the 1960s, straw-based and industrial paper replaced do paper in many votive prints. Shell-coated do paper is still used for decorative sets.',
    },
    image: img(5),
    imageCaption: { vi: 'Những xấp tranh in trên giấy thủ công', en: 'Stacks of prints at the workshop' },
  },
  // [1][4][5][6]
  {
    title: { vi: 'Mộc bản, linh hồn của tranh', en: 'The woodblock, soul of the print' },
    text: {
      vi: 'Mỗi bức tranh bắt đầu từ một tấm mộc bản. Người thợ chọn gỗ mít, gỗ thị hoặc gỗ kiền, rồi dùng đục và dao khắc ngược từng đường nét, để khi in ra hình sẽ xuôi chiều.\nNét khắc tranh Sình khỏe, giản lược, ít chi tiết thừa. Con chuột trong ảnh chỉ cần vài hàng vảy và một chiếc đuôi cong là đã có thần thái. Có những tấm mộc bản cổ được gìn giữ qua hơn 150 năm.',
      en: 'Every picture begins with a woodblock. The carver takes jackfruit, thi (gold apple) or kien wood and cuts each line in reverse, so that the printed image reads the right way round.\nSinh carving is bold and pared down. The rat in this photograph needs only rows of scale-like cuts and a curling tail to come alive. Some old blocks have been kept for more than 150 years.',
    },
    image: img(6),
    imageCaption: { vi: 'Mộc bản khắc hình con chuột', en: 'A woodblock carved with a rat' },
  },
  // [1][3][4]
  {
    title: { vi: 'Bảy công đoạn làm tranh', en: 'Seven steps to a picture' },
    text: {
      vi: 'Để hoàn thành một bức tranh, người thợ đi qua bảy công đoạn:\n1. Xén giấy\n2. Quét điệp\n3. In tranh từ mộc bản\n4. Phơi tranh\n5. Pha màu\n6. Tô màu\n7. Điểm nhãn\nĐiểm nhãn là bước cuối cùng: vẽ đôi mắt cho nhân vật. Chỉ vài nét bút, nhưng đó là lúc tờ tranh như có hồn.',
      en: 'A finished picture passes through seven steps:\n1. Trimming the paper\n2. Brushing on shell powder\n3. Printing from the woodblock\n4. Drying\n5. Mixing the colours\n6. Colouring by hand\n7. Dotting the eyes\nThe eyes come last. It takes only a few touches of the brush, yet this is the moment the figure seems to come to life.',
    },
    image: img(7),
    imageSize: [1800, 1159],
    imageCaption: { vi: 'Góc để mực và dụng cụ in', en: 'Ink boxes and printing tools' },
  },
  // [1][5] + quan sát từ ảnh
  {
    title: { vi: 'Khi nét mực chạm giấy', en: 'When ink meets paper' },
    text: {
      vi: 'Mực đen được thoa đều lên mặt mộc bản. Tờ giấy đặt lên trên, xoa nhẹ cho nét khắc bám mực, rồi nhấc lên thật khéo để đường viền không nhòe.\nMộc bản làng Sình chủ yếu in nét viền đen; các mảng màu được tô tay sau đó. Vì thế, dù cùng ra đời từ một bản khắc, không có hai tờ tranh nào giống hệt nhau. Ngày nay, khách ghé xưởng cũng có thể tự tay thử công đoạn này.',
      en: 'Black ink is spread evenly over the block. Paper is laid on top, rubbed gently so the carved lines take, then lifted with care to keep the outline crisp.\nSinh blocks mainly print the black outline; the colours are added afterwards by hand. So even prints from the same block are never quite identical. Today, visitors to the workshops can try this step for themselves.',
    },
    image: img(8),
    imageCaption: { vi: 'Thoa mực lên mộc bản', en: 'Inking a woodblock' },
  },
  // [1][2]
  {
    title: { vi: 'Sắc màu từ cây cỏ', en: 'Colours from the garden' },
    text: {
      vi: 'Bảng màu xưa của làng Sình lấy từ vườn nhà và gian bếp: đỏ từ rễ cây vang nấu nhiều ngày; vàng từ lá đung và hoa hòe; xanh từ dành dành và lá mối; tím từ hạt mồng tơi; cam từ gạch non; đen từ tro bếp.\nTừ thập niên 1960, phẩm màu công nghiệp dần phổ biến vì rẻ và tiện hơn. Cây bút tre cứng cũng nhường chỗ cho bút làm từ rễ dứa dại.',
      en: 'The old palette came from garden and kitchen: red from sappanwood root boiled for days; yellow from dung leaves and pagoda-tree flowers; green from gardenia and moi leaves; purple from Malabar spinach seeds; orange from soft brick; black from hearth ash.\nFrom the 1960s, cheaper synthetic dyes became common. The stiff bamboo pen also gave way to a brush made from wild pandanus root.',
    },
    image: img(9),
    imageCaption: { vi: 'Tranh gà, mèo, chó và lợn đã tô màu', en: 'Hand-coloured animal prints' },
  },
  // [1][3][4]
  {
    title: { vi: 'Mười hai con giáp', en: 'The twelve zodiac animals' },
    text: {
      vi: 'Quanh chiếc mộc bản tròn là mười hai tấm khắc, mỗi tấm một con giáp: tý, sửu, dần, mão, thìn, tỵ, ngọ, mùi, thân, dậu, tuất, hợi.\nTrong tín ngưỡng dân gian, tranh con giáp gắn với tuổi của mỗi người và được dùng khi cúng cầu an, giải hạn. Ngày nay, bộ tranh này còn là món quà lưu niệm gần gũi, bởi ai cũng có thể tìm thấy con giáp của mình.',
      en: 'Around a circular block lie twelve carvings, one for each animal: rat, ox, tiger, cat, dragon, snake, horse, goat, monkey, rooster, dog and pig.\nIn folk belief these prints are tied to a person’s birth year and used in rites for peace and protection. Today they also make a fitting souvenir, since everyone can find an animal of their own. In Vietnam, the cat takes the place of the rabbit.',
    },
    image: img(10),
    imageCaption: { vi: 'Mười hai mộc bản xếp quanh lịch con giáp', en: 'Twelve blocks set around the zodiac wheel' },
  },
  // [1][4][6]
  {
    title: { vi: 'Người chôn giấu mộc bản', en: 'The man who buried the blocks' },
    text: {
      vi: 'Sau năm 1975, tranh cúng bị xem là mê tín, nhiều mộc bản bị thu giữ hoặc tiêu hủy, nhiều người bỏ nghề. Nghệ nhân Kỳ Hữu Phước, truyền nhân đời thứ chín, đã lặng lẽ gói những tấm mộc bản cổ trong ni lông rồi chôn xuống đất.\nKhi nghề được phục hồi từ thập niên 1990, ông đào chúng lên, dựa vào bản gốc khắc thêm bản mới và trao cho các gia đình trong làng. Đầu năm 2011, ông được công nhận là nghệ nhân dân gian.',
      en: 'After 1975, votive prints were seen as superstition. Many woodblocks were seized or destroyed and many families gave up the craft. Artisan Ky Huu Phuoc, a ninth-generation heir, quietly wrapped the old blocks in plastic and buried them.\nWhen the craft revived from the 1990s, he dug them up, carved new blocks from the originals and shared them with village families. In early 2011 he was recognised as a folk artisan.',
    },
    image: img(11),
    imageCaption: { vi: 'Nhà và xưởng tranh của nghệ nhân Kỳ Hữu Phước', en: 'Home and workshop of artisan Ky Huu Phuoc' },
  },
  // [2][4][5]
  {
    title: { vi: 'Bát âm trên vách xưởng', en: 'Eight musicians on the wall' },
    text: {
      vi: 'Trên vách xưởng, những nhạc công áo mũ rực rỡ mỗi người một nhạc cụ: nhị, nguyệt, sáo, tỳ bà, đàn tranh, đàn bầu, trống… Đó là bộ tranh Bát âm, một trong những đề tài mới của làng Sình bên cạnh tranh cúng.\nKhác với tranh cúng được hóa sau lễ, tranh Bát âm được đóng khung để treo và ngắm. Bộ tranh gợi nhắc không khí lễ nhạc của xứ Huế, và mở cho nghề một con đường mới: tranh để giữ lại.',
      en: 'On the workshop wall, musicians in bright robes each hold an instrument: two-string fiddle, moon lute, flute, pipa, zither, monochord, drum. This is the Bat Am (Eight Sounds) set, one of the newer Sinh subjects alongside votive prints.\nUnlike votive prints burned after a rite, these are framed to be hung and enjoyed. They recall the ceremonial music of Hue and opened a new path for the craft: pictures made to be kept.',
    },
    image: img(12),
    imageSize: [1200, 1800],
    imageCaption: { vi: 'Tranh Bát âm và các giấy chứng nhận tại xưởng', en: 'Bat Am prints and certificates at the workshop' },
  },
  // [2][3]
  {
    title: { vi: 'Làn gió mới từ năm 2000', en: 'A fresh start in 2000' },
    text: {
      vi: 'Năm 2000, nghệ nhân Kỳ Hữu Phước sáng tạo thêm dòng tranh trang trí in trên giấy dó quét điệp. Đề tài là những điều gần gũi: cày cấy, gặt hái, trò chơi dân gian và bộ lịch 12 con giáp.\nTấm mộc bản tròn này là một ví dụ: mười hai con vật xoay quanh mặt trời, phía dưới khắc dòng chữ về tranh làng Sình xứ Huế. Tranh được cuộn trong ống tre, vừa gọn vừa đẹp để khách mang về làm quà.',
      en: 'In 2000, artisan Ky Huu Phuoc created a new decorative line printed on shell-coated do paper. Its subjects are close to home: ploughing and harvesting, folk games and a twelve-animal calendar.\nThis round block is one example: twelve animals circle the sun, above a carved line naming the Sinh pictures of Hue. Prints are rolled into bamboo tubes, a neat and handsome way for visitors to carry them home.',
    },
    image: img(13),
    imageCaption: { vi: 'Mộc bản tròn khắc 12 con giáp', en: 'A round block carved with the zodiac' },
  },
  // [3][5][7]
  {
    title: { vi: 'Trò chơi và ngày hội làng', en: 'Games and a village festival' },
    text: {
      vi: 'Kéo co, bài chòi, đấu vật… bước vào tranh Sình với nét viền đậm và màu tươi. Bức “Kéo co nữ” vẽ hai đội căng dây trước cổng làng, chân trần bấm đất, vui như một ngày hội.\nNgoài đời, làng Sình cũng nổi tiếng với hội vật truyền thống diễn ra vào mùng 10 tháng Giêng âm lịch hằng năm. Đây là một trong những hội vật lâu đời của Cố đô, thu hút đô vật và người xem khắp nơi về dự.',
      en: 'Tug-of-war, bai choi and wrestling enter Sinh pictures in firm outlines and fresh colours. “Women’s Tug-of-War” shows two teams straining at the rope before a village gate, bare feet gripping the earth.\nIn real life, Sinh is also known for its traditional wrestling festival, held each year on the 10th day of the first lunar month. One of the old capital’s long-standing festivals, it draws wrestlers and spectators from all around.',
    },
    image: img(14),
    imageCaption: { vi: 'Tranh “Kéo co nữ”, bộ Trò chơi dân gian', en: '“Women’s Tug-of-War”, Folk Games series' },
  },
  // Thông tin về bà Trần Thị Gái do nhóm HueCraft cung cấp; số hộ: [2][5]
  {
    title: { vi: 'Người bạn đời của nghề tranh', en: 'Partner in life and craft' },
    text: {
      vi: 'Bà Trần Thị Gái là vợ của nghệ nhân Kỳ Hữu Phước. Hơn 50 năm qua, bà luôn đồng hành cùng ông trong hành trình gìn giữ, phục dựng và phát triển tranh dân gian làng Sình.\nTại xưởng tranh gia đình, bà trực tiếp làm nhiều công đoạn thủ công như in tranh từ khuôn khắc, rồi đón khách và kể cho họ nghe về vẻ đẹp của dòng tranh.\nTheo báo chí đầu năm 2026, làng còn khoảng 6–10 hộ làm tranh thường xuyên. Nghề còn đến hôm nay là nhờ những mái nhà như thế.',
      en: 'Mrs Tran Thi Gai is the wife of artisan Ky Huu Phuoc. For more than 50 years she has stood beside him in preserving, restoring and developing the folk pictures of Sinh village.\nIn the family workshop she takes on many of the traditional steps herself, including printing from the carved blocks, and welcomes visitors with stories of the craft.\nPress reports from early 2026 count only some 6–10 households working year-round. The craft lives on thanks to homes like this one.',
    },
    image: img(15),
    imageCaption: { vi: 'Bà Trần Thị Gái tại xưởng tranh gia đình', en: 'Mrs Tran Thi Gai in the family workshop' },
  },
  // [5][6]
  {
    title: { vi: 'Làng Sình hôm nay', en: 'Sinh village today' },
    text: {
      vi: 'Năm 2016, tranh làng Sình được công nhận là nghề truyền thống. Năm 2019, làng cùng hoa giấy Thanh Tiên trở thành điểm du lịch. Năm 2024, tranh đạt chứng nhận OCOP 3 sao, và hơn 60 học viên tham gia lớp học nghề.\nĐến làng, bạn có thể ngồi bên bàn gỗ, uống chén trà, nghe chuyện nghề rồi tự tay in và tô một bức tranh. Mỗi tờ tranh mang về là một cách góp phần giữ nghề.',
      en: 'Sinh picture-making was recognised as a traditional craft in 2016. In 2019 the village became a tourism site together with Thanh Tien paper flowers. In 2024 the pictures earned a three-star OCOP rating, and more than 60 trainees joined a craft course.\nCome and sit at the wooden table, sip some tea, hear the stories, then print and colour a picture yourself. Every print taken home helps keep the craft alive.',
    },
    image: img(16),
    imageCaption: { vi: 'Bên bàn trà ở xưởng tranh', en: 'By the tea table at the workshop' },
  },
];
