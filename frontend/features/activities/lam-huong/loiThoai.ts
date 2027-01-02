/**
 * LỜI MỆ trong trò lăn hương Thủy Xuân. Sửa chữ ở đây, không cần đụng tới phần khác.
 *   chao : lời chào, lần đầu chơi mới tự hiện
 *   buoc : sáu câu, theo thứ tự nhuộm chân, chọn vị, nhào bột, lăn hương, phơi nắng, làm xong
 *   nhac : năm câu nhắc khi khách đứng yên một lúc
 * Nhân vật vẽ và gọi tên chung chung. Chỉ đổi `ten` thành tên nghệ nhân thật khi họ đã đồng ý và duyệt lời thoại.
 *
 * Nguồn các bước: vnexpress.net 4037977 (tăm tre, vị hương), baophapluat.vn post269898 (nhúng chân hương nhiều lần trong
 * nước màu nóng, mỗi nhà một công thức, nhào tới khi dẻo quánh, phơi nắng), thanhtra.com.vn 1/2020 (keo vỏ bời lời, lăn nhẹ
 * mà chắc tay, thiếu nắng thì mốc); ván và bàn lăn theo ảnh HueCraft chụp tại làng (bao-huong-thuy-xuan-6).
 */
import type { Lang, LoiThoai } from '../khung/KhungTro';

export const LOI: Record<Lang, LoiThoai> = {
  vi: {
    ten: 'Mệ làm hương',
    ngheLai: 'Nghe mệ chào lại',
    tiep: 'Tiếp đi mệ',
    chao: [
      'Con tới chơi đó à? Vô đây với mệ, ngồi cho mát đã.',
      'Bữa ni mệ chỉ con làm một bó hương Thủy Xuân, từ cái tăm tre cho tới khi đem phơi nắng.',
      'Năm bước thôi con. Làm hương thì đừng vội, tay thong thả là đẹp. Mình làm hí?',
    ],
    buoc: [
      'Con chọn màu rồi nhúng chân tăm vô chậu. Nước nóng thì màu mới tươi, nhúng ba lần nghe con.',
      'Trong khay có bột trầm rồi. Con chọn thêm ba vị mình thích, mỗi nhà một công thức mà.',
      'Mệ đổ thêm nước với keo vỏ bời lời rồi đó. Con nhào cho tới khi bột dẻo quánh lại.',
      'Chừ tới bước khó nhất. Con đẩy bàn lăn tới lui, nhẹ mà chắc tay, cho bột ôm đều cái tăm.',
      'Hương mới lăn phải phơi đủ nắng, không là mốc. Con kéo cho bó hương xòe ra hứng nắng hí.',
      'Coi tề, bó hương nở như bông hoa! Con khéo tay lắm. Bữa mô tới làng, mệ chỉ con lăn cây hương thiệt.',
    ],
    nhac: [
      'Con giữ bó tăm rồi kéo xuống chậu, hoặc chạm một cái cũng nhúng được.',
      'Con chạm vô chén mô cũng được, đủ ba vị là xong.',
      'Con giữ tay rồi xoay tròn trong khay, bột sẽ dẻo dần.',
      'Con giữ bàn lăn rồi kéo qua kéo lại, bột sẽ chạy dài ra.',
      'Con giữ tay rồi kéo ngang qua bó hương, nó xòe ra liền.',
    ],
  },
  en: {
    ten: 'Incense maker',
    ngheLai: 'Hear the welcome again',
    tiep: 'Next',
    chao: [
      'You’ve come to visit? Come in, dear, and sit in the shade with me.',
      'Today I’ll show you how to make a bundle of Thuy Xuan incense, from bamboo sticks to drying in the sun.',
      'Only five steps. Never rush incense, dear; slow hands make it beautiful. Shall we?',
    ],
    buoc: [
      'Pick a colour and dip the feet of the sticks. Hot water keeps the colour bright. Three dips, dear.',
      'There’s agarwood powder in the tray. Add any three ingredients you like. Every family has its own recipe.',
      'I’ve added water and glue from boi loi bark. Knead it until it turns thick and sticky.',
      'Now the hardest part. Push the paddle back and forth, light but firm, so the dough wraps the stick evenly.',
      'Fresh incense needs plenty of sun or it turns mouldy. Drag to fan the bundle out to the light.',
      'Look at that, it opened like a flower! You have good hands. Come to the village and I’ll teach you to roll a real one.',
    ],
    nhac: [
      'Hold the bundle and pull it down into the bowl. A single tap works too.',
      'Tap any bowl you like. Three will do.',
      'Hold and move in circles inside the tray. The powder will slowly come together.',
      'Hold the paddle and slide it side to side. The dough will stretch along the stick.',
      'Hold and drag sideways across the bundle. It will fan right out.',
    ],
  },
};
