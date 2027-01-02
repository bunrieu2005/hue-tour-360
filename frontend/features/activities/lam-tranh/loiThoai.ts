/**
 * LỜI CHÚ PHƯỚC trong trò làm tranh. Sửa chữ ở đây, không cần đụng tới phần khác.
 *   chao : lời chào, lần đầu chơi mới tự hiện; thêm bớt câu thoải mái
 *   buoc : sáu câu, theo thứ tự quét mực, đặt giấy, xoa giấy, tô màu, điểm nhãn, làm xong
 *   nhac : năm câu nhắc khi khách đứng yên một lúc, theo thứ tự năm bước
 * Nhân vật là nghệ nhân Kỳ Hữu Phước (đội HueCraft báo đã được đồng ý, 02/01/2027). Đổi lời thì nhờ chú xem lại.
 */
import type { Lang, LoiThoai } from '../khung/KhungTro';

export const LOI: Record<Lang, LoiThoai> = {
  vi: {
    ten: 'Chú Phước',
    ngheLai: 'Nghe chú chào lại',
    tiep: 'Tiếp đi chú',
    chao: [
      'Chào con, vô đây ngồi chơi! Chú là Phước, làm tranh ở làng Sình.',
      'Bữa ni chú chỉ con in một tờ tranh gà, đúng kiểu làng mình vẫn làm.',
      'Có năm bước thôi, cứ thong thả mà làm. Mình bắt đầu hí?',
    ],
    buoc: [
      'Con giữ chổi rồi kéo đều trên bản gỗ. Sót chỗ mô là nét tranh đứt chỗ nớ.',
      'Mực đều rồi đó! Chừ lấy một tờ giấy dó, đặt cho ngay lên bản gỗ.',
      'Khéo hí! Con giữ tay rồi xoa nhẹ khắp tờ giấy cho nét bám mực.',
      'Nét in rõ rồi! Con chọn một chén màu, rồi chạm vô từng phần của con gà.',
      'Còn bước cuối, gọi là điểm nhãn. Con chạm vô mắt gà đi.',
      'Có đôi mắt là tờ tranh như có hồn rồi đó. Con làm đẹp lắm! Bữa mô rảnh về làng, chú chỉ con in tờ tranh thiệt hí.',
    ],
    nhac: [
      'Con ấn giữ trên bản gỗ rồi kéo qua kéo lại, mực sẽ theo tay con.',
      'Xấp giấy nằm bên phải tề, con chạm vô đó là được.',
      'Cứ giữ tay mà xoa từ trên xuống dưới, chỗ mô trắng thì xoa thêm.',
      'Màu mô cũng được, con thích chi tô nấy. Mỗi tờ tranh mỗi khác mới hay.',
      'Mắt gà có vòng đỏ nhấp nháy đó, con chạm vô là xong.',
    ],
  },
  en: {
    ten: 'Mr. Phuoc',
    ngheLai: 'Hear the welcome again',
    tiep: 'Next',
    chao: [
      'Hello there, come and sit down! I’m Phuoc, and I make prints here in Sinh village.',
      'Today I’ll show you how to print a rooster, just the way our village does it.',
      'There are only five steps, so take your time. Shall we begin?',
    ],
    buoc: [
      'Hold the brush and sweep it evenly over the block. Any spot you miss leaves a gap in the line.',
      'Nice and even! Now take a sheet of do paper and lay it straight on the block.',
      'Well done! Hold and rub gently all over the paper so it picks up the ink.',
      'What clear lines! Choose a bowl of colour, then tap each part of the rooster.',
      'One last step: dotting the eye. Go ahead, tap the rooster’s eye.',
      'With its eye in place, the picture comes alive. Lovely work! Come and visit us one day, and I’ll help you print a real one.',
    ],
    nhac: [
      'Press and hold on the block, then drag back and forth. The ink follows your hand.',
      'The stack of paper is on the right. Just tap it.',
      'Keep holding and rub from top to bottom. Go over any white patches again.',
      'Any colour will do, so pick what you like. No two prints should look the same.',
      'See the red ring around the eye? Tap it and you’re done.',
    ],
  },
};
