export type ActivityType = 'painting' | 'sequencing' | 'incense' | 'crafting' | 'pottery' | 'weaving';

export interface ArtisanProfile {
  name: string;
  age: number;
  experience: string;
  story: { vi: string; en: string };
}

export interface Village {
  id: string;
  name: { vi: string; en: string };
  description: { vi: string; en: string };
  history: { vi: string; en: string };
  // Tùy chọn: nội dung lịch sử dạng HTML giàu định dạng (để chèn ảnh/tiêu đề như bài báo)
  historyHtml?: { vi?: string; en?: string };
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
    description: { vi: 'Làng nghề tranh dân gian Sình nổi tiếng với nghệ thuật tô màu tranh truyền thống đặc sắc, đã được UNESCO ghi nhận là di sản phi vật thể đại diện nhân loại.', en: 'Sinh folk painting village is renowned for its traditional coloring art, recognized by UNESCO as Representative Intangible Cultural Heritage of Humanity.' },
    history: { vi: 'Làng tranh Sình thuộc xã Phú Mậu, huyện Phú Vang, có lịch sử hơn 400 năm. Làng từng là nơi cung cấp tranh trang trí cho Hoàng cung triều Nguyễn. Tranh Sình thường được in bằng bản khắc gỗ rồi tô màu thủ công từ màu tự nhiên — đỏ từ gạch son, vàng từ nghệ, xanh từ lá cây. Đây là loại tranh th��� cúng, phổ biến trong các dịp lễ Tết và cầu an. Tháng 12 năm 2021, UNESCO ghi danh nghề tranh dân gian Sình vào danh sách Di sản văn hóa phi vật thể đại diện nhân loại.', en: 'Sinh painting village in Phu Mau commune, Phu Vang district has over 400 years of history. It once supplied decorative paintings for the Nguyen Dynasty Royal Court. Sinh paintings are printed from carved wooden blocks then hand-colored with natural pigments — red from cinnabar, yellow from turmeric, green from leaves. They are ritual paintings used during Tet and blessing ceremonies. In December 2021, UNESCO inscribed Sinh folk painting art on the Representative List of Intangible Cultural Heritage of Humanity.' },
    // Bài viết trình bày như tờ báo với ảnh minh họa theo yêu cầu (VI)
    historyHtml: {
      vi: `
        <article class="prose prose-stone max-w-none">
          <h3 class="text-2xl font-bold mb-4">1. Đôi nét về làng Sình Huế</h3>
          <p>Làng Sình Huế có địa chỉ ở thôn Lại Ân, TP. Huế. Ngôi làng nằm ven sông Hương, liền kề ngã ba sông Hương hợp với sông Bồ.</p>
          <p>Trước đây, vào khoảng thế kỷ XV, có rất nhiều người dân ở các tỉnh lân cận đã tới đây và lập ra làng Sình. Có thời điểm, ngôi làng này được biết tới là một trong những trung tâm buôn bán sầm uất bậc nhất xứ kinh kỳ.</p>
          <p>Đến với làng Sình Huế ngày nay, du khách sẽ được khám phá nét độc đáo của tranh làng Sình, hòa mình cùng lễ hội vật làng Sình mùng 10 tháng Giêng âm lịch hay thưởng thức các món ăn đặc s��n có 1-0-2 như: bánh ép, cơm hến, bánh bột lọc, bún bò Huế,...</p>

          <figure class="my-6">
            <img src="/tranhlangsinh-img/bao-lang-sinh-1.png" alt="Toàn cảnh làng Sình Huế bên sông Hương" class="w-full h-auto rounded-xl shadow-md" />
       
          </figure>

          <h3 class="text-2xl font-bold mb-4">Khám phá nét độc đáo của tranh làng Sình xứ Huế</h3>
          <p>Ghé thăm làng Sình xứ Huế, du khách sẽ được tự mình trải nghiệm các công đoạn để làm ra một bức tranh. Nghe những nghệ nhân làng Sình chia sẻ câu chuyện, nét độc đáo của loại hình hội họa dân gian này và cũng có thể mua tranh làng Sình về làm quà sau chuyến du lịch.</p>

          <figure class="my-6">
            <img src="/tranhlangsinh-img/bao-lang-sinh-2.png" alt="Nghệ nhân in và tô màu tranh làng Sình" class="w-full h-auto rounded-xl shadow-md" />
           
          </figure>
        </article>
      `
    },
    artisan: { name: 'Nghệ nhân Kỳ Hữu Phước', age: 72, experience: '50 năm', story: { vi: 'Sinh ra trong gia đình có truyền thống làm tranh nhiều đời tại làng Sình, nghệ nhân Kỳ Hữu Phước — 72 tuổi — đã gắn bó với nghề hơn 50 năm. Ông là một trong số ít người còn giữ bí quyết pha chế màu tự nhiên từ lá, hoa và khoáng vật. Ông chia sẻ: "Mỗi nét vẽ, mỗi màu sắc đều mang trong mình tâm hồn của người nghệ nhân. Tranh Sình không chỉ là hình vẽ mà còn là câu chuyện văn hóa, là lời cầu nguyện gửi đến tổ tiên." Ông đang truyền dạy nghề cho con cháu với mong muốn bảo tồn di sản quý báu này.', en: 'Born into a multi-generational painting family in Sinh village, artisan Le Van Suu — 72 years old — has devoted over 50 years to the craft. He is one of the few remaining masters who knows the secret of mixing natural pigments from leaves, flowers, and minerals. He shares: "Each stroke, each color carries the artisan\'s soul. Sinh paintings are not just images — they are cultural stories, prayers sent to the ancestors." He is teaching the craft to his children and grandchildren, hoping to preserve this precious heritage.' } },
    process: { title: { vi: 'Quy trình làm tranh Sình', en: 'Sinh Painting Process' }, steps: { vi: ['Chuẩn bị giấy dó truyền thống — loại giấy thủ công mịn, bền, thấm màu tốt', 'Khắc bản gỗ với hoa văn theo mẫu truyền thống đã lưu truyền qua nhiều đời', 'In b���n khắc lên giấy dó bằng mực đen từ bồ hóng và keo thực vật', 'Pha màu tự nhiên: đỏ từ gạch son, vàng từ nghệ, xanh từ lá cây, đen từ than', 'Tô màu thủ công từng vùng theo thứ tự nhạt trước, đậm sau', 'Hoàn thiện chi tiết và phơi khô tự nhiên'], en: ['Prepare traditional do paper �� fine handmade paper that absorbs color well', 'Carve wooden blocks with traditional patterns passed down through generations', 'Print the carved block onto do paper using black ink from soot and plant glue', 'Mix natural pigments: red from cinnabar, yellow from turmeric, green from leaves, black from charcoal', 'Hand-color each area from light to dark shades', 'Finish details and dry naturally in open air'] } },
    activity: { type: 'painting', title: { vi: 'Tô màu tranh Sình', en: 'Color a Sinh Painting' }, description: { vi: 'Hãy trải nghiệm tô màu một bức tranh dân gian Sình theo phong cách truyền thống với các màu tự nhiên!', en: 'Experience coloring a Sinh folk painting in traditional style with natural pigments!' } },
    image: 'sinh-painting',
    mapImage: '/maps/map-googlemap/langsinh-mapgg.png',
    mapUrl: 'https://www.google.com/maps/place/L%C3%A0ng+Tranh+S%C3%ACnh',
    address: 'Thôn Lại Ân, TP. Huế, Việt Nam',
  },
  {
    id: 'thanh-tien-paper-flower',
    name: { vi: 'Làng Hoa Giấy Thanh Tiên', en: 'Thanh Tien Paper Flower Village' },
    description: { vi: 'Làng nghề hơn 300 năm tuổi ven sông Hương, nổi tiếng với những cành hoa làm từ tre và giấy nhuộm màu thảo mộc, dâng lên bàn thờ mỗi dịp Tết.', en: 'Thanh Tien village is famous for traditional paper flower making, especially Tet peach blossoms — a spring symbol of the ancient capital.' },
    history: { vi: 'Nghề làm hoa giấy Thanh Tiên có từ thế kỷ 17, khởi nguồn từ gia đình họ Lương tại xã Phú Mậu. Ban đầu hoa giấy được làm để trang trí bàn thờ và cung đình trong các dịp lễ tết. Ngày nay, mỗi dịp Tết đến, cả làng cùng tất bật làm hoa giấy để bán khắp tỉnh Thừa Thiên Huế. Hoa giấy Thanh Tiên không chỉ là sản phẩm thủ công mà còn là vật phẩm t��m linh mang ý nghĩa cầu mong may mắn và bình an cho gia chủ.', en: 'Thanh Tien paper flower craft originated in the 17th century from the Luong family in Phu Mau commune. Originally made to decorate altars and royal courts during festivals. Today every Tet season, the whole village busily makes paper flowers sold throughout Thua Thien Hue province. Thanh Tien paper flowers are not just handicrafts but also spiritual objects symbolizing wishes for luck and peace.' },
    historyHtml: {
      vi: `
        <article class="prose prose-stone max-w-none">
          <h3 class="text-2xl font-bold mb-4">1. Hơn ba thế kỷ bên dòng sông Hương</h3>
          <p>Nghề làm hoa giấy ở Thanh Tiên hình thành từ khoảng thế kỷ XVII–XVIII. Cuối năm ở miền Trung thường mưa dầm, gió bấc, hoa tươi nhanh héo trên bàn thờ, nên người làng sáng tạo ra những cành hoa từ tre và giấy nhuộm màu tự nhiên để dâng lên Ông Táo, gia tiên và am miếu quanh năm. Mỗi cành hoa gói ghém sự chỉn chu, lòng hiếu kính tiền nhân và ước vọng một năm mới ấm no.</p>

          <h3 class="text-2xl font-bold mb-4">2. Nhịp làng mỗi độ Tết đến</h3>
          <p>Từ tháng Chạp, sân làng phơi san sát giấy nhuộm đỏ, vàng, cam, tím; các thế hệ cùng vót cành, dập cánh, se nhụy, bó hoa. Đến khoảng 23 tháng Chạp, hoa theo chân người bán tỏa đi các chợ Huế như Đông Ba, An Cựu, Bến Ngự.</p>

          <h3 class="text-2xl font-bold mb-4">3. Hồi sinh cùng sen giấy</h3>
          <p>Trước sức ép của hoa nhựa giá rẻ, nghệ nhân vẫn giữ kỹ thuật nhuộm thảo mộc và làm thủ công, tạo ra dòng hoa sen giấy với màu chuyển nhẹ từ gốc đến đầu cánh. Từ vật phẩm tín ngưỡng, sen giấy đã vào các không gian trưng bày, Festival Huế và trở thành món quà lưu niệm văn hóa.</p>

          <h3 class="text-2xl font-bold mb-4">4. Quy trình làm hoa giấy</h3>
          <p>Bước 1 – Chọn và xử lý tre: tre già, dẻo, không mọt; chẻ nan, vót tròn, phơi khô.</p>
          <p>Bước 2 – Nhuộm màu thiên nhiên: lá dứa, củ nghệ, vỏ hạt điều, hoa hòe, quả dành dành, tro rơm... cho gam màu trầm ấm, bền màu.</p>
          <p>Bước 3 – Nhuộm giấy, phơi nắng: nhúng giấy qua nước màu rồi phơi giàn tre để màu thấm đều.</p>
          <p>Bước 4 – Tạo hình, ghép hoa: cắt khuôn, dập gân cánh, ghép từng lớp vào đầu cành, cố định bằng hồ truyền thống. Các loài quen thuộc: cúc, hồng, tường vi, lay ơn, bìm bìm.</p>

          <h3 class="text-2xl font-bold mb-4">5. Thông tin tham quan</h3>
          <p>Địa chỉ: Làng Thanh Tiên, phường Dương Nỗ (trước đây thuộc xã Phú Mậu), TP. Huế.</p>
          <p>Thời điểm đẹp: ngày nắng ráo; rộn ràng nhất từ đầu tháng Chạp đến 23 tháng Chạp âm lịch.</p>
          <p>Hoạt động: xem nhuộm màu tự nhiên, chụp ảnh, giao lưu nghệ nhân, tự tay làm hoa giấy và hoa sen giấy.</p>
        </article>
      `,
    },
    artisan: { name: 'Nghệ nhân Phan Thị Tuyết', age: 65, experience: '45 năm', story: { vi: 'Nghệ nhân Phan Thị Tuyết — 65 tuổi — là thế hệ thứ năm trong gia đình gắn bó với nghề hoa giấy Thanh Tiên. Bà học nghề từ năm 8 tuổi từ đôi bàn tay mẹ và bà nội. Qua 45 năm rèn giũa, mỗi cánh hoa trong tay bà đều mềm mại và sinh động như hoa thật. Bà Tuyết chia sẻ: "Làm hoa giấy cần cả tâm và khéo. Từng cánh hoa là một lời chúc cho gia chủ. Khi nhà ai đó đặt hoa Thanh Tiên trên bàn thờ, tôi cảm thấy nghề của mình có ý nghĩa thiêng liêng lắm." Bà đang đào tạo nhóm thanh niên địa phương để giữ gìn nghề truyền thống.', en: 'Artisan Phan Thi Tuyet — 65 years old — is the fifth generation of her family dedicated to Thanh Tien paper flowers. She learned the craft at age 8 from her mother and grandmother\'s hands. After 45 years of practice, each petal she makes is soft and lifelike. She shares: "Making paper flowers requires both heart and skill. Each petal is a blessing for the household. When someone places Thanh Tien flowers on their altar, I feel my craft has a sacred meaning." She is training a group of local youth to preserve this traditional craft.' } },
    process: { title: { vi: 'Quy trình làm hoa giấy', en: 'Paper Flower Making Process' }, steps: { vi: ['Chọn giấy màu chất lượng tốt, cắt theo khuôn mẫu từng loại hoa', 'Nhuộm màu giấy thêm bằng màu thực vật để tạo sắc tự nhiên, chuyển màu mềm mại', 'Gấp và cuộn tỉ mỉ từng cánh hoa, tạo độ cong tự nhiên bằng que tre nhỏ', 'Lắp ráp các cánh hoa quanh nhị hoa bằng keo tự nhiên và chỉ buộc', 'Gắn hoa hoàn chỉnh vào cành tre đã được uốn và nhuộm màu', 'Hoàn thiện: thêm lá, nụ hoa và trình bày thành bó hoặc cành'], en: ['Select quality colored paper and cut according to templates for each flower type', 'Add plant-based dye to create natural shades with soft color transitions', 'Carefully fold and curl each petal using a small bamboo stick', 'Assemble petals around the flower center using natural glue and thread', 'Attach completed flowers to bamboo branches bent and colored appropriately', 'Finish: add leaves, flower buds, and arrange into bouquets or branches'] } },
    activity: { type: 'sequencing', title: { vi: 'Sắp xếp quy trình làm hoa', en: 'Arrange the Flower-Making Steps' }, description: { vi: 'Hãy sắp xếp các bước làm hoa giấy Thanh Tiên theo đúng thứ tự truyền thống!', en: 'Arrange the Thanh Tien paper flower making steps in the correct traditional order!' } },
    image: 'thanh-tien-paper-flower',
    mapImage: '/maps/map-googlemap/hoagiaythanhtien-mapgg.png',
    mapUrl: 'https://www.google.com/maps/place/L%C3%A0ng+Hoa+Gi%E1%BB%9Bi+Thanh+Ti%C3%AAn',
    address: 'Làng Thanh Tiên, phường Dương Nỗ (trước đây thuộc xã Phú Mậu), TP. Huế',
  },
  {
    id: 'thuy-xuan-incense',
    name: { vi: 'Làng Hương Thủy Xuân', en: 'Thuy Xuan Incense Village' },
    description: { vi: 'Làng hương truyền thống ở Thủy Xuân, nổi tiếng với hương trầm và những bó hương xòe nhiều màu phục vụ thờ cúng và du lịch.', en: 'Thuy Xuan village is celebrated for its traditional incense making from natural herbs, carrying a distinctively pure fragrance of the Ancient Capital.' },
    history: { vi: 'Làng hương Thủy Xuân thuộc phường Thủy Xuân, thành phố Huế, cách trung tâm khoảng 7 km về hướng Tây Nam. Theo lời kể truyền thống, nghề hình thành từ thời nhà Nguyễn để phục vụ thờ cúng của triều đình và người dân. Cuối năm 2021, nghề hương trầm Thủy Xuân được tỉnh công nhận là nghề truyền thống. Ngày nay, làng vừa giữ nghề vừa là điểm tham quan, nhiều cơ sở đồng thời sản xuất hương và phát triển trải nghiệm du lịch.', en: 'Thuy Xuan incense making has over 100 years of history, closely tied to the spiritual rituals of Hue people and the Nguyen Dynasty court. Hue incense is made from precious herbs such as agarwood, musk, cinnamon bark, star anise, and many local medicinal plants. No synthetic chemicals are used. Today, Thuy Xuan has become a famous attraction drawing thousands of visitors each year.' },
    historyHtml: {
      vi: `
        <article class="prose prose-stone max-w-none">
          <h3 class="text-2xl font-bold mb-4">1. Tổng quan làng hương Thủy Xuân</h3>
          <p>Làng hương Thủy Xuân thuộc phường Thủy Xuân, thành phố Huế, cách trung tâm khoảng 7 km về hướng Tây Nam. Khoảng cách này có thể đi mất khoảng 15 đến 20 phút. Làng vừa giữ nghề làm hương phục vụ thờ cúng, vừa là điểm tham quan quen thuộc của du khách.</p>
          <p>Theo lời kể truyền thống, tuổi nghề của làng khoảng hơn 700 năm. Cuối năm 2021, nghề hương trầm Thủy Xuân được tỉnh công nhận là nghề truyền thống. Du khách có thể tham quan miễn phí, chụp ảnh tự do rồi mua hương hoặc quà lưu niệm trực tiếp tại hộ làm nghề.</p>

          <h3 class="text-2xl font-bold mb-4">2. Lịch sử nghề hương</h3>
          <p>Nghề hình thành từ thời nhà Nguyễn, ban đầu phục vụ thờ cúng của triều đình và người dân. Trong thời phong kiến, làng cung cấp hương chủ yếu cho hoàng cung, phủ quan và dân chúng vùng Phú Xuân – Thuận Hóa; nghề truyền qua nhiều đời.</p>
          <p>Ghi chú: mốc 700 năm là lời kể truyền thống của người làng, trong khi triều Nguyễn bắt đầu từ năm 1802 nên hai mốc không khớp nhau.</p>
          <p>Ngày nay, làng trở thành điểm du lịch. Hàng chục cơ sở vừa thao diễn nghề vừa bán quà lưu niệm; một số nơi cho thuê áo dài, cổ phục để du khách chụp ảnh.</p>

          <h3 class="text-2xl font-bold mb-4">3. Quy trình làm hương</h3>
          <p>Công đoạn chính gồm chuẩn bị nguyên liệu, trộn bột, se hương, phơi hương và bó thành sản phẩm.</p>
          <p>Nguyên liệu được chọn gồm bột gỗ, thảo mộc và nhựa cây, trộn theo tỷ lệ riêng để tạo mùi. Một số cơ sở sử dụng thêm bột quế, trầm và hồi.</p>
          <p>Bột được xay và nhào trộn thành khối bột dẻo. Sau đó, bột dẻo được se quanh lõi hương sao cho vừa mỏng vừa tròn rồi đem phơi.</p>
          <p>Hương được phơi dưới nắng cho khô, sau đó phân loại và đóng bó để bán hoặc dùng thờ cúng.</p>

          <h3 class="text-2xl font-bold mb-4">4. Vì sao hương có nhiều màu?</h3>
          <p>Ngày xưa hương chủ yếu có hai màu nâu và đỏ. Nay người làng nhuộm thêm nhiều màu để trưng bày và bắt mắt.</p>
          <p>Cách xòe chân hương thành thảm màu không phải quy trình phơi truyền thống từ thời Nguyễn. Nghệ nhân Tôn Nữ Ánh Tuyết, hay mệ Tuyết, được nhắc đến là người đầu tiên sắp xếp theo cách nghệ thuật này.</p>

          <h3 class="text-2xl font-bold mb-4">5. Du lịch và trải nghiệm</h3>
          <p>Du khách có thể xem nghệ nhân se hương, nghe giải thích nguyên liệu, cách phối trộn, se hương và phơi hương. Một số nơi cho du khách tự tay làm hương từ khâu chọn nguyên liệu đến phơi.</p>
          <p>Những hoạt động khác gồm chụp ảnh với giàn hương nhiều màu, mua hương và quà lưu niệm trực tiếp tại hộ làm nghề, hướng dẫn tham quan, cho thuê trang phục và trải nghiệm làm hương.</p>

          <h3 class="text-2xl font-bold mb-4">6. Thông tin tham quan</h3>
          <p>Địa chỉ: đường Huyền Trân Công Chúa, một số nguồn ghi số 84, phường Thủy Xuân, TP. Huế.</p>
          <p>Điểm gần đó: lăng Tự Đức, đồi Vọng Cảnh và chùa Từ Hiếu.</p>
          <p>Gợi ý: đi ban ngày lúc trời nắng để thấy hương được phơi; hỏi ý chủ nhà trước khi chụp cận cảnh hoặc thuê trang phục.</p>
        </article>
      `,
    },
    artisan: { name: 'Nghệ nhân Nguyễn Văn Hải', age: 58, experience: '35 năm', story: { vi: 'Nghệ nhân Nguyễn Văn Hải — 58 tuổi — kế thừa nghề làm hương từ ông nội là cụ Nguyễn Văn Bảy. Qua 35 năm gắn bó, anh đã hoàn thiện công thức pha trộn thảo mộc riêng, tạo ra các dòng hương đặc biệt chỉ có tại Thủy Xuân. Anh tâm sự: "Mùi hương không chỉ là hương thơm — đó là sự thanh tịnh của tâm hồn, kết nối con người với tổ tiên và đất trời. Mỗi cây hương tôi làm là một lời cầu nguyện, một sợi dây vô hình nối hiện tại với quá khứ."', en: 'Artisan Nguyen Van Hai — 58 years old — inherited the incense craft from his grandfather Nguyen Van Bay. After 35 years, he has perfected his own herbal blending formula, creating special incense varieties unique to Thuy Xuan. He reflects: "Incense fragrance is not just a scent — it is the purity of the soul, connecting people with their ancestors and the universe. Each stick I make is a prayer, an invisible thread linking the present with the past."' } },
    process: { title: { vi: 'Quy trình làm hương Thủy Xuân', en: 'Thuy Xuan Incense Making Process' }, steps: { vi: ['Thu thập và phơi khô các loại thảo mộc: trầm, quế, hồi, xạ hương và thảo dược địa phương', 'Nghiền mịn từng loại thảo mộc riêng lẻ bằng cối đá truyền thống', 'Pha trộn bột thảo mộc theo tỉ lệ bí truyền, tạo hỗn hợp thơm đặc trưng', 'Trộn bột hỗn hợp với bột keo cây bời lời, nhào kỹ đến khi dẻo đều', 'Cán bột thành tấm mỏng đều, cắt và cuộn quanh que tre hoặc tăm hương', 'Phơi hương dưới ánh nắng tự nhiên 2–3 ngày cho đến khi khô hoàn toàn'], en: ['Collect and sun-dry herbs: agarwood, cinnamon, star anise, musk, and local medicinal plants', 'Grind each herb into fine powder using traditional stone mortars', 'Blend the herbal powders in secret proportions creating the characteristic fragrant mixture', 'Mix the blended powder with boi loi tree glue, kneading until uniformly pliable', 'Roll into thin sheets, cut and wrap around bamboo sticks or incense cores', 'Dry under natural sunlight for 2–3 days until completely dry'] } },
    activity: { type: 'incense', title: { vi: 'Trải nghiệm làm hương', en: 'Incense Making Experience' }, description: { vi: 'Trộn đúng các nguyên liệu thảo mộc để tạo ra cây hương thơm đặc trưng của Thủy Xuân!', en: 'Mix the right herbal ingredients to create the characteristic Thuy Xuan incense stick!' } },
    image: 'thuy-xuan-incense',
    mapImage: '/maps/map-googlemap/huongthuyxuan-mapgg.png',
    mapUrl: 'https://www.google.com/maps/place/L%C3%A0ng+H%C6%B0%C6%A1ng+Th%E1%BB%9Di+Xu%C3%A2n',
    address: 'Đường Huyền Trân Công Chúa (số 84), phường Thủy Xuân, TP. Huế',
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
          <p>Nón lá là bi���u tượng của Huế. Chiếc nón bài thơ gắn với tà áo dài đã trở thành biểu tượng của con người và du lịch Huế.</p>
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
          <p>Một số đơn vị lữ hành mở workshop làng nghề truyền thống để du khách tự tay làm nghề, nghe nghệ nhân kể chuyện và cảm nhận văn hóa Huế qua trải nghi���m.</p>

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
          <p>Phước Tích là ngôi làng cổ thuộc khu vực Phong Điền, thành phố Huế, nổi tiếng với nghề gốm truyền thống và những giá trị văn hóa lưu giữ qua nhiều th��� hệ. Làng nằm ven sông Ô Lâu và nghề gốm có lịch sử hơn 500 năm.</p>

          <h3 class="text-2xl font-bold mb-4">2. Vị trí</h3>
          <p>Làng nằm ven sông Ô Lâu, thuộc thôn Phước Phú, xã Phong Hòa, huyện Phong Điền trước đây. Hiện nay có nguồn ghi làng thuộc phường Phong Dinh, TP. Huế.</p>
          <p>Làng cách trung tâm Huế khoảng 40 km về phía Bắc.</p>

          <h3 class="text-2xl font-bold mb-4">3. Lịch sử</h3>
          <p>Phước Tích là ngôi làng lâu đời bậc nhất miền Trung, tuổi đời trên 550 năm. Sau Đường Lâm, đây là ngôi làng thứ hai cả nước được công nhận di tích kiến trúc nghệ thuật cấp quốc gia.</p>
          <p>Sau khi vua Gia Long lên ngôi năm 1802, làng được gọi là Phước Tích và nổi tiếng với nghề làm gốm. Hằng năm, làng đem sản phẩm gốm tiến cung.</p>
          <p>Om đất tiến vua góp phần hình thành thói quen ăn cơm om niêu của người Huế. Nghề gốm từng thịnh suy và có lúc trầm lắng.</p>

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
    artisan: { name: 'Nghệ nhân Hoàng Tấn Đức', age: 65, experience: '45 năm', story: { vi: 'Nghệ nhân Hoàng Tấn Đức — 65 tuổi — là thế hệ thứ 15 của dòng họ Hoàng làm gốm tại Phước Tích. Với 45 năm gắn bó, ông là một trong những người cuối cùng còn thành thạo kỹ thuật nặn gốm tay trên bàn xoay và nung lò củi truyền thống. Ông Đức tâm sự: "Đất sét Phước Tích có hồn — khi tôi đặt tay lên khối đất quay, tôi cảm nhận được sự kết nối với 14 thế hệ trước. Mỗi chiếc lu gốm là cuộc đối thoại giữa đôi tay người thợ với đất và lửa." Ông đang phối hợp với chính quyền địa phương mở các khóa học ngắn hạn cho du khách.', en: 'Artisan Hoang Tan Duc — 65 years old — is the 15th generation of the Hoang family making pottery in Phuoc Tich. After 45 years of dedication, he is one of the last masters still proficient in hand-throwing pottery on a spinning wheel and traditional wood-fired kiln techniques. He reflects: "Phuoc Tich clay has a soul — when I place my hands on the spinning clay, I feel connected to 14 previous generations. Each clay jar is a dialogue between the craftsman\'s hands, the earth, and fire." He is working with local authorities to open short-term courses for visitors.' } },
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
    artisan: { name: 'Nghệ nhân Kăn Noan', age: 55, experience: '40 năm', story: { vi: 'Nghệ nhân Kăn Noan — 55 tuổi, người Pa Kô làng Ra Lin — bắt đầu học dệt Zèng từ năm 15 tuổi trên chiếc khung cửi gỗ của bà nội. Bà là người duy nhất trong làng còn nhớ hơn 30 hoa văn cổ truyền khác nhau với ý nghĩa nghi lễ. Kăn Noan chia sẻ: "Mỗi tấm Zèng là bức thư gửi cho con cháu. Hoa văn trên vải kể chuyện rừng núi, chuyện thần linh và lòng người phụ nữ Pa Kô. Khi ta dệt, ta nói chuyện với tổ tiên." Bà đang dạy nghề cho hơn 30 phụ nữ trẻ trong vùng, được hỗ trợ bởi chương trình bảo tồn của UNESCO.', en: 'Artisan Kan Noan — 55 years old, Pa Ko woman from Ra Lin village — began learning Zeng weaving at age 15 on her grandmother\'s wooden loom. She is the only person in the village who still remembers over 30 different ancient patterns with ritual significance. She shares: "Each Zeng cloth is a letter to our descendants. The patterns tell stories of the mountains, the deities, and the Pa Ko woman\'s heart. When we weave, we speak with the ancestors." She is teaching the craft to over 30 young women in the region, supported by UNESCO conservation programs.' } },
    process: { title: { vi: 'Quy trình dệt Zèng', en: 'Zeng Weaving Process' }, steps: { vi: ['Trồng và thu hái bông, kéo sợi thủ công bằng con quay bông truyền thống', 'Nhuộm sợi bằng nguyên liệu tự nhiên: chàm cho màu xanh, nghệ cho vàng, cây reng cho đỏ', 'Phơi và định màu sợi dưới nắng, quấn sợi thành con thoi theo màu thiết kế', 'Căng khung cửi và mắc sợi dọc theo đúng thứ tự màu sắc của hoa văn', 'Dệt thủ công: đưa thoi qua các sợi dọc, dập chắc từng hàng để vải chắc và đều', 'Đính hạt cườm và đính tua theo từng hoa văn đặc trưng, hoàn thiện tấm Zèng'], en: ['Grow and harvest cotton, spin thread by hand using traditional cotton spindles', 'Dye thread using natural materials: indigo for blue, turmeric for yellow, reng tree for red', 'Sun-dry and set the color, wind onto shuttles per the design color plan', 'Set up the loom and mount warp threads in the correct order according to the pattern', 'Hand-weave: pass the shuttle through the warp threads, beat each row firmly for tight cloth', 'Attach beads and tassels according to the characteristic patterns, completing the Zeng cloth'] } },
    activity: { type: 'weaving', title: { vi: 'Dệt hoa văn Zèng', en: 'Weave a Zeng Pattern' }, description: { vi: 'Hoàn thành hoa văn dệt Zèng Pa Kô bằng cách điền đúng màu sợi vào ô lưới!', en: 'Complete a Pa Ko Zeng weaving pattern by filling the correct thread colors into each grid cell!' } },
    image: 'a-luoi-weaving',
    mapImage: '/maps/map-googlemap/detzengaluoi-mapgg.png',
    mapUrl: 'https://www.google.com/maps/place/L%C3%A0ng+D%E1%BB%87t+Z%C3%A8ng+A+L%C6%B0%E1%BB%9Bi',
    address: 'Huyện A Lưới, TP. Huế',
  },
];

