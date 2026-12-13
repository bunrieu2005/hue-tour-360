import { Cormorant_Garamond, Lora, Playfair_Display } from 'next/font/google';

/**
 * Font riêng cho "Heritage Editorial Book".
 * Chỉ gắn vào phần tử gốc của cuốn sách (qua biến CSS), không ảnh hưởng trang khác.
 * Có subset tiếng Việt và kiểu nghiêng cho trích dẫn.
 */
export const bookDisplay = Playfair_Display({
  subsets: ['latin', 'vietnamese'],
  weight: ['500', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--book-display',
  display: 'swap',
});

export const bookSerif = Cormorant_Garamond({
  subsets: ['latin', 'vietnamese'],
  weight: ['500', '600'],
  style: ['normal', 'italic'],
  variable: '--book-serif',
  display: 'swap',
});

export const bookBody = Lora({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--book-body',
  display: 'swap',
});

export const bookFontVariables = `${bookDisplay.variable} ${bookSerif.variable} ${bookBody.variable}`;
