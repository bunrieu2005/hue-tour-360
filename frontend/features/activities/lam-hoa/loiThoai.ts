/**
 * LỜI CHÚ THỢ trong trò làm hoa giấy Thanh Tiên. Sửa chữ ở đây, không cần đụng tới phần khác.
 *   chao : lời chào, lần đầu chơi mới tự hiện
 *   buoc : sáu câu, theo thứ tự nhuộm cuống, đục cánh, tạo nếp, xâu hoa, buộc cành, làm xong
 *   nhac : năm câu nhắc khi khách đứng yên một lúc
 * Nhân vật vẽ và gọi tên chung chung. Chỉ đổi `ten` thành tên nghệ nhân thật khi họ đã đồng ý và duyệt lời thoại.
 *
 * Nguồn các bước: vietnamnews.vn 1764315 (chẻ tre, nhuộm cuống, đục cánh trên khuôn gỗ, tạo nếp nhăn bằng dụng cụ gỗ,
 * cành 3 bông lớn + 5 bông nhỏ), nhandan.vn post969492, vnexpress.net 2185587; cách xâu cánh vào cuống đã có sẵn nhụy
 * theo ảnh HueCraft chụp tại làng (bao-hoa-giay-8, -9, -10).
 */
import type { Lang, LoiThoai } from '../khung/KhungTro';

export const LOI: Record<Lang, LoiThoai> = {
  vi: {
    ten: 'Chú thợ hoa giấy',
    ngheLai: 'Nghe chú chào lại',
    tiep: 'Tiếp đi chú',
    chao: [
      'Chào con! Vô hiên ngồi với chú, hoa ở đây nở quanh năm mà không cần tưới.',
      'Bữa ni chú chỉ con làm một cành hoa giấy Thanh Tiên, từ cọng tre cho tới khi buộc thành cành.',
      'Có năm bước, việc mô cũng nhẹ, chỉ cần khéo tay. Mình làm hí?',
    ],
    buoc: [
      'Tre chẻ nhỏ, phơi khô rồi đó. Con kéo bó tre nhúng xuống chậu cho cuống xanh lên.',
      'Chừ đục cánh. Con chọn màu giấy, rồi chạm vô tờ giấy trên thớt để đục. Mình cần ba lớp cánh.',
      'Cánh còn phẳng lì. Con cầm que gỗ vuốt lên từng cánh cho có gân, có nếp như hoa thiệt.',
      'Cuống có sẵn nhụy rồi. Con xâu lớp nhỏ trước, lớp lớn sau, chạm vô từng lớp là được.',
      'Hoa đẹp rồi! Chừ buộc thành cành: ba bông lớn ở giữa, năm bông nhỏ chung quanh.',
      'Rứa là xong một cành! Ba bông lớn là tam cương, năm bông nhỏ là ngũ thường. Bữa mô về làng làm cành thiệt hí.',
    ],
    nhac: [
      'Con giữ bó tre rồi kéo xuống chậu, hoặc chạm một cái cũng nhúng được.',
      'Cứ chạm vô tờ giấy, ba nhát là ra một lớp cánh.',
      'Con giữ tay rồi rê que qua hết các cánh, cánh mô chưa có gân thì vuốt thêm.',
      'Lớp đang nhấp nhô là lớp cần xâu, con chạm vô đó.',
      'Chỗ vòng nét đứt là chỗ còn trống, con chạm vô để gắn hoa.',
    ],
  },
  en: {
    ten: 'Flower maker',
    ngheLai: 'Hear the welcome again',
    tiep: 'Next',
    chao: [
      'Hello! Come and sit on the porch with me. Flowers bloom here all year and never need watering.',
      'Today I’ll show you how to make a Thanh Tien paper branch, from a strip of bamboo to the finished spray.',
      'There are five steps, all of them light work for careful hands. Shall we?',
    ],
    buoc: [
      'The bamboo is split and dried. Pull the bundle down into the bowl to dye the stems green.',
      'Now the petals. Pick a paper colour, then tap the sheet on the block to chisel it. We need three layers.',
      'They’re still flat. Stroke each petal with the wooden stick to give it veins and folds, like a real flower.',
      'The stem already has its stamens. Thread the smallest layer first and the largest last. Just tap each one.',
      'Lovely! Now tie the branch: three large blossoms in the middle, five small ones around them.',
      'Your branch is done! Three large blossoms for the three bonds, five small ones for the five virtues. Come and make a real one some day.',
    ],
    nhac: [
      'Hold the bundle and pull it down into the bowl. A single tap works too.',
      'Keep tapping the sheet. Three strikes cut one layer.',
      'Hold and sweep the stick across every petal. Go back over any without veins.',
      'The layer that’s bobbing is the next one. Tap it.',
      'Dashed circles are empty places. Tap one to add a blossom.',
    ],
  },
};
