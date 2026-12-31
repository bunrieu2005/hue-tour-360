import { SINH_STORY_PAGES } from './storybook/sinhStoryPages';
import { THANH_TIEN_STORY_PAGES } from './storybook/thanhTienStoryPages';
import { THUY_XUAN_STORY_PAGES } from './storybook/thuyXuanStoryPages';
import type { StoryPageInput } from './storybook/storyPages';

export type ActivityType = 'painting' | 'sequencing' | 'incense' | 'crafting' | 'pottery' | 'weaving';

export interface ArtisanProfile {
  name: string;
  age: number;
  experience: string;
  story: { vi: string; en: string };
  /** true = female (Bà), false = male (Ông); used for honorifics in VI */
  isFemale?: boolean;
}

export interface VisitInfoItem {
  icon: 'people' | 'distance' | 'activity' | 'season';
  label: { vi: string; en: string };
  value: { vi: string; en: string };
}

export interface Village {
  id: string;
  name: { vi: string; en: string };
  description: { vi: string; en: string };
  history: { vi: string; en: string };
  // Tùy chọn: nội dung lịch sử dạng HTML giàu định dạng (để chèn ảnh/tiêu đề như bài báo)
  historyHtml?: { vi?: string; en?: string };
  /** Tùy chọn: nội dung từng trang của cuốn sổ câu chuyện (thay cho phần dựng tự động). */
  storyPages?: StoryPageInput[];
  artisan: ArtisanProfile;
  workshopArtisans?: ArtisanProfile[];
  process: {
    title: { vi: string; en: string };
    steps: { vi: string[]; en: string[] };
  };
  activity: {
    type: ActivityType;
    title: { vi: string; en: string };
    description: { vi: string; en: string };
  };
  image: string;
  mapImage?: string;
  mapUrl?: string;
  address?: string;
  /** Từ khóa đúng tên địa điểm trên Google Maps → trang bản đồ của sổ nhúng Google Maps thật thay cho mapImage. */
  mapQuery?: string;
  /** Tùy chọn: các dòng thông tin ở trang "Thông tin tham quan" của sổ. */
  visitInfo?: VisitInfoItem[];
}

export interface Quiz {
  villageId: string;
  questions: {
    question: { vi: string; en: string };
    options: { vi: string[]; en: string[] };
    correctAnswer: number;
  }[];
}

export interface Reward {
  id: string;
  type: 'homestay' | 'souvenir' | 'cafe' | 'tour' | 'restaurant' | 'spa';
  partner: string;
  title: { vi: string; en: string };
  description: { vi: string; en: string };
  discount: string;
  code: string;
}

