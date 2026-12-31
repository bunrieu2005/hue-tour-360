/**
 * NỘI DUNG CUỐN SỔ CÂU CHUYỆN – LÀNG HƯƠNG THỦY XUÂN (VI + EN)
 *
 * Mỗi phần tử = 1 trang ảnh (trái) + 1 trang chữ (phải).
 * Nên giữ mỗi trang dưới ~560 ký tự. Ảnh: public/huongthuyxuan-img/bao-huong-thuy-xuan-<số>.webp
 * Ảnh luôn hiện trọn vẹn, không bị cắt. Ảnh không phải khổ ngang 3:2 thì khai báo `imageSize`.
 *
 * Nguồn:
 *  [1] daidoanket.vn/nguoi-giu-hon-huong-hue.html (11/2025)
 *  [2] daidoanket.vn/lang-huong-tram-tuoi-lam-du-lich-10228284.html (8/2022)
 *  [3] nhandan.vn/nguoi-lang-huong-biet-lam-du-lich-post768528.html (8/2023)
 *  [4] nhandan.vn/huong-tram-thuy-xuan-lan-toa-vao-du-lich-post987521.html (9/2026)
 *  [5] tuoitre.vn/ung-thu-khong-dung-doi-2022061221162195.htm (6/2022)
 *  [6] tuoitre.vn – Bí quyết sinh tồn của bách nghệ kinh đô, kỳ 2 (7/2022)
 *  [7] vnexpress.net/nghe-lam-huong-700-nam-4037977.html (1/2020)
 *  [8] baophapluat.vn/ngay-tet-noi-chuyen-lang-tram-huong-xu-hue-post269898.html (2/2018)
 *  [9] thanhtra.com.vn – Làng hương Thủy Xuân rộn ràng "mùa Tết" (1/2020)
 * [10] vietnam.vnanet.vn – Thuy Xuan Incense Village, a cultural symbol of Hue (4/2025)
 * [11] baolamdong.vn/lang-huong-thuy-xuan-di-san-tram-nam-ruc-ro-sac-mau-co-do-hue-426409.html (2/2026)
 *
 * Các nguồn chưa thống nhất: tuổi nghề (khoảng 700 năm / từ thời Nguyễn / không rõ),
 * thời điểm mệ Tuyết bắt đầu làm từ thiện (2012–2014), tuổi mệ vào nghề (9 / 10 tuổi).
 */

import type { StoryPageInput } from './storyPages';

const img = (n: number) => `/huongthuyxuan-img/bao-huong-thuy-xuan-${n}.webp`;
const PORTRAIT: [number, number] = [1200, 1800];

