/**
 * HỒ SƠ NGHỆ NHÂN (khối đầu trang làng, id="nghe-nhan")
 *
 * - Câu trong `loiChinh`, `loiPhu` là lời nghệ nhân do báo chí ghi lại, chép nguyên văn.
 *   `nguon` chỉ để team tra cứu lại khi cần, KHÔNG hiện trên web.
 *   Không tự viết thêm lời rồi gắn tên nghệ nhân.
 * - Lời kể (`loiKe`): chia thành từng đoạn dưới 1 phút, có tiêu đề. Luôn là giọng thật của nghệ nhân;
 *   đổi ngôn ngữ web thì chỉ phụ đề đổi theo.
 *   Làng chưa có `loiKe` thì khung nghe tự ẩn.
 * - Làng chưa có hồ sơ ở đây vẫn dùng giao diện cũ (ArtisanHero).
 */

type Text = { vi: string; en: string };

export interface Nguon {
  ten: string;
  url: string;
}

export interface LoiNoi {
  cau: Text;
  nguon: Nguon;
}

/** một đoạn kể khoảng 1 phút */
export interface DoanKe {
  tieuDe: Text;
  /** giọng thật của nghệ nhân, dùng chung cho mọi ngôn ngữ của web */
  src: string;
  /** độ dài file, tính bằng giây (hiện trước khi file được tải) */
  dai: number;
  /** mỗi câu hiện từ giây `tu` đến giây `den`, theo ngôn ngữ của web */
  phuDe: { tu: number; den: number; chu: Text }[];
}

export interface HoSoNgheNhan {
  vaiTro: Text;
  gioiThieu: Text;
  loiChinh: LoiNoi;
  loiPhu: LoiNoi;
  tieuDeDoi: Text;
  moc: { nhan: Text; noiDung: Text; nguon: Nguon }[];
  /** ba điều đáng xem khi ghé xưởng; ảnh ngang 3:2 đã đóng dấu HueCraft */
  tieuDeXem: Text;
  xem: { anh: string; ten: Text; noiDung: Text; nguon: Nguon }[];
  /** hình cắt giấy của làng, dán ở góc ảnh chân dung */
  hinh: string;
  loiKe?: DoanKe[];
  /** tên thẻ của phần nghe, xưng hô theo nghệ nhân; có `loiKe` thì cần dòng này */
  tieuDeNghe?: Text;
}

const DDK = 'Đại Đoàn Kết';

const SINH_DDK: Nguon = { ten: DDK, url: 'https://daidoanket.vn/nguoi-giu-lua-cho-tranh-lang-sinh-10058708.html' };
const SINH_ND: Nguon = { ten: 'Nhân Dân', url: 'https://nhandan.vn/doc-dao-tranh-lang-sinh-xu-hue-post228489.html' };
const SINH_DBND: Nguon = { ten: 'Đại biểu Nhân dân', url: 'https://daibieunhandan.vn/giu-hon-tranh-lang-sinh-qua-gan-ket-cong-dong-10447708.html' };

const HUONG_DDK: Nguon = { ten: DDK, url: 'https://daidoanket.vn/nguoi-giu-hon-huong-hue.html' };
const HUONG_DDK_2: Nguon = { ten: DDK, url: 'https://daidoanket.vn/tam-long-me-tuyet-10236956.html' };

const HOA_QT: Nguon = { ten: 'Thế giới & Việt Nam', url: 'https://baoquocte.vn/nghe-nhan-o-hue-ben-bi-giu-nghe-truyen-thong-407281.html' };
const HOA_SGGP: Nguon = { ten: 'Sài Gòn Giải Phóng', url: 'https://www.sggp.org.vn/khoac-ao-moi-cho-lang-nghe-truyen-thong-post761509.html' };
const HOA_ND: Nguon = { ten: 'Nhân Dân', url: 'https://nhandan.vn/ve-thanh-tien-tham-lang-hoa-giay-post969492.html' };
const HOA_DBND: Nguon = { ten: 'Đại biểu Nhân dân', url: 'https://daibieunhandan.vn/nguoi-dom-hoa-giay-ton-vinh-ve-dep-cua-hoa-giay-thu-cong-xu-hue-10347797.html' };

const SINH_VNE: Nguon = { ten: 'VnEconomy', url: 'https://vneconomy.vn/giu-hon-tranh-lang-sinh-giua-nhip-song-hien-dai.htm' };