export const villages: Village[] = [
  {
    id: 'sinh-painting',
    name: { vi: 'Làng Tranh Sình', en: 'Sinh Painting Village' },
    description: { vi: 'Làng nghề tranh dân gian hơn 400 năm bên sông Hương, nổi tiếng với dòng tranh thờ cúng in từ mộc bản và tô màu bằng tay.', en: 'A folk painting village more than 400 years old beside the Perfume River, known for ritual pictures printed from woodblocks and coloured by hand.' },
    history: { vi: 'Làng Sình, tên chữ là Lại Ân, nay thuộc phường Dương Nỗ, TP. Huế. Nghề làm tranh được cho là có hơn 400 năm, chủ yếu phục vụ thờ cúng trong lễ cầu an, giải hạn và dịp Tết. Tranh in nét viền từ mộc bản rồi tô màu bằng tay; màu xưa lấy từ cây cỏ, gạch non và tro bếp. Tranh làng Sình được công nhận là nghề truyền thống năm 2016.', en: 'Sinh village, formally named Lai An, now belongs to Duong No ward, Hue City. Its picture-making is said to be more than 400 years old and mainly serves worship: rites for peace, warding off misfortune, and Lunar New Year. Outlines are printed from woodblocks and coloured by hand; the old colours came from plants, soft brick and hearth ash. It was recognised as a traditional craft in 2016.' },
    storyPages: SINH_STORY_PAGES,
    // Bài viết trình bày như tờ báo với ảnh minh họa theo yêu cầu (VI)
    historyHtml: {
      vi: `
        <article class="prose prose-stone max-w-none">
          <h3 class="text-2xl font-bold mb-4">1. Đôi nét về làng Sình Huế</h3>
          <p>Làng Sình Huế có địa chỉ ở thôn Lại Ân, TP. Huế. Ngôi làng nằm ven sông Hương, liền kề ngã ba sông Hương hợp với sông Bồ.</p>
          <p>Trước đây, vào khoảng thế kỷ XV, có rất nhiều người dân ở các tỉnh lân cận đã tới đây và lập ra làng Sình. Có thời điểm, ngôi làng này được biết tới là một trong những trung tâm buôn bán sầm uất bậc nhất xứ kinh kỳ.</p>
          <p>Đến với làng Sình Huế ngày nay, du khách sẽ được khám phá nét độc đáo của tranh làng Sình, hòa mình cùng lễ hội vật làng Sình mùng 10 tháng Giêng âm lịch hay thưởng thức các món ăn đặc sản có 1-0-2 như: bánh ép, cơm hến, bánh bột lọc, bún bò Huế,...</p>

          <figure class="my-6">
            <img src="/tranhlangsinh-img/bao-lang-sinh-1.png" alt="Bản khắc gỗ, dụng cụ và những bức tranh làng Sình đang tô màu" class="w-full h-auto rounded-xl shadow-md" />
       
          </figure>

          <h3 class="text-2xl font-bold mb-4">Khám phá nét độc đáo của tranh làng Sình xứ Huế</h3>
          <p>Ghé thăm làng Sình xứ Huế, du khách sẽ được tự mình trải nghiệm các công đoạn để làm ra một bức tranh. Nghe những nghệ nhân làng Sình chia sẻ câu chuyện, nét độc đáo của loại hình hội họa dân gian này và cũng có thể mua tranh làng Sình về làm quà sau chuyến du lịch.</p>

          <figure class="my-6">
            <img src="/tranhlangsinh-img/bao-lang-sinh-2.png" alt="Du khách trước xưởng tranh dân gian làng Sình của nghệ nhân Kỳ Hữu Phước" class="w-full h-auto rounded-xl shadow-md" />
           
          </figure>
        </article>
      `
    },
    artisan: { name: 'Nghệ nhân Kỳ Hữu Phước', age: 72, experience: '50 năm', isFemale: false, story: { vi: 'Sinh ra trong gia đình có truyền thống làm tranh nhiều đời tại làng Sình, nghệ nhân Kỳ Hữu Phước — 72 tuổi — đã gắn bó với nghề hơn 50 năm. Ông là một trong số ít người còn giữ bí quyết pha chế màu tự nhiên từ lá, hoa và khoáng vật. Ông chia sẻ: "Mỗi nét vẽ, mỗi màu sắc đều mang trong mình tâm hồn của người nghệ nhân. Tranh Sình không chỉ là hình vẽ mà còn là câu chuyện văn hóa, là lời cầu nguyện gửi đến tổ tiên." Ông đang truyền dạy nghề cho con cháu với mong muốn bảo tồn di sản quý báu này.', en: 'Born into a multi-generational painting family in Sinh village, artisan Ky Huu Phuoc — 72 years old — has devoted over 50 years to the craft. He is one of the few remaining masters who knows the secret of mixing natural pigments from leaves, flowers, and minerals. He shares: "Each stroke, each color carries the artisan\'s soul. Sinh paintings are not just images — they are cultural stories, prayers sent to the ancestors." He is teaching the craft to his children and grandchildren, hoping to preserve this precious heritage.' } },
    process: { title: { vi: 'Quy trình làm tranh Sình', en: 'Sinh Painting Process' }, steps: { vi: ['Chuẩn bị giấy dó truyền thống — loại giấy thủ công mịn, bền, thấm màu tốt', 'Khắc bản gỗ với hoa văn theo mẫu truyền thống đã lưu truyền qua nhiều đời', 'In bản khắc lên giấy dó bằng mực đen từ bồ hóng và keo thực vật', 'Pha màu tự nhiên: đỏ từ gạch son, vàng từ nghệ, xanh từ lá cây, đen từ than', 'Tô màu thủ công từng vùng theo thứ tự nhạt trước, đậm sau', 'Hoàn thiện chi tiết và phơi khô tự nhiên'], en: ['Prepare traditional do paper — fine handmade paper that absorbs color well', 'Carve wooden blocks with traditional patterns passed down through generations', 'Print the carved block onto do paper using black ink from soot and plant glue', 'Mix natural pigments: red from cinnabar, yellow from turmeric, green from leaves, black from charcoal', 'Hand-color each area from light to dark shades', 'Finish details and dry naturally in open air'] } },
    activity: { type: 'painting', title: { vi: 'Tô màu tranh Sình', en: 'Color a Sinh Painting' }, description: { vi: 'Hãy trải nghiệm tô màu một bức tranh dân gian Sình theo phong cách truyền thống với các màu tự nhiên!', en: 'Experience coloring a Sinh folk painting in traditional style with natural pigments!' } },
    image: 'sinh-painting',
    mapImage: '/maps/map-googlemap/langsinh-mapgg.png',
    mapUrl: 'https://www.google.com/maps/place/L%C3%A0ng+Tranh+S%C3%ACnh',
    address: 'Lại Ân, phường Dương Nỗ, TP. Huế, Việt Nam',
    mapQuery: 'Tranh làng Sình - nghệ nhân Kỳ Hữu Phước, Lại Ân, Dương Nỗ, Huế',
    visitInfo: [
      { icon: 'people', label: { vi: 'Chủ xưởng', en: 'Your hosts' }, value: { vi: 'Nghệ nhân Kỳ Hữu Phước và bà Trần Thị Gái', en: 'Artisan Ky Huu Phuoc and Mrs Tran Thi Gai' } },
      { icon: 'distance', label: { vi: 'Khoảng cách', en: 'Distance' }, value: { vi: 'Khoảng 9–10 km từ trung tâm Huế', en: 'About 9–10 km from central Hue' } },
      { icon: 'activity', label: { vi: 'Trải nghiệm', en: 'What to do' }, value: { vi: 'Xem mộc bản cổ, tự tay in và tô màu tranh', en: 'See old woodblocks, print and colour your own picture' } },
      { icon: 'season', label: { vi: 'Thời điểm đẹp', en: 'Best time' }, value: { vi: 'Tháng 10 đến tháng Chạp âm lịch (mùa tranh Tết), hoặc mùng 10 tháng Giêng (hội vật)', en: 'Lunar months 10–12 (Tet prints), or the 10th of lunar January (wrestling festival)' } },
    ],
  },
  {
    id: 'thanh-tien-paper-flower',
    name: { vi: 'Làng Hoa Giấy Thanh Tiên', en: 'Thanh Tien Paper Flower Village' },
    description: { vi: 'Làng nghề hơn 300 năm tuổi ven sông Hương, nổi tiếng với những cành hoa làm từ tre và giấy màu dâng lên bàn thờ mỗi dịp Tết, cùng đóa sen giấy được phục dựng.', en: 'A riverside craft village more than 300 years old, known for the bamboo and paper flowers placed on altars at Tet and for its revived paper lotus.' },
    history: { vi: 'Nghề làm hoa giấy Thanh Tiên đã hơn 300 năm tuổi, theo lời kể có từ thời các chúa Nguyễn. Hoa làm từ tre và giấy màu, trước hết để dâng lên bàn thờ và thay mới mỗi dịp Tết. Có lúc nghề gần như mai một và hoa sen giấy thất truyền hàng chục năm, cho đến khi họa sĩ Thân Văn Huy phục dựng thành công. Năm 2013, làng được công nhận là làng nghề truyền thống; năm 2019 trở thành điểm du lịch. Ngày nay hoa được làm quanh năm, vừa để thờ cúng vừa để trang trí.', en: 'Paper flower making in Thanh Tien is more than 300 years old and is said to date from the time of the Nguyen lords. Made of bamboo and coloured paper, the flowers were first of all altar offerings, renewed each Tet. The craft came close to dying out and the paper lotus was lost for decades, until painter Than Van Huy revived it. The village was recognised as a traditional craft village in 2013 and as a tourism site in 2019. Flowers are now made all year, for worship and for decoration.' },
    storyPages: THANH_TIEN_STORY_PAGES,
    historyHtml: {
      vi: `
        <article class="prose prose-stone max-w-none">
          <h3 class="text-2xl font-bold mb-4">1. Hơn ba thế kỷ bên dòng sông Hương</h3>
          <p>Nghề làm hoa giấy ở Thanh Tiên hình thành từ khoảng thế kỷ XVII–XVIII. Cuối năm ở miền Trung thường mưa dầm, gió bấc, hoa tươi nhanh héo trên bàn thờ, nên người làng sáng tạo ra những cành hoa từ tre và giấy nhuộm màu tự nhiên để dâng lên Ông Táo, gia tiên và am miếu quanh năm. Mỗi cành hoa gói ghém sự chỉn chu, lòng hiếu kính tiền nhân và ước vọng một năm mới ấm no.</p>

          <figure class="my-6">
            <img src="/hoagiaythanhtien-img/bao-hgtt1.png" alt="Hoa giấy Thanh Tiên – phơi giấy nhuộm màu tự nhiên" class="w-full h-auto rounded-xl shadow-md" />
          </figure>

          <h3 class="text-2xl font-bold mb-4">2. Nhịp làng mỗi độ Tết đến</h3>
          <p>Từ tháng Chạp, sân làng phơi san sát giấy nhuộm đỏ, vàng, cam, tím; các thế hệ cùng vót cành, dập cánh, se nhụy, bó hoa. Đến khoảng 23 tháng Chạp, hoa theo chân người bán tỏa đi các chợ Huế như Đông Ba, An Cựu, Bến Ngự.</p>

          <figure class="my-6">
            <img src="/hoagiaythanhtien-img/bao-hgtt2.png" alt="Nghệ nhân Thanh Tiên dập cánh và lắp ghép hoa giấy" class="w-full h-auto rounded-xl shadow-md" />
          </figure>

          <h3 class="text-2xl font-bold mb-4">3. Hồi sinh cùng sen giấy</h3>
          <p>Trước sức ép của hoa nhựa giá rẻ, nghệ nhân vẫn giữ kỹ thuật nhuộm thảo mộc và làm thủ công, tạo ra dòng hoa sen giấy với màu chuyển nhẹ từ gốc đến đầu cánh. Từ vật phẩm tín ngưỡng, sen giấy đã vào các không gian trưng bày, Festival Huế và trở thành món quà lưu niệm văn hóa.</p>

          <h3 class="text-2xl font-bold mb-4">4. Quy trình làm hoa giấy</h3>
          <p>Bước 1 – Chọn và xử lý tre: tre già, dẻo, không mọt; chẻ nan, vót tròn, phơi khô.</p>
          <p>Bước 2 – Nhuộm màu thiên nhiên: lá dứa, củ nghệ, vỏ hạt điều, hoa hòe, quả dành dành, tro rơm... cho gam màu trầm ấm, bền màu.</p>
          <p>Bước 3 – Nhuộm giấy, phơi nắng: nhúng giấy qua nước màu rồi phơi giàn tre để màu thấm đều.</p>
          <p>Bước 4 – Tạo hình, ghép hoa: cắt khuôn, dập gân cánh, ghép từng lớp vào đầu cành, cố định bằng hồ truyền thống. Các loài quen thuộc: cúc, hồng, tường vi, lay ơn, bìm bìm.</p>

          <figure class="my-6">
            <img src="/hoagiaythanhtien-img/bao-hgtt3.png" alt="Sản phẩm hoa giấy Thanh Tiên hoàn thiện" class="w-full h-auto rounded-xl shadow-md" />
          </figure>

          <h3 class="text-2xl font-bold mb-4">5. Thông tin tham quan</h3>
          <p>Địa chỉ: Làng Thanh Tiên, phường Dương Nỗ (trước đây thuộc xã Phú Mậu), TP. Huế.</p>
          <p>Thời điểm đẹp: ngày nắng ráo; rộn ràng nhất từ đầu tháng Chạp đến 23 tháng Chạp âm lịch.</p>
          <p>Hoạt động: xem nhuộm màu tự nhiên, chụp ảnh, giao lưu nghệ nhân, tự tay làm hoa giấy và hoa sen giấy.</p>
        </article>
      `,
    },
    artisan: { name: 'Trần Phú', age: 65, experience: '45 năm', isFemale: false, story: { vi: 'Hơn 45 năm gắn bó với hoa giấy Thanh Tiên, nghệ nhân Trần Phú vẫn tự tay ghép từng bông hoa. Với ông, điều khó nhất không nằm ở kỹ thuật mà ở sự bền bỉ và tỉ mỉ của người làm nghề.', en: 'With more than 45 years devoted to Thanh Tien paper flowers, artisan Tran Phu still assembles each bloom by hand. For him, the hardest part is not technique but patience and care.' } },
    process: { title: { vi: 'Quy trình làm hoa giấy', en: 'Paper Flower Making Process' }, steps: { vi: ['Chọn giấy màu chất lượng tốt, cắt theo khuôn mẫu từng loại hoa', 'Nhuộm màu giấy thêm bằng màu thực vật để tạo sắc tự nhiên, chuyển màu mềm mại', 'Gấp và cuộn tỉ mỉ từng cánh hoa, tạo độ cong tự nhiên bằng que tre nhỏ', 'Lắp ráp các cánh hoa quanh nhị hoa bằng keo tự nhiên và chỉ buộc', 'Gắn hoa hoàn chỉnh vào cành tre đã được uốn và nhuộm màu', 'Hoàn thiện: thêm lá, nụ hoa và trình bày thành bó hoặc cành'], en: ['Select quality colored paper and cut according to templates for each flower type', 'Add plant-based dye to create natural shades with soft color transitions', 'Carefully fold and curl each petal using a small bamboo stick', 'Assemble petals around the flower center using natural glue and thread', 'Attach completed flowers to bamboo branches bent and colored appropriately', 'Finish: add leaves, flower buds, and arrange into bouquets or branches'] } },
    activity: { type: 'sequencing', title: { vi: 'Sắp xếp quy trình làm hoa', en: 'Arrange the Flower-Making Steps' }, description: { vi: 'Hãy sắp xếp các bước làm hoa giấy Thanh Tiên theo đúng thứ tự truyền thống!', en: 'Arrange the Thanh Tien paper flower making steps in the correct traditional order!' } },
    image: 'thanh-tien-paper-flower',
    mapImage: '/maps/map-googlemap/hoagiaythanhtien-mapgg.png',
    // Nhà nghệ nhân Trần Phú chưa có trên Google Maps: ghim gần đúng ở đầu làng, phía làng Sình.
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=16.5148,107.5807',
    address: 'Đầu làng Thanh Tiên (phía gần làng Sình), phường Dương Nỗ, TP. Huế',
    mapQuery: '16.5148,107.5807',
    visitInfo: [
      { icon: 'people', label: { vi: 'Nghệ nhân', en: 'Artisan' }, value: { vi: 'Nghệ nhân Trần Phú', en: 'Artisan Tran Phu' } },
      { icon: 'distance', label: { vi: 'Khoảng cách', en: 'Distance' }, value: { vi: 'Khoảng 8–10 km từ trung tâm Huế, gần xưởng tranh Kỳ Hữu Phước ở làng Sình', en: 'About 8–10 km from central Hue, near Ky Huu Phuoc’s workshop in Sinh' } },
      { icon: 'activity', label: { vi: 'Trải nghiệm', en: 'What to do' }, value: { vi: 'Xem làm hoa, tự tay ghép hoa giấy, chụp ảnh', en: 'Watch the craft, make a paper flower, take photos' } },
      { icon: 'season', label: { vi: 'Thời điểm đẹp', en: 'Best time' }, value: { vi: 'Tháng 11 đến tháng Chạp âm lịch, khi làng vào vụ Tết', en: 'Lunar months 11–12, the Tet flower season' } },
    ],
  },
  {
    id: 'thuy-xuan-incense',
    name: { vi: 'Làng Hương Thủy Xuân', en: 'Thuy Xuan Incense Village' },
    description: { vi: 'Làng hương dưới chân đồi Vọng Cảnh, nổi tiếng với hương trầm se tay và những bó chân hương xòe nhiều màu như hoa bên đường Huyền Trân Công Chúa.', en: 'At the foot of Vong Canh Hill, Thuy Xuan is known for its hand-rolled agarwood incense and for the colourful bundles fanned open like flowers along Huyen Tran Cong Chua road.' },
    history: { vi: 'Làng hương Thủy Xuân thuộc phường Thủy Xuân, thành phố Huế, cách trung tâm khoảng 7 km về hướng tây nam. Chưa có tài liệu ghi chính xác nghề ra đời khi nào: nhiều lời kể nói khoảng 700 năm, các bậc cao niên lại nhắc đến thời vua Minh Mạng. Dưới triều Nguyễn, làng cung cấp hương cho cung đình, phủ quan và người dân. Cuối năm 2021, nghề được tỉnh Thừa Thiên Huế công nhận là nghề truyền thống. Ngày nay, nhiều hộ vừa làm hương vừa đón khách tham quan, trải nghiệm.', en: 'Thuy Xuan incense village lies in Thuy Xuan ward, about 7 km southwest of central Hue. No document records exactly when the craft began: many accounts say some 700 years ago, while village elders speak of Emperor Minh Mang’s reign. Under the Nguyen dynasty it supplied incense to the court, mandarins and local people. In late 2021 the province recognised it as a traditional craft. Today many households both make incense and welcome visitors.' },
    storyPages: THUY_XUAN_STORY_PAGES,
    historyHtml: {
      vi: `
        <article class="prose prose-stone max-w-none">
          <h3 class="text-2xl font-bold mb-4">1. Tổng quan làng hương Thủy Xuân</h3>
          <p>Làng hương Thủy Xuân thuộc phường Thủy Xuân, thành phố Huế, cách trung tâm khoảng 7 km về hướng Tây Nam. Khoảng cách này có thể đi mất khoảng 15 đến 20 phút. Làng vừa giữ nghề làm hương phục vụ thờ cúng, vừa là điểm tham quan quen thuộc của du khách.</p>
          <p>Theo lời kể truyền thống, tuổi nghề của làng khoảng hơn 700 năm. Cuối năm 2021, nghề hương trầm Thủy Xuân được tỉnh công nhận là nghề truyền thống. Du khách có thể tham quan miễn phí, chụp ảnh tự do rồi mua hương hoặc quà lưu niệm trực tiếp tại hộ làm nghề.</p>

          <figure class="my-6">
            <img src="/huongthuyxuan-img/bao1-htx.png" alt="Không gian làng hương Thủy Xuân với những bó hương nhiều màu" class="w-full h-auto rounded-xl shadow-md" />
          </figure>

          <h3 class="text-2xl font-bold mb-4">2. Lịch sử nghề hương</h3>
          <p>Nghề hình thành từ thời nhà Nguyễn, ban đầu phục vụ thờ cúng của triều đình và người dân. Trong thời phong kiến, làng cung cấp hương chủ yếu cho hoàng cung, phủ quan và dân chúng vùng Phú Xuân – Thuận Hóa; nghề truyền qua nhiều đời.</p>
          <p>Ghi chú: mốc 700 năm là lời kể truyền thống của người làng, trong khi triều Nguyễn bắt đầu từ năm 1802 nên hai mốc không khớp nhau.</p>
          <p>Ngày nay, làng trở thành điểm du lịch. Hàng chục cơ sở vừa thao diễn nghề vừa bán quà lưu niệm; một số nơi cho thuê áo dài, cổ phục để du khách chụp ảnh.</p>

          <figure class="my-6">
            <img src="/huongthuyxuan-img/bao2-htx.png" alt="Nghệ nhân se hương và phơi hương tại Thủy Xuân" class="w-full h-auto rounded-xl shadow-md" />
          </figure>

          <h3 class="text-2xl font-bold mb-4">3. Quy trình làm hương</h3>
          <p>Công đoạn chính gồm chuẩn bị nguyên liệu, trộn bột, se hương, phơi hương và bó thành sản phẩm.</p>
          <p>Nguyên liệu được chọn gồm bột gỗ, thảo mộc và nhựa cây, trộn theo tỷ lệ riêng để tạo mùi. Một số cơ sở sử dụng thêm bột quế, trầm và hồi.</p>
          <p>Bột được xay và nhào trộn thành khối bột dẻo. Sau đó, bột dẻo được se quanh lõi hương sao cho vừa mỏng vừa tròn rồi đem phơi.</p>
          <p>Hương được phơi dưới nắng cho khô, sau đó phân loại và đóng bó để bán hoặc dùng thờ cúng.</p>

          <figure class="my-6">
            <img src="/huongthuyxuan-img/bao3-htx.png" alt="Trưng bày hương nhiều màu thu hút du khách tại Thủy Xuân" class="w-full h-auto rounded-xl shadow-md" />
          </figure>

          <h3 class="text-2xl font-bold mb-4">4. Vì sao hương có nhiều màu?</h3>
          <p>Ngày xưa hương chủ yếu có hai màu nâu và đỏ. Nay người làng nhuộm thêm nhiều màu để trưng bày và bắt mắt.</p>
          <p>Cách xòe chân hương thành thảm màu không phải quy trình phơi truyền thống từ thời Nguyễn. Theo báo chí, bà Tôn Nữ Mộng Hoa là người đầu tiên bày những bó chân hương nhiều màu trước quán, sau đó bà con trong làng làm theo.</p>

          <h3 class="text-2xl font-bold mb-4">5. Du lịch và trải nghiệm</h3>
          <p>Du khách có thể xem nghệ nhân se hương, nghe giải thích nguyên liệu, cách phối trộn, se hương và phơi hương. Một số nơi cho du khách tự tay làm hương từ khâu chọn nguyên liệu đến phơi.</p>
          <p>Những hoạt động khác gồm chụp ảnh với giàn hương nhiều màu, mua hương và quà lưu niệm trực tiếp tại hộ làm nghề, hướng dẫn tham quan, cho thuê trang phục và trải nghiệm làm hương.</p>

          <h3 class="text-2xl font-bold mb-4">6. Thông tin tham quan</h3>
          <p>Địa chỉ: Quán Mệ Tuyết, 69 Huyền Trân Công Chúa, phường Thủy Xuân, TP. Huế.</p>
          <p>Điểm gần đó: lăng Tự Đức, đồi Vọng Cảnh và chùa Từ Hiếu.</p>
          <p>Gợi ý: đi ban ngày lúc trời nắng để thấy hương được phơi; hỏi ý chủ nhà trước khi chụp cận cảnh hoặc thuê trang phục.</p>
        </article>
      `,
    },
    // Tuổi: báo Tuổi Trẻ 6/2022 ghi 72 tuổi. Vào nghề từ năm chín tuổi: báo Đại Đoàn Kết 11/2025.
    artisan: { name: 'Nghệ nhân Tôn Nữ Ánh Tuyết - Làng Hương', age: 76, experience: 'Theo nghề từ năm chín tuổi', isFemale: true, story: { vi: 'Theo nghề từ năm chín tuổi, nghệ nhân Tôn Nữ Ánh Tuyết, thường gọi là mệ Tuyết, là một trong những người đầu tiên của làng đem nghề hương ra giới thiệu với du khách. Mệ mở quán hương nhỏ bên đường từ năm 1996 và dành tiền lời giúp đỡ bệnh nhân ung thư.', en: 'In the craft since the age of nine, artisan Ton Nu Anh Tuyet, fondly known as Me Tuyet, was among the first in the village to share incense making with visitors. She opened her small roadside shop in 1996 and gives its profits to help cancer patients.' } },
    process: { title: { vi: 'Quy trình làm hương Thủy Xuân', en: 'Thuy Xuan Incense Making Process' }, steps: { vi: ['Thu thập và phơi khô các loại thảo mộc: trầm, quế, hồi, xạ hương và thảo dược địa phương', 'Nghiền mịn từng loại thảo mộc riêng lẻ bằng cối đá truyền thống', 'Pha trộn bột thảo mộc theo tỉ lệ bí truyền, tạo hỗn hợp thơm đặc trưng', 'Trộn bột hỗn hợp với bột keo cây bời lời, nhào kỹ đến khi dẻo đều', 'Cán bột thành tấm mỏng đều, cắt và cuộn quanh que tre hoặc tăm hương', 'Phơi hương dưới ánh nắng tự nhiên 2–3 ngày cho đến khi khô hoàn toàn'], en: ['Collect and sun-dry herbs: agarwood, cinnamon, star anise, musk, and local medicinal plants', 'Grind each herb into fine powder using traditional stone mortars', 'Blend the herbal powders in secret proportions creating the characteristic fragrant mixture', 'Mix the blended powder with boi loi tree glue, kneading until uniformly pliable', 'Roll into thin sheets, cut and wrap around bamboo sticks or incense cores', 'Dry under natural sunlight for 2–3 days until completely dry'] } },
    activity: { type: 'incense', title: { vi: 'Trải nghiệm làm hương', en: 'Incense Making Experience' }, description: { vi: 'Trộn đúng các nguyên liệu thảo mộc để tạo ra cây hương thơm đặc trưng của Thủy Xuân!', en: 'Mix the right herbal ingredients to create the characteristic Thuy Xuan incense stick!' } },
    image: 'thuy-xuan-incense',
    mapImage: '/maps/map-googlemap/huongthuyxuan-mapgg.png',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=L%C3%A0ng%20H%C6%B0%C6%A1ng%20Hu%E1%BA%BF%20-%20Qu%C3%A1n%20M%E1%BB%87%20Tuy%E1%BA%BFt%2C%2069%20Huy%E1%BB%81n%20Tr%C3%A2n%20C%C3%B4ng%20Ch%C3%BAa%2C%20Hu%E1%BA%BF',
    address: 'Quán Mệ Tuyết, 69 Huyền Trân Công Chúa, phường Thủy Xuân, TP. Huế',
    mapQuery: 'Làng Hương Huế - Quán Mệ Tuyết, 69 Huyền Trân Công Chúa, Thủy Xuân, Huế',
    visitInfo: [
      { icon: 'people', label: { vi: 'Chủ quán', en: 'Your host' }, value: { vi: 'Nghệ nhân Tôn Nữ Ánh Tuyết (mệ Tuyết)', en: 'Artisan Ton Nu Anh Tuyet (Me Tuyet)' } },
      { icon: 'distance', label: { vi: 'Khoảng cách', en: 'Distance' }, value: { vi: 'Khoảng 7 km từ trung tâm Huế, gần lăng Tự Đức', en: 'About 7 km from central Hue, near Tu Duc’s tomb' } },
      { icon: 'activity', label: { vi: 'Trải nghiệm', en: 'What to do' }, value: { vi: 'Tham quan miễn phí, xem và thử se hương, chụp ảnh', en: 'Free entry; watch and try incense rolling, take photos' } },
      { icon: 'season', label: { vi: 'Thời điểm đẹp', en: 'Best time' }, value: { vi: 'Ngày nắng ráo; nhộn nhịp nhất dịp cuối năm, trước Tết', en: 'Dry, sunny days; busiest at year-end, before Tet' } },
    ],
  },
  {
    id: 'non-la-conical-hat',
    name: { vi: 'Làng Nón Lá Huế', en: 'Hue Conical Hat Village' },
    description: { vi: 'Làng nón lá Vân Thê làng nghề truyền thống bên cánh đồng Thanh Thủy, nổi tiếng nón bài thơ Huế — biểu tượng duyên dáng gắn với tà áo dài.', en: 'Hue conical hat village is celebrated for poem hats — a unique and romantic cultural symbol of the ancient capital.' },
    history: { vi: 'Làng nón Vân Thê nằm cách trung tâm Huế khoảng 6 km về phía đông, thuộc thôn Vân Thê, phường Thanh Thủy. Nghề nón lá ở đây được UBND tỉnh Thừa Thiên Huế công nhận là nghề truyền thống theo Quyết định 1915/QĐ-UBND ngày 10/8/2022. Vân Thê là một trong những sản phẩm du lịch cộng đồng của Thủy Thanh.', en: 'Hue conical hats, especially poem hats, originated during King Tu Duc\'s reign in the 19th century. Artisans place papers with poems between two leaf layers; when held against sunlight the verses appear magically.' },
    historyHtml: {
      vi: `
        <article class="prose prose-stone max-w-none">
          <h3 class="text-2xl font-bold mb-4">1. Tổng quan về nón lá Huế</h3>
          <p>Nón lá là biểu tượng của Huế. Chiếc nón bài thơ gắn với tà áo dài đã trở thành biểu tượng của con người và du lịch Huế.</p>
          <p>Huế có nhiều làng nón nổi danh như Kim Long, Tây Hồ, Mỹ Lam, Phú Cam, Đốc Sơ. Nón không chỉ che nắng che mưa mà còn là nét duyên của người phụ nữ xứ Huế, xuất hiện trong thơ ca, nhạc họa và trang phục lễ hội.</p>

          <h3 class="text-2xl font-bold mb-4">2. Ý nghĩa văn hóa</h3>
          <p>Nón lá Huế nổi tiếng nhờ cấu trúc mỏng, nhẹ, thanh thoát. Chiếc nón là món quà quen thuộc khi du khách rời cố đô và được xem là đặc sản văn hóa của Huế.</p>
          <p>Mỗi chiếc nón là kết quả của nhiều công đoạn thủ công. Người làng thường coi nón như “đứa con tinh thần” của người chằm.</p>

          <h3 class="text-2xl font-bold mb-4">3. Làng nón tiêu biểu: Vân Thê</h3>
          <p>Vân Thê cách trung tâm Huế khoảng 6 km về phía đông, nằm tại thôn Vân Thê, phường Thanh Thủy, giữa một cánh đồng rộng.</p>
          <p>Nghề nón lá Vân Thê được UBND tỉnh Thừa Thiên Huế công nhận là nghề truyền thống theo Quyết định 1915/QĐ-UBND ngày 10/8/2022.</p>
          <p>Nghề nón ở Vân Thê là một trong những sản phẩm du lịch cộng đồng của Thủy Thanh, nơi vẫn còn những nhóm thợ cùng nhau giữ nghề và truyền lại cho con cháu.</p>

          <h3 class="text-2xl font-bold mb-4">4. Nghệ nhân Trần Thị Mai</h3>
          <p>Mệ Trần Thị Mai, 62 tuổi, sống ở làng nón ven sông Hương và gắn bó với nghề chằm nón từ năm 12 tuổi. Mệ học nghề từ mẹ, buổi chiều ngồi bên hiên nhà khâu từng vành lá, buổi sáng ra chợ làng bán nón.</p>
          <p>Mệ nổi tiếng với những chiếc nón bài thơ mỏng nhẹ, khi soi lên nắng có thể thấy hình ảnh và câu thơ giữa hai lớp lá. Mỗi chiếc nón mất vài ngày để hoàn thành, từ chọn lá đến nức vành, kết quai.</p>
          <p>Mệ mở một góc nhỏ trước nhà để khách xem chằm nón và tự tay thử khâu vài mũi. Mệ thường dạy trẻ trong xóm cách chọn lá, ủi lá, mong nghề không bị mai một.</p>
          <p>Câu mệ hay nói với khách: “Nón mỏng hay dày là ở cái tay và cái tâm của người chằm.”</p>

          <h3 class="text-2xl font-bold mb-4">5. Quy trình làm nón</h3>
          <p>Chọn và xử lý lá: lá được hái, phơi sương hoặc phơi nắng nhẹ cho khô đều, rồi ủi cho phẳng và có màu trắng ngà.</p>
          <p>Làm khung: tre được chuốt thành các vòng tròn có kích thước nhỏ dần, xếp chồng thành hình chóp.</p>
          <p>Xếp lá lên khung: trải từng lớp lá mỏng đều tay; với nón bài thơ, kẹp hình hoặc chữ giữa hai lớp lá.</p>
          <p>Chằm nón: dùng kim và chỉ khâu lá vào từng vành khung theo đường đều đặn, từ đỉnh xuống vành.</p>
          <p>Nức vành: viền chặt mép nón bằng tre hoặc nan để nón giữ dáng.</p>
          <p>Hoàn thiện: kết quai bằng vải mềm, quét lớp phủ bảo vệ để nón bền và bóng.</p>

          <h3 class="text-2xl font-bold mb-4">6. Các loại nón nổi bật</h3>
          <p>Nón bài thơ là biểu tượng của Huế, gắn với hình ảnh thiếu nữ trong tà áo dài.</p>
          <p>Nón lá sen gắn với nghệ nhân từng gắn bó nghề gần nửa thế kỷ, được giới thiệu tại không gian trưng bày nghề truyền thống Huế.</p>
          <p>Nón xương lá bàng gắn với nghệ nhân Võ Ngọc Hùng ở phường Kim Long, người đã xử lý lá bàng rừng thành nón tinh xảo và có thể vẽ hình đặc trưng của Huế lên nón.</p>
          <p>Nón lưu niệm thu nhỏ được làm làm quà tặng hoặc đồ trang trí.</p>

          <h3 class="text-2xl font-bold mb-4">7. Du lịch và trải nghiệm</h3>
          <p>Du khách có thể tham quan làng nghề, xem người thợ chằm nón, nghe câu chuyện nghề, thử khâu vài mũi dưới sự hướng dẫn của nghệ nhân và mua nón làm quà ngay tại nhà người làm.</p>
          <p>Một số đơn vị lữ hành mở workshop làng nghề truyền thống để du khách tự tay làm nghề, nghe nghệ nhân kể chuyện và cảm nhận văn hóa Huế qua trải nghiệm.</p>

          <h3 class="text-2xl font-bold mb-4">8. Thách thức và hướng đi</h3>
          <p>Thu nhập thấp và ngày công chỉ khoảng 30.000 đến 50.000 đồng khiến nhiều người không muốn giữ nghề, tạo nguy cơ mai một.</p>
          <p>Hướng đi là gắn nghề với du lịch cộng đồng để tăng đầu ra và giá trị sản phẩm. Việc đưa trải nghiệm làng nón truyền thống vào chương trình lữ hành còn rất hạn chế.</p>
          <p>Đổi mới sản phẩm bằng cách vẽ hình đặc trưng của Huế lên nón, dùng lá bàng hoặc lá sen để tạo nét riêng và giá trị cao hơn.</p>
        </article>
      `,
    },
    artisan: { name: 'Mệ Trần Thị Mai', age: 62, experience: 'Từ năm 12 tuổi', story: { vi: 'Mệ Trần Thị Mai sống ở làng nón ven sông Hương, gắn bó với nghề chằm nón từ năm 12 tuổi. Mệ học nghề từ mẹ, buổi chiều ngồi bên hiên nhà khâu từng vành lá, buổi sáng ra chợ làng bán nón. Mệ nổi tiếng với những chiếc nón bài thơ mỏng nhẹ và thường dạy trẻ trong xóm cách chọn lá, ủi lá. Câu mệ hay nói: “Nón mỏng hay dày là ở cái tay và cái tâm của người chằm.”', en: '' } },
    process: { title: { vi: 'Quy trình làm nón', en: 'Conical Hat Making Process' }, steps: { vi: ['Chọn lá: chọn lá cọ non, lá chuối hoặc lá sen tươi, không rách nát', 'Xử lý lá: phơi sương hoặc phơi nắng nhẹ cho lá mềm và dẻo', 'Gấp lá: gấp đôi lá theo chiều dài, dùng chỉ buộc chặt lại', 'Làm khung nón: dùng tre hoặc dây nhựa dẻo để tạo khung, kích thước tùy ý', 'Đính lá vào khung: xếp lớp lá đã gấp lên khung, đính bằng chỉ hoặc keo', 'Hoàn thiện: cắt tỉa lá thừa, trang trí thêm nếu muốn'], en: ['Select leaves: choose young nipa palm leaves, banana leaves, or fresh lotus leaves, intact'] } },
    activity: { type: 'crafting', title: { vi: 'Làm nón lá Huế', en: 'Make Hue Conical Hat' }, description: { vi: 'Trải nghiệm làm nón lá truyền thống của Huế, từ khâu chọn lá đến hoàn thiện sản phẩm!', en: 'Experience making the traditional Hue conical hat, from selecting leaves to completing the product!' } },
    image: 'non-la-conical-hat',
    mapImage: '/maps/map-googlemap/nonlahue-mapgg.png',
    mapUrl: 'https://www.google.com/maps/place/L%C3%A0ng+N%C3%B3n+L%C3%A1+Hu%E1%BA%BF',
    address: 'Thôn Vân Thê, phường Thanh Thủy, TP. Huế',
  },
  {
    id: 'phuoc-tich-pottery',
    name: { vi: 'Làng Gốm Phước Tích', en: 'Phuoc Tich Pottery Village' },
    description: { vi: 'Làng gốm cổ ven sông Ô Lâu, nổi tiếng om đất tiến vua, gốm thủ công và nhà vườn Huế hơn 500 năm tuổi.', en: 'Phuoc Tich pottery village — over 500 years old — is one of the oldest pottery villages in Vietnam, famous for its clay jars once used in the royal court.' },
    history: { vi: 'Làng Phước Tích thuộc huyện Phong Điền, tỉnh Thừa Thiên Huế, ra đời vào cuối thế kỷ 15. Gốm Phước Tích đặc biệt nổi tiếng với lu gốm — loại chum đựng nước mà các vua triều Nguyễn đặt hàng dùng trong bếp hoàng cung, bởi lu gốm Phước Tích có khả năng giữ nước mát tự nhiên lâu hơn bất kỳ loại gốm nào khác. Làng Phước Tích hiện được công nhận là Làng cổ quốc gia và Di tích lịch sử văn hóa cấp quốc gia.', en: 'Phuoc Tich village in Phong Dien district was established in the late 15th century. Phuoc Tich pottery is famous for its clay water jars — which the Nguyen Dynasty kings specifically ordered for the royal court kitchen, as they keep water naturally cool longer than any other pottery. The village is now recognized as a National Ancient Village and National Historical and Cultural Site.' },
    historyHtml: {
      vi: `
        <article class="prose prose-stone max-w-none">
          <h3 class="text-2xl font-bold mb-4">1. Tổng quan</h3>
          <p>Phước Tích là ngôi làng cổ thuộc khu vực Phong Điền, thành phố Huế, nổi tiếng với nghề gốm truyền thống và những giá trị văn hóa lưu giữ qua nhiều thế hệ. Làng nằm ven sông Ô Lâu và nghề gốm có lịch sử hơn 500 năm.</p>

          <figure class="my-6">
            <img src="/gomphuoctich-img/bao-gpt2.png" alt="Không gian làng gốm Phước Tích và sản phẩm gốm truyền thống" class="w-full h-auto rounded-xl shadow-md" />
          </figure>

          <figure class="my-6">
            <img src="/gomphuoctich-img/bao-gpt1.png" alt="Nghệ nhân Phước Tích tạo hình sản phẩm trên bàn xoay" class="w-full h-auto rounded-xl shadow-md" />
          </figure>

          <h3 class="text-2xl font-bold mb-4">2. Vị trí</h3>
          <p>Làng nằm ven sông Ô Lâu, thuộc thôn Phước Phú, xã Phong Hòa, huyện Phong Điền trước đây. Hiện nay có nguồn ghi làng thuộc phường Phong Dinh, TP. Huế.</p>
          <p>Làng cách trung tâm Huế khoảng 40 km về phía Bắc.</p>

          <h3 class="text-2xl font-bold mb-4">3. Lịch sử</h3>
          <p>Phước Tích là ngôi làng lâu đời bậc nhất miền Trung, tuổi đời trên 550 năm. Sau Đường Lâm, đây là ngôi làng thứ hai cả nước được công nhận di tích kiến trúc nghệ thuật cấp quốc gia.</p>
          <p>Sau khi vua Gia Long lên ngôi năm 1802, làng được gọi là Phước Tích và nổi tiếng với nghề làm gốm. Hằng năm, làng đem sản phẩm gốm tiến cung.</p>
          <p>Om đất tiến vua góp phần hình thành thói quen ăn cơm om niêu của người Huế. Nghề gốm từng thịnh suy và có lúc trầm lắng.</p>

          <figure class="my-6">
            <img src="/gomphuoctich-img/bao-gpx3.png" alt="Lò nung gốm củi truyền thống tại Phước Tích" class="w-full h-auto rounded-xl shadow-md" />
          </figure>

          <h3 class="text-2xl font-bold mb-4">4. Kiến trúc nhà vườn</h3>
          <p>Làng nổi tiếng với nhà vườn Huế mái ngói, cổng ngõ, bình phong, vườn cây xanh bao quanh. Không gian nhà vườn gắn nhà với vườn, nơi trồng cây cảnh, cây hoa, cây ăn trái cùng công trình phụ.</p>

          <h3 class="text-2xl font-bold mb-4">5. Quy trình làm gốm</h3>
          <p>Chuẩn bị đất sét: lọc, ủ và nhào đất cho dẻo, mịn.</p>
          <p>Tạo hình: nặn tay hoặc dùng bàn xoay để tạo om, nồi, bình, chậu.</p>
          <p>Phơi mộc: để sản phẩm khô tự nhiên, tránh nứt khi nung.</p>
          <p>Nung trong lò: nung ở nhiệt độ cao cho sản phẩm cứng và bền.</p>
          <p>Hoàn thiện: kiểm tra, chọn lọc và bày bán.</p>

          <h3 class="text-2xl font-bold mb-4">6. Người giữ nghề</h3>
          <p>Cụ Diễn được giới thiệu là nghệ nhân gốm lớn tuổi nhất làng, người kể lại lịch sử nghề gốm Phước Tích. Nhà ông lưu giữ khá đầy đủ các sản phẩm gốm của làng.</p>
          <p>Một số lò gốm đã hoạt động trở lại phục vụ du khách. Có nghệ nhân và người trẻ mong muốn làm sống lại nghề gốm nổi tiếng của làng.</p>

          <h3 class="text-2xl font-bold mb-4">7. Du lịch và trải nghiệm</h3>
          <p>Du khách có thể trải nghiệm làm gốm, nghe người trong làng chia sẻ lịch sử làng và phẩm chất của một người nghệ nhân.</p>
          <p>Có thể tham quan nhà vườn cổ, khu trưng bày gốm, thưởng thức bánh Huế dân dã, cơm om niêu và dạo quanh làng ven sông Ô Lâu.</p>

          <h3 class="text-2xl font-bold mb-4">8. Thách thức và hướng đi</h3>
          <p>Nghề làm gốm đang mai một do thiếu nhân lực. Sản phẩm chủ yếu dừng ở lưu niệm, trang trí, chưa vươn ra thị trường đồ gia dụng như một số làng gốm khác.</p>
          <p>Từ năm 2015, chính quyền địa phương đã mở lớp đào tạo nghề và cho vay vốn để người dân phát triển nghề gốm. Hướng đi là gắn bảo tồn gốm với du lịch để người dân sống được với nghề.</p>
        </article>
      `,
    },
    artisan: { name: 'Nghệ nhân Lương Thanh Hiền - Gốm Phước Tích', age: 65, experience: '45 năm', isFemale: false, story: { vi: 'Nghệ nhân Lương Thanh Hiền — gắn bó với nghề gốm Phước Tích hàng chục năm — nổi tiếng với kỹ thuật nung lò củi và tạo hình om niêu truyền thống.', en: 'Artisan Luong Thanh Hien — a veteran potter of Phuoc Tich — is known for wood-fired kilns and traditional jar making.' } },
    process: { title: { vi: 'Quy trình làm gốm Phước Tích', en: 'Phuoc Tich Pottery Making Process' }, steps: { vi: ['Khai thác và lọc đất sét: đất được đào từ ruộng, lọc sạch tạp chất, ủ cho mềm dẻo', 'Nhào đất kỹ bằng tay và chân để đất đồng đều, không còn bọt khí', 'Đặt đất lên bàn xoay, dùng tay định hình: bát, bình, lu hoặc chum theo mẫu', 'Tạo chi tiết trang trí bằng dụng cụ tre và gỗ; để khô tự nhiên trong bóng râm', 'Tráng lớp men đất hoặc men lá thực vật lên sản phẩm đã khô sơ bộ', 'Nung trong lò củi truyền thống ở nhiệt độ 900–1100°C trong 8–12 giờ'], en: ['Excavate and filter clay: dig from the fields, clean impurities, soak until pliable', 'Knead the clay thoroughly by hand and foot until uniform with no air bubbles', 'Place clay on a spinning wheel and shape with hands: bowls, vases, water jars per design', 'Add decorative details with bamboo and wood tools; air-dry naturally in the shade', 'Apply a coat of clay glaze or plant-leaf glaze to the partially dried piece', 'Fire in a traditional wood-burning kiln at 900–1100°C for 8–12 hours'] } },
    activity: { type: 'pottery', title: { vi: 'Nặn gốm trên bàn xoay', en: 'Shape Clay on the Wheel' }, description: { vi: 'Trải nghiệm nặn gốm trên bàn xoay truyền thống — từ khối đất sét đến chiếc bình hoàn chỉnh!', en: 'Experience shaping clay on a traditional potter\'s wheel — from a lump of clay to a finished vessel!' } },
    image: 'phuoc-tich-pottery',
    mapImage: '/maps/map-googlemap/gomphuoctich-mapgg.png',
    mapUrl: 'https://www.google.com/maps/place/L%C3%A0ng+G%E1%BB%9Fm+Ph%C6%B0%E1%BB%9Bc+T%C3%ADch',
    address: 'Thôn Phước Phú, phường Phong Dinh, TP. Huế',
  },
  {
    id: 'a-luoi-weaving',
    name: { vi: 'Làng Dệt Zèng A Lưới', en: 'A Luoi Zeng Weaving Village' },
    description: { vi: 'Nghề dệt Zèng của đồng bào Tà Ôi, Pa Kô tại A Lưới, nổi bật với hoa văn riêng, hạt cườm và kỹ thuật nhuộm, đã được công nhận di sản quốc gia.', en: 'The Zeng weaving craft of the Pa Ko and Ta Oi ethnic peoples in A Luoi — recognized by UNESCO — is a cultural treasure with multicolored geometric patterns and dyeing techniques from forest plants.' },
    history: { vi: 'Dệt Zèng là nghề truyền thống lâu đời của người Pa Kô và Tà Ôi tại huyện A Lưới. Theo tiếng Pa Kô, "Zèng" nghĩa là vải dệt có hạt cườm đính. Vải Zèng được dệt bằng sợi bông tự trồng và nhuộm bằng cây chàm, cây reng và củ nghệ. Hoa văn Zèng mang ý nghĩa tâm linh sâu sắc — mỗi hoa văn là câu chuyện về thiên nhiên, thần linh và cuộc sống cộng đồng. Năm 2016, nghề dệt Zèng được UNESCO ghi danh vào Danh sách Di sản văn hóa phi vật thể cần bảo vệ khẩn cấp.', en: 'Zeng weaving is the centuries-old craft of the Pa Ko and Ta Oi peoples in A Luoi district. In Pa Ko language, "Zeng" means woven fabric with attached beads. Zeng cloth is woven using homegrown cotton dyed with indigo, reng trees, and turmeric roots. Zeng patterns carry deep spiritual meaning — each design tells stories of nature, deities, and community life. In 2016, Zeng weaving was inscribed by UNESCO on the List of Intangible Cultural Heritage in Need of Urgent Safeguarding.' },
    historyHtml: {
      vi: `
        <article class="prose prose-stone max-w-none">
          <h3 class="text-2xl font-bold mb-4">1. Tổng quan</h3>
          <p>Dệt Zèng là loại hình thủ công độc đáo của đồng bào Tà Ôi, Pa Kô, Vân Kiều tại huyện miền núi A Lưới, có từ xa xưa và truyền từ đời này sang đời khác.</p>
          <p>Zèng là loại thổ cẩm nhiều màu, nổi bật với họa tiết hoa văn riêng và kỹ thuật gắn hạt cườm.</p>

          <figure class="my-6">
            <img src="/detaluoi-img/bao-aluoi1.png" alt="Nghệ nhân A Lưới dệt Zèng trên khung cửi truyền thống" class="w-full h-auto rounded-xl shadow-md" />
          </figure>

          <h3 class="text-2xl font-bold mb-4">2. Di sản được công nhận</h3>
          <p>Nghề dệt Zèng của đồng bào Tà Ôi được công nhận là Di sản văn hóa phi vật thể quốc gia theo Quyết định số 4036/QĐ-BVHTTDL.</p>
          <p>Sau Ca Huế, đây là Di sản văn hóa phi vật thể quốc gia thứ hai của Thừa Thiên Huế. Làng nghề dệt dzèng A Hưa và làng nghề dệt dzèng A Đớt được công nhận là làng nghề truyền thống.</p>

          <h3 class="text-2xl font-bold mb-4">3. Zèng trong đời sống người Tà Ôi</h3>
          <p>Zèng được xem là “báu vật” của người Tà Ôi, gắn với trang phục, lễ hội và nghi lễ của bản làng.</p>
          <p>Họa tiết hoa văn lấy cảm hứng từ thiên nhiên, núi rừng và cuộc sống thường ngày. Giữ gìn nghề dệt Zèng là lưu giữ truyền thống văn hóa dân tộc Tà Ôi.</p>

          <h3 class="text-2xl font-bold mb-4">4. Quy trình dệt Zèng</h3>
          <p>Chuẩn bị nguyên liệu: se sợi, nhuộm màu bằng nguyên liệu tự nhiên hoặc sợi công nghiệp.</p>
          <p>Lên khung dệt: căng sợi dọc trên khung dệt thủ công.</p>
          <p>Dệt: luồn sợi ngang, tạo họa tiết bằng cách thay đổi màu và kiểu đan.</p>
          <p>Gắn hạt cườm: chế tác công phu để tạo vẻ đẹp riêng của từng tấm vải.</p>
          <p>Hoàn thiện: cắt may thành váy, áo, khăn, túi, ví hoặc để nguyên tấm vải.</p>

          <figure class="my-6">
            <img src="/detaluoi-img/bao-aluoi2.png" alt="Sản phẩm vải Zèng A Lưới với hoa văn và hạt cườm đặc trưng" class="w-full h-auto rounded-xl shadow-md" />
          </figure>

          <figure class="my-6">
            <img src="/detaluoi-img/bao-aluoi3.png" alt="Trưng bày trang phục Zèng A Lưới trong đời sống và lễ hội" class="w-full h-auto rounded-xl shadow-md" />
          </figure>

          <h3 class="text-2xl font-bold mb-4">5. Sản phẩm</h3>
          <p>Sản phẩm chủ yếu gồm vải Zèng và váy, thắt lưng, áo, quần, ví, túi, khăn, khố. Zèng cũng được dùng làm quà lưu niệm và trang trí.</p>

          <h3 class="text-2xl font-bold mb-4">6. Người giữ nghề</h3>
          <p>Nghệ nhân Mai Thị Hợp dẫn dắt HTX dệt Zèng ở thị trấn A Lưới, tham gia hội chợ, triển lãm và Festival Huế để giới thiệu sản phẩm.</p>
          <p>Câu lạc bộ dệt dèng ở xã Đông Sơn có thợ lành nghề truyền dạy nghề cho học sinh. Việc truyền nghề còn được thực hiện qua trường học và câu lạc bộ.</p>

          <h3 class="text-2xl font-bold mb-4">7. Zèng trong thời trang hiện đại</h3>
          <p>Tại Festival Huế, Dèng A Lưới được trình diễn qua bộ sưu tập của các nhà thiết kế.</p>
          <p>NTK Viết Bảo sử dụng họa tiết Zèng A Lưới trong áo Nhật bình, áo dài ngũ thân và áo dài ứng dụng. Huyện vận động cán bộ, công chức, học sinh mặc trang phục Zèng vào thứ 2 và thứ 6 hàng tuần.</p>

          <h3 class="text-2xl font-bold mb-4">8. Du lịch và trải nghiệm</h3>
          <p>Du khách có thể ở nhà sàn truyền thống, làm nông, bắt cá suối, khám phá rừng, dệt Zèng và giao lưu văn nghệ.</p>
          <p>Có thể xem nghệ nhân dệt, tự tay thử dệt vài đường và mua sản phẩm làm quà. Du khách cũng tìm hiểu văn hóa Tà Ôi qua trang phục, nhà sàn và nếp sống bản làng.</p>

          <h3 class="text-2xl font-bold mb-4">9. Sinh kế và hướng đi</h3>
          <p>Nghề dệt dzèng góp phần nâng cao đời sống kinh tế của đồng bào thiểu số và xóa đói giảm nghèo. HTX kết nối cửa hàng ở Huế, Hà Nội và TP. Hồ Chí Minh để đưa sản phẩm đi xa.</p>
          <p>Sản phẩm Zèng A Lưới còn bán cho các địa phương lân cận và được xuất khẩu ra nước ngoài. Hướng đi là truyền nghề cho thế hệ trẻ, đổi mới mẫu mã và kết hợp du lịch cộng đồng.</p>
        </article>
      `,
    },
    artisan: { name: 'Mai Thị Hợp', age: 55, experience: '40 năm', isFemale: true, story: { vi: 'Nghệ nhân Mai Thị Hợp — A Lưới — dẫn dắt nhóm dệt Zèng địa phương, tham gia nhiều hội chợ và Festival Huế để quảng bá sản phẩm thổ cẩm truyền thống.', en: 'Artisan Mai Thi Hop — from A Luoi — leads a local Zeng weaving group and promotes traditional textiles at fairs and Hue Festival.' } },
    process: { title: { vi: 'Quy trình dệt Zèng', en: 'Zeng Weaving Process' }, steps: { vi: ['Trồng và thu hái bông, kéo sợi thủ công bằng con quay bông truyền thống', 'Nhuộm sợi bằng nguyên liệu tự nhiên: chàm cho màu xanh, nghệ cho vàng, cây reng cho đỏ', 'Phơi và định màu sợi dưới nắng, quấn sợi thành con thoi theo màu thiết kế', 'Căng khung cửi và mắc sợi dọc theo đúng thứ tự màu sắc của hoa văn', 'Dệt thủ công: đưa thoi qua các sợi dọc, dập chắc từng hàng để vải chắc và đều', 'Đính hạt cườm và đính tua theo từng hoa văn đặc trưng, hoàn thiện tấm Zèng'], en: ['Grow and harvest cotton, spin thread by hand using traditional cotton spindles', 'Dye thread using natural materials: indigo for blue, turmeric for yellow, reng tree for red', 'Sun-dry and set the color, wind onto shuttles per the design color plan', 'Set up the loom and mount warp threads in the correct order according to the pattern', 'Hand-weave: pass the shuttle through the warp threads, beat each row firmly for tight cloth', 'Attach beads and tassels according to the characteristic patterns, completing the Zeng cloth'] } },
    activity: { type: 'weaving', title: { vi: 'Dệt hoa văn Zèng', en: 'Weave a Zeng Pattern' }, description: { vi: 'Hoàn thành hoa văn dệt Zèng Pa Kô bằng cách điền đúng màu sợi vào ô lưới!', en: 'Complete a Pa Ko Zeng weaving pattern by filling the correct thread colors into each grid cell!' } },
    image: 'a-luoi-weaving',
    mapImage: '/maps/map-googlemap/detzengaluoi-mapgg.png',
    mapUrl: 'https://www.google.com/maps/place/L%C3%A0ng+D%E1%BB%87t+Z%C3%A8ng+A+L%C6%B0%E1%BB%9Bi',
    address: 'Huyện A Lưới, TP. Huế',
  },
];