export const quizzes: Quiz[] = [
  { villageId: 'sinh-painting', questions: [{ question: { vi: 'Làng tranh Sình có lịch sử bao nhiêu năm?', en: 'How many years of history does Sinh painting village have?' }, options: { vi: ['Hơn 200 năm', 'Hơn 300 năm', 'Hơn 400 năm', 'Hơn 500 năm'], en: ['Over 200 years', 'Over 300 years', 'Over 400 years', 'Over 500 years'] }, correctAnswer: 2 }, { question: { vi: 'Tranh Sình được UNESCO ghi nhận là di sản gì?', en: 'What heritage has UNESCO recognized Sinh paintings as?' }, options: { vi: ['Di sản thiên nhiên', 'Di sản văn hóa phi vật thể', 'Di sản kiến trúc', 'Di sản tài liệu'], en: ['Natural heritage', 'Intangible cultural heritage', 'Architectural heritage', 'Documentary heritage'] }, correctAnswer: 1 }, { question: { vi: 'Tranh Sình được in bằng gì trước khi tô màu?', en: 'What is Sinh painting printed with before coloring?' }, options: { vi: ['Máy in kỹ thuật số', 'Bản khắc gỗ', 'Khuôn cao su', 'Lưới lụa'], en: ['Digital printer', 'Wooden carved block', 'Rubber mold', 'Silk screen'] }, correctAnswer: 1 }, { question: { vi: 'Nghệ nhân Lê Văn Sửu đã gắn bó với nghề bao nhiêu năm?', en: 'How many years has artisan Le Van Suu been devoted to the craft?' }, options: { vi: ['Hơn 30 năm', 'Hơn 40 năm', 'Hơn 50 năm', 'Hơn 60 năm'], en: ['Over 30 years', 'Over 40 years', 'Over 50 years', 'Over 60 years'] }, correctAnswer: 2 }, { question: { vi: 'Màu đỏ trong tranh Sình được làm từ gì?', en: 'What is the red pigment in Sinh paintings made from?' }, options: { vi: ['Hóa chất tổng hợp', 'Gạch son', 'Lá cây', 'Vỏ sò'], en: ['Synthetic chemicals', 'Cinnabar clay', 'Plant leaves', 'Shells'] }, correctAnswer: 1 }] },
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