export const THUY_XUAN_STORY_PAGES: StoryPageInput[] = [
  // [2][6][7][11]
  {
    title: { vi: 'Con đường thơm mùi hương', en: 'A road scented with incense' },
    text: {
      vi: 'Từ trung tâm Huế đi về phía tây nam chừng 7 km, dọc đường Huyền Trân Công Chúa, bạn sẽ gặp những bức tường phủ kín bó hương đỏ, vàng, xanh. Đó là làng hương Thủy Xuân.\nLàng nằm dưới chân đồi Vọng Cảnh, gần lăng Tự Đức và lăng Đồng Khánh. Khách đi thăm lăng thường dừng lại vì sắc màu, rồi ở lại lâu hơn vì mùi trầm, mùi quế thoảng trong gió và tiếng mời chào hiền hậu của người làng.',
      en: 'About 7 km southwest of central Hue, along Huyen Tran Cong Chua road, whole walls are covered with bundles of red, yellow and green incense. This is Thuy Xuan.\nThe village lies at the foot of Vong Canh Hill, near the tombs of emperors Tu Duc and Dong Khanh. Visitors on their way to the tombs often stop for the colours, then linger for the scent of agarwood and cinnamon and the gentle welcome of the villagers.',
    },
    image: img(1),
    imageCaption: { vi: 'Bức tường hương bên đường Huyền Trân Công Chúa', en: 'A wall of incense on Huyen Tran Cong Chua road' },
  },
  // [1][2][7][8][10][11]
  {
    title: { vi: 'Nghề có từ bao giờ?', en: 'How old is the craft?' },
    text: {
      vi: 'Nhiều bài báo và lời kể trong làng nói nghề hương đã khoảng 700 năm tuổi. Các bậc cao niên lại nhắc đến thời vua Minh Mạng, khi triều đình chọn thợ làm hương cho việc tế lễ. Đến nay chưa có tài liệu nào ghi chính xác nghề ra đời khi nào.\nĐiều được nhắc nhiều hơn cả là dưới triều Nguyễn, hương Thủy Xuân đã theo chân người Huế vào cung đình, phủ quan và từng mái nhà. Cuối năm 2021, nghề được tỉnh Thừa Thiên Huế công nhận là nghề truyền thống.',
      en: 'Many articles and village stories say the craft is some 700 years old. Elders speak instead of Emperor Minh Mang’s reign, when the court chose artisans to make incense for its rites. No document records exactly when it began.\nWhat most accounts agree on is that under the Nguyen dynasty, Thuy Xuan incense reached the palace, mandarins’ residences and ordinary homes. In late 2021 the province recognised it as a traditional craft.',
    },
    image: img(2),
    imageCaption: { vi: 'Quán Mệ Tuyết ở làng hương', en: 'Me Tuyet’s shop in the incense village' },
  },
  // [1]
  {
    title: { vi: 'Cô bé học nghề từ ông ngoại', en: 'A girl taught by her grandfather' },
    text: {
      vi: 'Ở Huế, “mệ” là tiếng gọi bà đầy thân thương. Mệ Tuyết tên đầy đủ là Tôn Nữ Ánh Tuyết, theo nghề từ năm chín tuổi. Ông ngoại buôn trầm trong làng, thấy cháu lanh tay nên dạy cho từng công đoạn: se thân hương, trộn bột, phơi sao cho cây hương thơm bền mà không gãy.\nCó lúc mệ rời nghề đi buôn bán, rồi lại trở về. Năm 1996, mệ dựng một quán hương nhỏ bên đường, vừa làm vừa bán, và là một trong ba người đầu tiên của làng đem nghề ra giới thiệu với du khách.',
      en: 'In Hue, “me” is an affectionate word for grandmother. Me Tuyet, whose full name is Ton Nu Anh Tuyet, took up the craft at nine. Her grandfather, an agarwood trader in the village, saw her quick hands and taught her each step: shaping, mixing, and drying so that a stick stays fragrant without snapping.\nShe left for a time to trade, then came back. In 1996 she opened a small roadside stall, and says she was one of the first three villagers to share the craft with visitors.',
    },
    image: img(3),
    imageSize: PORTRAIT,
    imageCaption: { vi: 'Mệ Tuyết bên sạp hương', en: 'Me Tuyet at her incense stall' },
  },
  // [7][8][9]
  {
    title: { vi: 'Bắt đầu từ que tăm tre', en: 'It starts with a bamboo core' },
    text: {
      vi: 'Mỗi cây hương có ba phần: tăm hương, bột trầm và chất keo.\nTăm hương vót từ ruột tre già, chẻ mảnh rồi phơi nắng nhiều ngày cho thật khô. Phần chân được nhúng nhiều lần vào nước màu nóng. Người thợ bảo nước càng nóng thì màu chân hương càng tươi.\nNhuộm xong lại đem phơi. Một que tăm nhỏ xíu như trên tay mệ Tuyết đã đi qua bao nhiêu công như thế, trước cả khi chạm vào bột hương.',
      en: 'Every stick has three parts: a bamboo core, incense powder and a natural glue.\nThe core is whittled from the inner wood of mature bamboo, split thin and sun-dried for days. Its foot is dipped several times in hot dye. Artisans say the hotter the water, the brighter the colour.\nThen it is dried again. The slender stick in Me Tuyet’s hand has already been through all this work before it ever touches the incense powder.',
    },
    image: img(4),
    imageCaption: { vi: 'Mệ Tuyết chỉ cho khách xem que hương', en: 'Me Tuyet showing visitors an incense stick' },
  },
  // [7][8][9]
  {
    title: { vi: 'Mùi hương trong khay bột', en: 'The scent in the tray' },
    text: {
      vi: 'Cái hồn của hương nằm ở bột. Ngoài trầm, người Thủy Xuân dùng nhiều vị quen của thuốc Bắc và vườn nhà: quế chi, hoa hồi, đinh hương, thảo quả, nụ tùng, bạch đàn, hoa bưởi phơi khô.\nTất cả được trộn với keo từ vỏ cây bời lời rồi nhào nước đến khi dẻo quánh. Bao nhiêu trầm, bao nhiêu quế thì mỗi nhà một công thức, truyền từ đời này sang đời khác. Vì vậy, hương của mỗi quán có một mùi rất riêng.',
      en: 'The soul of incense is its powder. Besides agarwood, Thuy Xuan makers use ingredients familiar from traditional medicine and home gardens: cinnamon twig, star anise, clove, black cardamom, pine buds, eucalyptus and dried pomelo flowers.\nThese are mixed with glue from the bark of the boi loi tree, then kneaded with water into a firm, sticky dough. The proportions are each family’s own, passed down the generations, so every shop has its own scent.',
    },
    image: img(5),
    imageCaption: { vi: 'Quanh khay bột hương ở quán Mệ Tuyết', en: 'Around the incense tray at Me Tuyet’s shop' },
  },
  // [9] + quan sát từ ảnh
  {
    title: { vi: 'Lăn một cây hương', en: 'Rolling a stick' },
    text: {
      vi: 'Se hương là công đoạn đòi hỏi khéo léo nhất. Người thợ đặt que tăm và nhúm bột dẻo lên tấm ván gỗ, tay cầm bàn lăn, đẩy tới một đường thật đều. Bột cứ thế ôm dần lấy thân tre.\nLăn phải nhẹ mà chắc tay. Mạnh quá thì bột dồn cục, nhẹ quá thì bột không bám. Cây hương đẹp là cây thon, tròn và mịn từ đầu đến chân. Nhìn mệ làm thì dễ, đến khi tự lăn mới thấy đôi tay ấy giỏi đến chừng nào.',
      en: 'Rolling asks for the most skill. The core and a pinch of dough are laid on a wooden board, and a hand-held paddle is pushed forward in one even stroke, so the dough wraps itself around the bamboo.\nThe touch must be light yet firm: too hard and the dough bunches up, too soft and it will not cling. A good stick is slim, round and smooth from end to end. It looks easy when an artisan does it, until you try it yourself.',
    },
    image: img(6),
    imageCaption: { vi: 'Khách tự tay lăn hương trên ván gỗ', en: 'A visitor rolling incense on the wooden board' },
  },
  // [8][9] (3.000–4.000 cây/ngày; máy nhanh gấp 3–5 lần)
  {
    title: { vi: 'Nắng, gió và đôi tay', en: 'Sun, wind and two hands' },
    text: {
      vi: 'Hương se xong phải phơi nắng nhiều ngày. Thiếu nắng, hương dễ mốc, nên người làm hương luôn ngóng trời. Khô rồi, hương mới được phân loại, bó lại và cho vào bao.\nLàm bằng tay, một người thợ giỏi se được khoảng 3.000–4.000 cây mỗi ngày. Máy làm nhanh hơn gấp nhiều lần, và nay nhiều nhà đã dùng máy. Bận nhất là những tháng cuối năm, khi hương Thủy Xuân theo các chuyến hàng về bàn thờ ngày Tết của muôn nhà.',
      en: 'Freshly rolled incense needs days of sun. Without it the sticks turn mouldy, so makers are always watching the sky. Only when dry are they sorted, bundled and bagged.\nBy hand, a skilled maker can roll some 3,000–4,000 sticks a day. Machines are several times faster, and many households now use them. The busiest time is the end of the year, when Thuy Xuan incense travels to family altars for Tet.',
    },
    image: img(7),
    imageCaption: { vi: 'Mệ Tuyết cho hương vào bao', en: 'Me Tuyet bagging finished incense' },
  },
  // [2][6][7]
  {
    title: { vi: 'Khi bó hương nở thành hoa', en: 'When incense blooms' },
    text: {
      vi: 'Ngày trước, cây hương chỉ có hai màu: thân nâu và chân đỏ. Thảm hương rực rỡ hôm nay là chuyện mới có gần đây.\nTheo báo chí, bà Tôn Nữ Mộng Hoa, một chủ quán trong làng, sau lần đón đoàn khách nước ngoài đã đem những bó chân hương nhiều màu ra bày trước tiệm cho bắt mắt. Bà con thấy đẹp nên làm theo. Từ đó, bó hương xòe tròn như đóa hoa trở thành hình ảnh quen thuộc của Thủy Xuân.',
      en: 'Incense once came in just two colours: a brown body and a red foot. The bright carpets seen today are a much more recent idea.\nAccording to press reports, village shopkeeper Ton Nu Mong Hoa, after receiving a group of foreign visitors, set out bundles of many colours in front of her shop to catch the eye. Neighbours liked the look and followed. Since then, bundles fanned open like flowers have become the image of Thuy Xuan.',
    },
    image: img(8),
    imageCaption: { vi: 'Thảm chân hương nhiều màu', en: 'A carpet of coloured incense sticks' },
  },
  // [4] + quan sát từ ảnh
  {
    title: { vi: 'Bài học nhỏ bên khay hương', en: 'A small lesson by the tray' },
    text: {
      vi: 'Ở Thủy Xuân, khách không chỉ đứng nhìn. Nhiều nhà sẵn lòng giới thiệu nghề và để khách thử vài công đoạn đơn giản.\nMệ Tuyết ngồi sát bên, cầm tay chỉ từng chút: bốc bột bao nhiêu, đặt que thế nào, lăn từ đâu tới đâu. Cây hương đầu tiên thường hơi méo, chỗ dày chỗ mỏng, nhưng ai cũng muốn đem về. Một nghề được giữ lại cũng từ những bài học nhỏ và tiếng cười như vậy.',
      en: 'In Thuy Xuan, visitors do more than watch. Many households gladly introduce the craft and let guests try a few simple steps.\nMe Tuyet sits close and guides their hands: how much dough to take, where to lay the stick, how far to roll. A first stick usually turns out a little crooked, thick here and thin there, yet everyone wants to take it home. Small lessons and laughter like this also help keep a craft alive.',
    },
    image: img(9),
    imageCaption: { vi: 'Mệ Tuyết hướng dẫn khách làm hương', en: 'Me Tuyet teaching visitors to make incense' },
  },
  // [1][3][5]
  {
    title: { vi: 'Tiền lời dành cho bệnh nhi', en: 'Profits for young patients' },
    text: {
      vi: 'Sau nụ cười của mệ Tuyết là một câu chuyện khác. Hơn mười năm qua, mệ dành tiền lời từ hương và quà lưu niệm để giúp bệnh nhân ung thư, phần nhiều là các em nhỏ ở Bệnh viện Trung ương Huế.\nTheo báo Tuổi Trẻ năm 2022, mỗi đợt có khoảng 500 bệnh nhân nhận quà và bao lì xì từ mệ. Một nữ điều dưỡng ví mệ “như Bồ Tát sống”. Mua một bó hương ở đây, có khi bạn cũng đang góp một phần nhỏ vào những món quà ấy.',
      en: 'Behind Me Tuyet’s smile is another story. For more than ten years she has used the profits from incense and souvenirs to help cancer patients, many of them children at Hue Central Hospital.\nTuoi Tre newspaper reported in 2022 that around 500 patients received gifts and lucky money in each round. One nurse called her “a living Bodhisattva”. Buying a bundle of incense here may add a little to those gifts.',
    },
    image: img(10),
    imageSize: PORTRAIT,
    imageCaption: { vi: 'Nụ cười của mệ Tuyết', en: 'Me Tuyet laughing with visitors' },
  },
  // [2][4][6][7][9]
  {
    title: { vi: 'Ghé làng, nhớ điều gì?', en: 'Tips for your visit' },
    text: {
      vi: 'Vào làng không mất vé, chụp ảnh cũng miễn phí. Nhiều quán cho mượn quạt, nón lá; áo dài và cổ phục thì thuê có trả tiền.\nHãy chọn ngày nắng để thấy hương được đem phơi, và hỏi chủ quán trước khi bước vào giữa thảm hương. Nếu muốn mua về làm quà, làng có hương trầm, hương quế, hương sả, hương vòng và nụ trầm. Một bó hương nhỏ mua tại quán là lời cảm ơn thiết thực nhất dành cho người giữ nghề.',
      en: 'There is no entrance fee and taking photos is free. Many shops lend fans and conical hats; ao dai and historical costumes are for hire.\nChoose a sunny day to see incense drying, and ask the owner before stepping among the bundles. To take home, there are agarwood, cinnamon and lemongrass sticks, incense coils and agarwood cones. A small bundle bought at the shop is the most practical way to thank those who keep the craft.',
    },
    image: img(11),
    imageSize: PORTRAIT,
    imageCaption: { vi: 'Hai vị khách nhỏ giữa những bó hương', en: 'Two young visitors among the incense bundles' },
  },
  // [1][2][3]
  {
    title: { vi: 'Mong một người nối tay', en: 'Hoping for hands to follow' },
    text: {
      vi: 'Hơn mười năm trước, mệ Tuyết mang “ngôi sao hương”, ghép từ năm bó hương đủ màu, đến Festival Huế và được trao giải. Nay mệ vẫn đều đặn ra quán, bày hàng rồi ngồi se từng cây hương.\n“Mệ cũng chẳng mong chi nhiều, chỉ cần có đứa nối tay mệ làm tiếp”, mệ nói với báo Đại Đoàn Kết năm 2025.\nNăm 2023, làng có khoảng 25–30 hộ sản xuất và kinh doanh hương trầm. Mùi hương ấy còn bay xa, chừng nào còn người chịu ngồi xuống học nghề.',
      en: 'Over a decade ago, Me Tuyet took her “incense star”, made of five coloured bundles, to the Hue Festival and won a prize. She still comes to the shop regularly, sets out her goods and sits down to roll.\n“I don’t hope for much, only for someone to carry on after me,” she told Dai Doan Ket newspaper in 2025.\nIn 2023, some 25–30 households made and sold incense here. The scent will travel on for as long as someone is willing to sit down and learn.',
    },
    image: img(12),
    imageCaption: { vi: 'Đôi tay mệ Tuyết bên bó hương', en: 'Me Tuyet’s hands at work on a bundle' },
  },
];