export const quizzes: Quiz[] = [
  { villageId: 'sinh-painting', questions: [{ question: { vi: 'Làng tranh Sình có lịch sử bao nhiêu năm?', en: 'How many years of history does Sinh painting village have?' }, options: { vi: ['Hơn 200 năm', 'Hơn 300 năm', 'Hơn 400 năm', 'Hơn 500 năm'], en: ['Over 200 years', 'Over 300 years', 'Over 400 years', 'Over 500 years'] }, correctAnswer: 2 }, { question: { vi: 'Tranh Sình được UNESCO ghi nhận là di sản gì?', en: 'What heritage has UNESCO recognized Sinh paintings as?' }, options: { vi: ['Di sản thiên nhiên', 'Di sản văn hóa phi vật thể', 'Di sản kiến trúc', 'Di sản tài liệu'], en: ['Natural heritage', 'Intangible cultural heritage', 'Architectural heritage', 'Documentary heritage'] }, correctAnswer: 1 }, { question: { vi: 'Tranh Sình được in bằng gì trước khi tô màu?', en: 'What is Sinh painting printed with before coloring?' }, options: { vi: ['Máy in kỹ thuật số', 'Bản khắc gỗ', 'Khuôn cao su', 'Lưới lụa'], en: ['Digital printer', 'Wooden carved block', 'Rubber mold', 'Silk screen'] }, correctAnswer: 1 }, { question: { vi: 'Nghệ nhân Lê Văn Sửu đã gắn bó với nghề bao nhiêu năm?', en: 'How many years has artisan Ky Huu Phuoc been devoted to the craft?' }, options: { vi: ['Hơn 30 năm', 'Hơn 40 năm', 'Hơn 50 năm', 'Hơn 60 năm'], en: ['Over 30 years', 'Over 40 years', 'Over 50 years', 'Over 60 years'] }, correctAnswer: 2 }, { question: { vi: 'Màu đỏ trong tranh Sình được làm từ gì?', en: 'What is the red pigment in Sinh paintings made from?' }, options: { vi: ['Hóa chất tổng hợp', 'Gạch son', 'Lá cây', 'Vỏ sò'], en: ['Synthetic chemicals', 'Cinnabar clay', 'Plant leaves', 'Shells'] }, correctAnswer: 1 }] },
  { villageId: 'thanh-tien-paper-flower', questions: [{ question: { vi: 'Nghề hoa giấy Thanh Tiên có từ thế kỷ nào?', en: 'Which century did Thanh Tien paper flower craft originate?' }, options: { vi: ['Thế kỷ 15', 'Thế kỷ 16', 'Thế kỷ 17', 'Thế kỷ 18'], en: ['15th century', '16th century', '17th century', '18th century'] }, correctAnswer: 2 }, { question: { vi: 'Nghề hoa giấy khởi nguồn từ gia đình nào?', en: 'Which family did the paper flower craft originate from?' }, options: { vi: ['Họ Nguyễn', 'Họ Lê', 'Họ Lương', 'Họ Trần'], en: ['Nguyen family', 'Le family', 'Luong family', 'Tran family'] }, correctAnswer: 2 }, { question: { vi: 'Nghệ nhân Phan Thị Tuyết là thế hệ thứ mấy?', en: 'What generation is artisan Phan Thi Tuyet?' }, options: { vi: ['Thế hệ thứ 3', 'Thế hệ thứ 4', 'Thế hệ thứ 5', 'Thế hệ thứ 6'], en: ['3rd generation', '4th generation', '5th generation', '6th generation'] }, correctAnswer: 2 }, { question: { vi: 'Cành nào được dùng để lắp ráp hoa giấy?', en: 'What branches are used to assemble paper flowers?' }, options: { vi: ['Cành đào', 'Cành mai', 'Cành tre', 'Cành liễu'], en: ['Peach branches', 'Apricot branches', 'Bamboo branches', 'Willow branches'] }, correctAnswer: 2 }, { question: { vi: 'Màu nhuộm cho giấy hoa được làm từ gì?', en: 'What are the dyes for paper flowers made from?' }, options: { vi: ['Hóa chất công nghiệp', 'Màu thực vật tự nhiên', 'Sơn nhựa', 'Mực in'], en: ['Industrial chemicals', 'Natural plant pigments', 'Resin paint', 'Printing ink'] }, correctAnswer: 1 }] },
  { villageId: 'thuy-xuan-incense', questions: [{ question: { vi: 'Nghề làm hương Thủy Xuân đã có từ bao lâu?', en: 'How long has Thuy Xuan incense making existed?' }, options: { vi: ['Hơn 50 năm', 'Hơn 80 năm', 'Hơn 100 năm', 'Hơn 150 năm'], en: ['Over 50 years', 'Over 80 years', 'Over 100 years', 'Over 150 years'] }, correctAnswer: 2 }, { question: { vi: 'Hương Thủy Xuân được làm từ gì?', en: 'What is Thuy Xuan incense made from?' }, options: { vi: ['Hóa chất tổng hợp', 'Thảo mộc tự nhiên', 'Tinh dầu nhập khẩu', 'Nhựa hóa học'], en: ['Synthetic chemicals', 'Natural herbs', 'Imported essential oils', 'Chemical resin'] }, correctAnswer: 1 }, { question: { vi: 'Nghệ nhân Nguyễn Văn Hải kế thừa nghề từ ai?', en: 'Who did artisan Nguyen Van Hai inherit the craft from?' }, options: { vi: ['Cha', 'Ông nội', 'Thầy dạy', 'Anh trai'], en: ['Father', 'Grandfather', 'Teacher', 'Brother'] }, correctAnswer: 1 }, { question: { vi: 'Bước cuối cùng trong quy trình làm hương là gì?', en: 'What is the final step in the incense making process?' }, options: { vi: ['Trộn bột thảo mộc', 'Cắt que hương', 'Phơi khô dưới nắng', 'Nghiền thảo mộc'], en: ['Mix herbal powder', 'Cut incense sticks', 'Dry under sunlight', 'Grind herbs'] }, correctAnswer: 2 }, { question: { vi: 'Cây bời lời được dùng để làm gì?', en: 'What is the boi loi tree used for?' }, options: { vi: ['Làm que hương', 'Tạo mùi thơm', 'Làm bột keo kết dính', 'Tạo màu sắc'], en: ['Make incense sticks', 'Create fragrance', 'Make binding glue', 'Create color'] }, correctAnswer: 2 }] },
  { villageId: 'non-la-conical-hat', questions: [{ question: { vi: 'Nón bài thơ Huế đã có từ thời vua nào?', en: 'Hue poem hats have existed since which king\'s reign?' }, options: { vi: ['Vua Gia Long', 'Vua Minh Mạng', 'Vua Tự Đức', 'Vua Khải Định'], en: ['King Gia Long', 'King Minh Mang', 'King Tu Duc', 'King Khai Dinh'] }, correctAnswer: 2 }, { question: { vi: 'Những câu thơ trên nón bài thơ được đặt ở đâu?', en: 'Where are the poems on poem hats placed?' }, options: { vi: ['Trên mặt nón', 'Dưới đáy nón', 'Giữa các lớp lá', 'Trên dây rút'], en: ['On the hat surface', 'Under the hat', 'Between leaf layers', 'On the chin strap'] }, correctAnswer: 2 }, { question: { vi: 'Loại lá nào được dùng để làm nón lá Huế?', en: 'What type of leaves are used to make Hue conical hats?' }, options: { vi: ['Lá chuối', 'Lá cọ non', 'Lá tre', 'Lá dừa'], en: ['Banana leaves', 'Young palm leaves', 'Bamboo leaves', 'Coconut leaves'] }, correctAnswer: 1 }, { question: { vi: 'Nghệ nhân Trần Thị Mai dạy nghề vào thời điểm nào?', en: 'When does artisan Tran Thi Mai teach the craft?' }, options: { vi: ['Mỗi buổi sáng', 'Mỗi ngày thường', 'Mỗi cuối tuần', 'Mỗi kỳ Tết'], en: ['Every morning', 'Every weekday', 'Every weekend', 'Every Tet'] }, correctAnswer: 2 }, { question: { vi: 'Thơ trên nón bài thơ hiện ra rõ nhất khi nào?', en: 'When do the poems on poem hats appear most clearly?' }, options: { vi: ['Khi trời mưa', 'Khi soi dưới ánh nắng', 'Khi trời tối', 'Khi đội lên đầu'], en: ['When it rains', 'When held against sunlight', 'When dark', 'When worn'] }, correctAnswer: 1 }] },
  { villageId: 'phuoc-tich-pottery', questions: [{ question: { vi: 'Làng gốm Phước Tích có lịch sử bao nhiêu năm?', en: 'How many years of history does Phuoc Tich pottery village have?' }, options: { vi: ['Hơn 200 năm', 'Hơn 300 năm', 'Hơn 400 năm', 'Hơn 500 năm'], en: ['Over 200 years', 'Over 300 years', 'Over 400 years', 'Over 500 years'] }, correctAnswer: 3 }, { question: { vi: 'Sản phẩm gốm Phước Tích được dùng trong hoàng cung là gì?', en: 'What Phuoc Tich pottery product was used by kings?' }, options: { vi: ['Bình hoa', 'Lu gốm đựng nước', 'Chén trà', 'Đĩa ăn cơm'], en: ['Flower vase', 'Clay water jar', 'Tea cup', 'Rice plate'] }, correctAnswer: 1 }, { question: { vi: 'Nghệ nhân Hoàng Tấn Đức là thế hệ thứ mấy?', en: 'What generation is artisan Hoang Tan Duc?' }, options: { vi: ['Thế hệ thứ 10', 'Thế hệ thứ 12', 'Thế hệ thứ 15', 'Thế hệ thứ 20'], en: ['10th generation', '12th generation', '15th generation', '20th generation'] }, correctAnswer: 2 }, { question: { vi: 'Gốm Phước Tích được nung bằng gì?', en: 'What is Phuoc Tich pottery fired with?' }, options: { vi: ['Lò điện', 'Lò gas', 'Lò củi truyền thống', 'Lò than'], en: ['Electric kiln', 'Gas kiln', 'Traditional wood kiln', 'Coal kiln'] }, correctAnswer: 2 }, { question: { vi: 'Làng Phước Tích được xếp hạng là gì?', en: 'What is Phuoc Tich village recognized as?' }, options: { vi: ['Làng văn hóa', 'Làng cổ quốc gia', 'Làng du lịch', 'Làng nghề tiêu biểu'], en: ['Cultural village', 'National ancient village', 'Tourism village', 'Model craft village'] }, correctAnswer: 1 }] },
  { villageId: 'a-luoi-weaving', questions: [{ question: { vi: 'Dệt Zèng là nghề của dân tộc nào?', en: 'Zeng weaving is the craft of which ethnic groups?' }, options: { vi: ['Kinh và Tày', 'Pa Kô và Tà Ôi', 'Cơ Tu và Bru', 'H\'Mông và Dao'], en: ['Kinh and Tay', 'Pa Ko and Ta Oi', 'Co Tu and Bru', 'H\'Mong and Dao'] }, correctAnswer: 1 }, { question: { vi: 'UNESCO ghi danh dệt Zèng vào năm nào?', en: 'In which year did UNESCO inscribe Zeng weaving?' }, options: { vi: ['2010', '2013', '2016', '2021'], en: ['2010', '2013', '2016', '2021'] }, correctAnswer: 2 }, { question: { vi: 'Màu xanh trong vải Zèng được nhuộm từ gì?', en: 'What is the blue color in Zeng cloth dyed from?' }, options: { vi: ['Mực tàu', 'Cây chàm', 'Hóa chất', 'Củ nghệ'], en: ['Chinese ink', 'Indigo plant', 'Chemicals', 'Turmeric'] }, correctAnswer: 1 }, { question: { vi: '"Zèng" trong tiếng Pa Kô có nghĩa là gì?', en: 'What does "Zeng" mean in the Pa Ko language?' }, options: { vi: ['Núi rừng', 'Vải dệt có hạt cườm', 'Màu sắc thiên nhiên', 'Khung cửi gỗ'], en: ['Mountains and forests', 'Woven fabric with beads', 'Natural colors', 'Wooden loom'] }, correctAnswer: 1 }, { question: { vi: 'Nghệ nhân Kăn Noan đang dạy nghề cho bao nhiêu người?', en: 'How many people is artisan Kan Noan training?' }, options: { vi: ['Hơn 10', 'Hơn 20', 'Hơn 30', 'Hơn 50'], en: ['Over 10', 'Over 20', 'Over 30', 'Over 50'] }, correctAnswer: 2 }] },
];