export const HO_SO_NGHE_NHAN: Record<string, HoSoNgheNhan> = {
  'sinh-painting': {
    vaiTro: { vi: 'Nghệ nhân tranh làng Sình, đời thứ chín', en: 'Sinh print artisan, ninth generation' },
    gioiThieu: {
      vi: 'Khi tranh làng Sình bị cấm, ông chôn mộc bản xuống đất để giữ nghề. Đến lúc nghề sống lại, ông tự tay khắc thêm bản mới cho cả làng cùng làm.',
      en: 'When Sinh prints were banned, he buried his woodblocks to save the craft. When it revived, he carved new ones so the whole village could print again.',
    },
    loiChinh: {
      cau: {
        vi: 'Tranh làng Sình bắt đầu ngấm vào máu thịt từ khi tôi còn tấm bé, đã biết cầm cọ phụ cha tô màu cho những bức tranh đơn giản.',
        en: 'Sinh painting got into my blood when I was still small, already holding a brush to help my father colour the simple prints.',
      },
      nguon: SINH_DDK,
    },
    loiPhu: {
      cau: {
        vi: 'Quan trọng hơn là niềm vui, niềm tự hào bởi dù sao, chúng tôi vẫn giữ được cái nghề cổ truyền của cha ông.',
        en: 'What matters more is the joy, the pride, because after all we have kept the old craft of our forefathers.',
      },
      nguon: SINH_ND,
    },
    tieuDeDoi: { vi: 'Người chôn mộc bản để giữ nghề', en: 'He buried the woodblocks to save them' },
    moc: [
      {
        nhan: { vi: '1980–1981', en: '1980–1981' },
        noiDung: {
          vi: 'Nghề tranh bị cấm, hàng nghìn bản khắc bị đốt. Ông bọc 12 bản chuẩn nhất trong áo mưa, đặt vào hộp gỗ rồi chôn sau vườn, trồng rau lên trên.',
          en: 'Printmaking was banned and thousands of blocks were burned. He wrapped the 12 best in raincoats, boxed them, buried them behind the house and planted vegetables on top.',
        },
        nguon: SINH_DDK,
      },
      {
        nhan: { vi: 'Ngày nghề trở lại', en: 'The craft returns' },
        noiDung: {
          vi: 'Ông đào mộc bản lên làm mẫu, khắc thêm nhiều bộ mới, mang biếu những người làm tranh cũ và hứa bán tranh giùm họ.',
          en: 'He dug up the blocks as models, carved new sets, gave them to former printmakers and promised to help sell their work.',
        },
        nguon: SINH_DDK,
      },
      {
        nhan: { vi: '2011', en: '2011' },
        noiDung: { vi: 'Ông được công nhận là Nghệ nhân dân gian.', en: 'He was recognised as a Folk Artisan.' },
        nguon: SINH_ND,
      },
      {
        nhan: { vi: '2024', en: '2024' },
        noiDung: {
          vi: 'Hơn 60 học viên theo lớp truyền nghề do ông cùng giảng viên Trường Đại học Nghệ thuật, Đại học Huế hướng dẫn.',
          en: 'More than 60 learners joined classes he taught with lecturers from the University of Arts, Hue University.',
        },
        nguon: SINH_DBND,
      },
    ],
    tieuDeXem: { vi: 'Ghé nhà ông', en: 'Visit his house' },
    xem: [
      {
        anh: '/tranhlangsinh-img/bao-lang-sinh-6.webp',
        ten: { vi: "Mộc bản cổ", en: "Old woodblocks" },
        noiDung: { vi: "Năm 2015, ông đang giữ 64 mộc bản, trong đó có những tấm hơn 150 năm tuổi.", en: "In 2015 he was keeping 64 woodblocks, some of them more than 150 years old." },
        nguon: SINH_ND,
      },
      {
        anh: '/tranhlangsinh-img/bao-lang-sinh-13.webp',
        ten: { vi: "Tranh ông nghĩ ra", en: "His own designs" },
        noiDung: { vi: "Ngoài tranh thờ, ông khắc thêm tranh bát âm, tranh mùa màng và cảnh sinh hoạt dân gian.", en: "Beyond ritual prints, he carves musicians, harvests and scenes of village life." },
        nguon: SINH_DBND,
      },
      {
        anh: '/tranhlangsinh-img/bao-lang-sinh-9.webp',
        ten: { vi: "Bức tranh của bạn", en: "A print of your own" },
        noiDung: { vi: "Khách được tự tay in tranh, tô màu, rồi mang bức mình làm về nhà.", en: "Visitors print and colour a picture themselves, then take it home." },
        nguon: SINH_VNE,
      },
    ],
    hinh: '/ban-do/sinh.webp',
    // Cắt từ public/voice/voiceLangsinhmp3.mp3 (đoạn 1: giây 9,4–72,1; đoạn 2: giây 83–139,3), bỏ câu hỏi của người phỏng vấn.
    // Phụ đề viết theo tiếng phổ thông, sát nghĩa chứ không chép nguyên văn giọng Huế.
    tieuDeNghe: { vi: 'Nghe ông kể', en: 'Hear his story' },
    loiKe: [
      {
        tieuDe: { vi: 'Nghề có từ khi lập làng', en: 'As old as the village' },
        src: '/voice/lang-sinh-1-vi.mp3',
        dai: 62.7,
        phuDe: [
          { tu: 0.2, den: 4.4, chu: { vi: 'Tôi là nghệ nhân Kỳ Hữu Phước.', en: 'I am the artisan Ky Huu Phuoc.' } },
          { tu: 4.8, den: 10, chu: { vi: 'Tranh tôi đang làm đây là tranh để trang trí.', en: 'The prints I am making here are for decoration.' } },
          { tu: 10.6, den: 16.1, chu: { vi: 'Còn phần lớn người trong làng làm tranh thờ cúng, phục vụ đời sống tâm linh, tín ngưỡng.', en: 'Most of the village makes prints for worship, to serve people’s spiritual life and beliefs.' } },
          { tu: 17.3, den: 21.6, chu: { vi: 'Nghề này đã có khoảng 500 năm,', en: 'This craft goes back some five hundred years,' } },
          { tu: 22.4, den: 31.2, chu: { vi: 'từ năm 1474 đến nay. Ngay khi lập làng đã có nghề rồi.', en: 'from 1474 until now. When the village was founded, the craft was already here.' } },
          { tu: 32.1, den: 35.2, chu: { vi: 'Tôi là đời thứ chín nối nghề.', en: 'And I am the ninth generation to practise it.' } },
          { tu: 35.3, den: 39.6, chu: { vi: 'Bây giờ nghề đang phát triển mạnh.', en: 'These days it is growing strongly.' } },
          { tu: 40.1, den: 56.2, chu: { vi: 'Từng có một thời gian nghề bị mai một, do thời cuộc của đất nước.', en: 'There was a time when it faded, because of what the country was going through.' } },
          { tu: 56.8, den: 62.7, chu: { vi: 'Nhưng nay nghề đã sống lại, phần lớn người trong làng đều làm nghề được.', en: 'But now the craft has come back to life, and most of the village is able to work at it again.' } },
        ],
      },
      {
        tieuDe: { vi: 'Những bức tranh vào Đại Nội', en: 'Prints for the Imperial City' },
        src: '/voice/lang-sinh-2-vi.mp3',
        dai: 56.4,
        phuDe: [
          { tu: 0.1, den: 5.8, chu: { vi: 'Ban đầu, tranh chỉ bán trong Thừa Thiên Huế.', en: 'At first it was only within Thua Thien Hue.' } },
          { tu: 6.1, den: 15.3, chu: { vi: 'Ngày xưa, phần lớn tranh được đưa vào Đại Nội cho các cung phi, mỹ nữ.', en: 'In the old days most prints were taken into the Imperial City, for the ladies of the court.' } },
          { tu: 15.3, den: 22.6, chu: { vi: 'Họ cúng vào ban đêm, cúng kín đáo, không để lộ ra ngoài.', en: 'They made their offerings at night, in secret.' } },
          { tu: 23, den: 25.6, chu: { vi: 'Năm nào tranh cũng được đưa vào đó.', en: 'Prints were sent in there every year.' } },
          { tu: 26, den: 34, chu: { vi: 'Phần còn lại bán trong tỉnh. Về sau, tranh được bán rộng ra nhiều nơi.', en: 'The rest was sold within the province. But later the prints spread much further.' } },
          { tu: 34, den: 36.5, chu: { vi: 'Phía Bắc có Quảng Bình, Quảng Trị.', en: 'To the north, Quang Binh and Quang Tri.' } },
          { tu: 37, den: 41.3, chu: { vi: 'Phía Nam vào tới Quảng Ngãi, Phú Yên.', en: 'To the south, as far as Quang Ngai and Phu Yen.' } },
          { tu: 41.5, den: 49.9, chu: { vi: 'Người dân ở đây thuần nông, làm ruộng theo mùa vụ.', en: 'People here are farmers, working with the seasons.' } },
          { tu: 50.5, den: 56.4, chu: { vi: 'Lúc nông nhàn, họ lại bày nghề ra làm.', en: 'When the fields are quiet, they bring out the craft and work at it.' } },
        ],
      },
    ],
  },

  'thuy-xuan-incense': {
    vaiTro: { vi: 'Nghệ nhân hương trầm Thủy Xuân', en: 'Incense artisan of Thuy Xuan' },
    gioiThieu: {
      vi: 'Người ta quen gọi là mệ Tuyết. Mệ ngồi se hương bên đường Huyền Trân Công Chúa, tiền lời dành giúp bệnh nhân ung thư.',
      en: 'Everyone calls her Me Tuyet, “me” being the Hue word for grandmother. She rolls incense by Huyen Tran Cong Chua street and gives the profits to cancer patients.',
    },
    loiChinh: {
      cau: { vi: 'Mệ theo nghề từ năm chín tuổi đó con.', en: 'I have been in this craft since I was nine, my child.' },
      nguon: HUONG_DDK,
    },
    loiPhu: {
      cau: {
        vi: 'Nghề nào cũng có cái khó của nghề đó, kêu than nhiều thì tổ nghề quở. Phải biết trân trọng thì mới được phù hộ.',
        en: 'Every craft has its own hardship. Complain too much and the craft’s ancestors will scold you. You must cherish it to be blessed.',
      },
      nguon: HUONG_DDK,
    },
    tieuDeDoi: { vi: 'Một đời bên bó hương', en: 'A lifetime beside the incense' },
    moc: [
      {
        nhan: { vi: 'Chín tuổi', en: 'Aged nine' },
        noiDung: {
          vi: 'Ông ngoại buôn trầm trong làng, thấy cháu lanh tay nên dạy từng công đoạn: se hương, trộn bột, phơi sao cho thơm bền mà không gãy.',
          en: 'Her grandfather traded agarwood in the village. Seeing her quick hands, he taught her each step: rolling, mixing the powder, drying the sticks so they stay fragrant and unbroken.',
        },
        nguon: HUONG_DDK,
      },
      {
        nhan: { vi: '1996', en: '1996' },
        noiDung: {
          vi: 'Mệ dựng quán hương nhỏ bên đường làng, là một trong ba người đầu tiên của làng đem nghề ra giới thiệu với du khách.',
          en: 'She set up a small roadside stall, one of the first three villagers to show the craft to visitors.',
        },
        nguon: HUONG_DDK,
      },
      {
        nhan: { vi: '2012', en: '2012' },
        noiDung: {
          vi: 'Sau một lần đưa bạn đi khám ở Bệnh viện Trung ương Huế, mệ bắt đầu giúp những bệnh nhân ung thư nghèo.',
          en: 'After taking a friend to Hue Central Hospital, she began helping poor cancer patients.',
        },
        nguon: HUONG_DDK,
      },
      {
        nhan: { vi: '2022', en: '2022' },
        noiDung: {
          vi: 'Hội Liên hiệp Phụ nữ tỉnh Thừa Thiên Huế tuyên dương mệ là “Phụ nữ tiêu biểu vì cộng đồng”.',
          en: 'The Thua Thien Hue Women’s Union honoured her as an “Outstanding Woman for the Community”.',
        },
        nguon: HUONG_DDK_2,
      },
    ],
    tieuDeXem: { vi: 'Ghé quán mệ', en: 'Visit her stall' },
    xem: [
      {
        anh: '/huongthuyxuan-img/bao-huong-thuy-xuan-8.webp',
        ten: { vi: "Hương xanh dương", en: "Blue incense" },
        noiDung: { vi: "Màu mệ vui nhất khi làm ra được. Nhiều người học theo mà không sao ra đúng sắc ấy.", en: "The colour she is happiest to have made. Many have tried to copy it and never matched the shade." },
        nguon: HUONG_DDK,
      },
      {
        anh: '/huongthuyxuan-img/bao-huong-thuy-xuan-2.webp',
        ten: { vi: "Lời mời bên đường", en: "A call from the roadside" },
        noiDung: { vi: "“Con ơi… vô nghỉ chân đi, mua hàng cho mệ cũng được, không mua cũng vui.”", en: "“Come in and rest your feet, child. Buy something if you like; if not, I am happy all the same.”" },
        nguon: HUONG_DDK,
      },
      {
        anh: '/huongthuyxuan-img/bao-huong-thuy-xuan-4.webp',
        ten: { vi: "Mệ chỉ tận tay", en: "She will show you how" },
        noiDung: { vi: "Mệ không giấu nghề, ai muốn học cũng sẵn lòng chỉ.", en: "She keeps no secrets and gladly teaches anyone who wants to learn." },
        nguon: HUONG_DDK,
      },
    ],
    hinh: '/ban-do/thuyxuan.webp',
    // Cắt từ file ghi âm 15 phút ở quán mệ Tuyết; phụ đề viết theo tiếng phổ thông, sát nghĩa.
    tieuDeNghe: { vi: 'Nghe mệ kể', en: 'Hear her story' },
    loiKe: [
      {
        tieuDe: { vi: 'Bảy màu chân nhang', en: 'Seven colours of incense' },
        src: '/voice/lang-huong-1-vi.mp3',
        dai: 31.7,
        phuDe: [
          { tu: 0, den: 5.5, chu: { vi: 'Công đoạn đầu tiên là nhuộm chân nhang.', en: 'The first step is dyeing the incense sticks.' } },
          { tu: 5.6, den: 10.5, chu: { vi: 'Ưa màu nào thì nhúng màu đó:', en: 'Dip them in whichever colour you like:' } },
          { tu: 10.6, den: 18.3, chu: { vi: 'vàng, xanh, đỏ, tím, cam, đủ bảy màu.', en: 'yellow, blue, red, purple, orange, seven colours in all.' } },
          { tu: 18.4, den: 23.7, chu: { vi: 'Xong rồi đến nhồi bột, công đoạn thứ ba là se nhang.', en: 'Then you knead the powder, and the third step is rolling the incense.' } },
          { tu: 23.8, den: 27.4, chu: { vi: 'Thứ tư là xòe nhang thành những bông để đem phơi.', en: 'Fourth, you fan the bundles out like flowers and set them to dry.' } },
          { tu: 27.5, den: 31.7, chu: { vi: 'Ngày xưa, nhang phơi dọc theo đường đi, những bông nhang rất đẹp.', en: 'In the old days they were dried all along the road, beautiful flowers of incense.' } },
        ],
      },
      {
        tieuDe: { vi: 'Đang nắng chợt mưa', en: 'Sun, then sudden rain' },
        src: '/voice/lang-huong-2-vi.mp3',
        dai: 42.4,
        phuDe: [
          { tu: 0.1, den: 6.4, chu: { vi: 'Làm nhang, cái khổ duy nhất là thời tiết.', en: 'In making incense, the only hardship is the weather.' } },
          { tu: 6.5, den: 10, chu: { vi: 'Trời đang nắng mà đám mây ở đâu kéo tới,', en: 'The sun is shining, then clouds roll in from nowhere,' } },
          { tu: 10.1, den: 15.1, chu: { vi: 'mệ phải kêu ầm lên: “Ui con ơi!”', en: 'and I have to shout: “Oh, children!”' } },
          { tu: 15.2, den: 19, chu: { vi: 'Có nắng là phải đem phơi, vì ai biết được thời tiết ngày mai.', en: 'When there is sun we must dry it, for who knows tomorrow’s weather?' } },
          { tu: 19.1, den: 26.6, chu: { vi: 'Lỡ trời mưa hoài thì lấy gì làm nhang, lấy nhang đâu mà bán.', en: 'If it keeps raining, how can we make incense, and what would we sell?' } },
          { tu: 26.7, den: 35.4, chu: { vi: 'Đang mưa chợt nắng thì hơi đất bốc lên, hỏng hết đôi chân người làm nhang.', en: 'When sun follows rain, heat rises from the ground and ruins an incense maker’s feet.' } },
          { tu: 35.5, den: 42.4, chu: { vi: 'Đó là cái khổ duy nhất: đang nắng chợt mưa, đang mưa chợt nắng.', en: 'That is the only hardship: sun then sudden rain, rain then sudden sun.' } },
        ],
      },
      {
        tieuDe: { vi: 'Đừng bước qua nhang', en: 'Never step over the incense' },
        src: '/voice/lang-huong-3-vi.mp3',
        dai: 52.1,
        phuDe: [
          { tu: 0, den: 6.2, chu: { vi: 'Có lần, một người phụ nữ Tây tình cờ bước ngang qua nhang để chụp ảnh, rồi bước ngược lại.', en: 'Once, by chance, a Western woman stepped over the incense to take a photo, then stepped back again.' } },
          { tu: 6.3, den: 10.2, chu: { vi: 'Mệ không nói một lời, nhưng lòng mệ nặng trĩu.', en: 'I did not say a word, but my heart was heavy.' } },
          { tu: 10.3, den: 17.3, chu: { vi: 'Người hướng dẫn nhìn mặt mệ là biết, liền nói: “Mệ ơi, để đó cho con.”', en: 'The guide saw my face and knew. He said: “Leave it to me.”' } },
          { tu: 17.4, den: 27.2, chu: { vi: 'Bà ấy chỉ vô ý thôi, vì không biết phong tục, tập quán của mình.', en: 'She meant no harm. She simply did not know our customs.' } },
          { tu: 27.3, den: 31.2, chu: { vi: 'Anh hướng dẫn đến nói nhỏ với bà.', en: 'The guide went and explained to her quietly.' } },
          { tu: 31.3, den: 35.9, chu: { vi: 'Bà liền gom hết số nhang mình đã bước qua.', en: 'Then she gathered up all the incense she had stepped over.' } },
          { tu: 36, den: 40.2, chu: { vi: 'Bà hỏi người hướng dẫn: “Bao nhiêu để tôi xin trả?”', en: 'She asked the guide: “How much is it? I would like to pay.”' } },
          { tu: 40.3, den: 49.4, chu: { vi: 'Hồi đó một ký hương trầm là năm trăm ngàn. Bà trả mệ thành một triệu, mệ vẫn còn nhớ.', en: 'A kilo of agarwood incense was five hundred thousand dong then. She paid me a million. I still remember it.' } },
          { tu: 49.5, den: 52.1, chu: { vi: 'Cho nên với nhang, mình phải luôn kính cẩn.', en: 'So with incense, we must always be respectful.' } },
        ],
      },
      {
        tieuDe: { vi: 'Nghề nhang có mất không?', en: 'Will the craft disappear?' },
        src: '/voice/lang-huong-4-vi.mp3',
        dai: 28.9,
        phuDe: [
          { tu: 0.1, den: 3.5, chu: { vi: 'Làm sao mà thất truyền được. Trước tiên là vì cuộc sống.', en: 'How could it be lost? First of all, it is our living.' } },
          { tu: 3.6, den: 5.1, chu: { vi: 'Cha truyền con nối.', en: 'It passes from parent to child.' } },
          { tu: 5.2, den: 14.4, chu: { vi: 'Con có chọn nghề khác thì vẫn làm nhang, vì lúc rảnh lại về làm giúp cha.', en: 'Even children who choose other work still make incense, coming home to help when they are free.' } },
          { tu: 14.5, den: 18.2, chu: { vi: 'Con nào mà không thương cha, thương mẹ.', en: 'What child does not love their father and mother?' } },
          { tu: 18.3, den: 23.5, chu: { vi: 'Đi làm về thì nhồi giúp mẹ cục bột,', en: 'After work they knead a little powder for their mother,' } },
          { tu: 23.6, den: 28.9, chu: { vi: 'mẹ nấu cơm nấu nước cho ăn, có mệt chi đâu.', en: 'she cooks for them, and it is no trouble at all.' } },
        ],
      },
    ],
  },

  'thanh-tien-paper-flower': {
    vaiTro: { vi: 'Nghệ nhân hoa giấy Thanh Tiên', en: 'Paper flower artisan of Thanh Tien' },
    gioiThieu: {
      vi: 'Hơn 45 năm làm hoa giấy. Nhiều nhà chỉ làm vào dịp Tết, còn ông mở cửa quanh năm cho các bạn trẻ đến làm thử.',
      en: 'More than 45 years of making paper flowers. Many households only work before Tet; he keeps his door open all year for young people to try.',
    },
    loiChinh: {
      cau: {
        vi: 'Giờ trong làng chắc phải 80% bỏ nghề rồi, chỉ còn khoảng 20% còn làm.',
        en: 'By now about 80% of the village must have left the craft. Only around 20% still do it.',
      },
      nguon: HOA_QT,
    },
    loiPhu: {
      cau: {
        vi: 'Làm hoa giấy 1 năm chỉ bán được trong nửa tháng thì lấy gì mà sống. Để sống, chúng tôi phải tìm công việc khác làm thêm.',
        en: 'If a year of paper flowers only sells for half a month, what do you live on? To get by, we have to find other work as well.',
      },
      nguon: HOA_SGGP,
    },
    tieuDeDoi: { vi: 'Người ở lại với hoa giấy', en: 'The one who stayed with paper flowers' },
    moc: [
      {
        nhan: { vi: 'Nghề cha ông', en: 'A family craft' },
        noiDung: {
          vi: 'Ông giữ nghề vì đó là truyền thống cha ông để lại, dù làm hoa không đem về bao nhiêu tiền.',
          en: 'He keeps going because the craft was handed down by his forefathers, though it brings in little money.',
        },
        nguon: HOA_SGGP,
      },
      {
        nhan: { vi: '7.000 bông', en: '7,000 blooms' },
        noiDung: {
          vi: 'Là số hoa một người thợ lành nghề làm được trong cả năm. Gặp mùa mưa, tre ẩm mốc là coi như bỏ.',
          en: 'That is what one skilled maker can finish in a year. In the rainy season, mouldy bamboo has to be thrown away.',
        },
        nguon: HOA_ND,
      },
      {
        nhan: { vi: '“Người đơm hoa giấy”', en: '“Người đơm hoa giấy”' },
        noiDung: {
          vi: 'Triển lãm ở Thành phố Hồ Chí Minh giới thiệu hoa giấy do chính tay ông làm.',
          en: 'An exhibition in Ho Chi Minh City presented paper flowers made by his own hands.',
        },
        nguon: HOA_DBND,
      },
      {
        nhan: { vi: 'Bây giờ', en: 'Today' },
        noiDung: {
          vi: 'Từ chỗ “bán không có ai mua”, có lúc nhà ông “làm không đủ bán”. Đơn hàng đến từ Hà Nội, Đà Nẵng, Thành phố Hồ Chí Minh.',
          en: 'Once “nobody would buy”; now there are times his family “cannot make enough”. Orders come from Hanoi, Da Nang and Ho Chi Minh City.',
        },
        nguon: HOA_SGGP,
      },
    ],
    tieuDeXem: { vi: 'Ghé nhà ông', en: 'Visit his house' },
    xem: [
      {
        anh: '/hoagiaythanhtien-img/bao-hoa-giay-10.webp',
        ten: { vi: "Bắt đầu từ cây tre", en: "It starts with bamboo" },
        noiDung: { vi: "Chọn tre, chẻ tăm, nhuộm màu, đục cánh. Xong từng ấy việc mới tới lúc ghép hoa.", en: "Choosing bamboo, splitting it, dyeing, punching petals. Only then does the flower come together." },
        nguon: HOA_ND,
      },
      {
        anh: '/hoagiaythanhtien-img/bao-hoa-giay-2.webp',
        ten: { vi: "Loài hoa khó làm", en: "The difficult ones" },
        noiDung: { vi: "Có loại như hướng dương phải xếp bằng tay, buộc vào thân tre rồi dán từng mặt tán.", en: "Some, like the sunflower, are folded by hand, tied to a bamboo stem and glued layer by layer." },
        nguon: HOA_ND,
      },
      {
        anh: '/hoagiaythanhtien-img/bao-hoa-giay-13.webp',
        ten: { vi: "Cửa mở quanh năm", en: "Open all year" },
        noiDung: { vi: "Không cần đợi đến Tết, các bạn trẻ ghé lúc nào cũng có thể làm thử.", en: "No need to wait for Tet; young visitors can come and try at any time of year." },
        nguon: HOA_QT,
      },
    ],
    hinh: '/ban-do/thanhtien.webp',
  },
};