export const rewards: Reward[] = [
  { id: 'reward-1', type: 'homestay', partner: 'Phú Mộng Homestay', title: { vi: 'Giảm 20% phòng nghỉ', en: '20% Off Room Booking' }, description: { vi: 'Trải nghiệm không gian yên tĩnh giữa lòng phố cổ Huế với kiến trúc nhà rường truyền thống.', en: 'Experience peaceful space in the heart of Hue with traditional wooden house architecture.' }, discount: '20%', code: 'HUEVR20' },
  { id: 'reward-2', type: 'souvenir', partner: 'Cửa Hàng Đông Ba', title: { vi: 'Giảm 15% sản phẩm thủ công', en: '15% Off Handicraft Products' }, description: { vi: 'Áp dụng cho tranh Sình, hoa giấy, nón lá và đặc sản Huế tại chợ Đông Ba.', en: 'Valid for Sinh paintings, paper flowers, conical hats, and Hue specialties.' }, discount: '15%', code: 'DONGBA15' },
  { id: 'reward-3', type: 'cafe', partner: 'Cafe Cổ Đô', title: { vi: 'Tặng 1 đồ uống khi order từ 2 món', en: 'Free 1 Drink When Ordering 2+ Items' }, description: { vi: 'Thưởng thức cà phê đặc sản và trà sen Huế bên dòng sông Hương.', en: 'Enjoy specialty coffee and Hue lotus tea by the Perfume River.' }, discount: 'Tặng 1 món', code: 'CODO01' },
  { id: 'reward-4', type: 'tour', partner: 'Huế Heritage Tours', title: { vi: 'Giảm 25% tour làng nghề', en: '25% Off Craft Village Tour' }, description: { vi: 'Tour tham quan thực tế 6 làng nghề với hướng dẫn viên chuyên nghiệp.', en: 'Real tour of all 6 craft villages with professional guides on electric bicycles.' }, discount: '25%', code: 'HERITAGE25' },
  { id: 'reward-5', type: 'homestay', partner: 'Nhà Cổ Huế', title: { vi: 'Miễn phí bữa sáng', en: 'Free Breakfast Included' }, description: { vi: 'Bữa sáng đặc sản Huế với cơm hến, bún bò và bánh khoái khi đặt phòng từ 2 đêm.', en: 'Hue specialty breakfast with clam rice, beef noodles, and crispy pancakes when booking 2+ nights.' }, discount: 'Free', code: 'NHACO01' },
  { id: 'reward-6', type: 'souvenir', partner: 'Làng Nghề Việt', title: { vi: 'Mua 2 tặng 1', en: 'Buy 2 Get 1 Free' }, description: { vi: 'Áp dụng cho hương Thủy Xuân, gốm Phước Tích và vải Zèng.', en: 'Valid for Thuy Xuan incense, Phuoc Tich pottery, and Zeng cloth.' }, discount: 'Buy 2 Get 1', code: 'LANGNGHE21' },
  { id: 'reward-7', type: 'restaurant', partner: 'Nhà Hàng Huế Xưa', title: { vi: 'Giảm 30% bữa ăn cung đình', en: '30% Off Royal Court Cuisine' }, description: { vi: 'Thưởng thức ẩm thực cung đình triều Nguyễn với hơn 12 món truyền thống trong không gian hoàng gia.', en: 'Enjoy Nguyen Dynasty royal court cuisine with over 12 traditional dishes in a regal setting.' }, discount: '30%', code: 'HUEXUA30' },
  { id: 'reward-8', type: 'spa', partner: 'Hue Wellness Spa', title: { vi: 'Miễn phí liệu pháp thảo mộc', en: 'Free Herbal Therapy Session' }, description: { vi: 'Trải nghiệm liệu pháp thảo mộc Huế truyền thống với tinh dầu hương Thủy Xuân và thảo dược bản địa.', en: 'Experience traditional Hue herbal therapy with Thuy Xuan incense essential oils and indigenous herbs.' }, discount: 'Free', code: 'WELLNESS01' },
];
