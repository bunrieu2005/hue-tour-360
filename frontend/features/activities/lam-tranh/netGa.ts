/**
 * NÉT TRANH GÀ LÀNG SÌNH – dùng chung cho trò làm tranh và cho scripts/ve-ban-do.mjs (vẽ mộc bản).
 * Mỗi vùng là một mảng tô được; thứ tự trong mảng = thứ tự vẽ (dưới → trên).
 */
export type MauId = 'do' | 'vang' | 'xanh' | 'tim' | 'cam';
export interface VungTo { id: string; d: string; ten: { vi: string; en: string }; mau: MauId; /** chỉ là nét (chân gà) */ net?: boolean }

/** khung nhìn của tờ tranh */
export const KHUNG = { x: 72, y: 50, w: 232, h: 262 };
export const MAT = { x: 138, y: 124 };

export const VUNG: VungTo[] = [
  { id: 'troi', mau: 'do', ten: { vi: 'Mặt trời', en: 'Sun' }, d: 'M196 84C206 84 212 91 212 99C212 108 205 114 196 114C187 114 180 107 180 99C180 91 187 84 196 84Z' },
  { id: 'co', mau: 'xanh', ten: { vi: 'Bãi cỏ', en: 'Grass' }, d: 'M98 274C120 262 146 276 176 267C208 259 244 273 278 264L278 289L98 289Z' },
  { id: 'duoi1', mau: 'xanh', ten: { vi: 'Lông đuôi trên', en: 'Upper tail' }, d: 'M222 156C220 118 234 90 264 84C258 108 254 132 240 162Z' },
  { id: 'duoi2', mau: 'do', ten: { vi: 'Lông đuôi giữa', en: 'Middle tail' }, d: 'M230 162C240 130 256 114 276 116C271 140 258 158 244 176Z' },
  { id: 'duoi3', mau: 'tim', ten: { vi: 'Lông đuôi dưới', en: 'Lower tail' }, d: 'M236 174C250 154 264 148 278 152C275 174 260 188 242 192Z' },
  { id: 'mao', mau: 'do', ten: { vi: 'Mào gà', en: 'Comb' }, d: 'M124 112C118 92 128 86 135 94C138 80 150 82 150 92C160 84 169 96 161 112Z' },
  { id: 'mo', mau: 'cam', ten: { vi: 'Mỏ gà', en: 'Beak' }, d: 'M123 117L97 130L123 140Z' },
  { id: 'chan', mau: 'cam', net: true, ten: { vi: 'Chân gà', en: 'Legs' }, d: 'M165 232L160 264M160 264L144 270M160 264L172 271M194 232L196 264M196 264L182 271M196 264L210 269' },
  { id: 'than', mau: 'vang', ten: { vi: 'Thân gà', en: 'Body' }, d: 'M120 150C112 128 122 106 142 104C160 102 168 116 168 132C172 152 190 158 214 152C238 147 247 170 240 196C231 226 202 242 172 236C142 230 124 206 128 178C129 166 124 160 120 150Z' },
  { id: 'yem', mau: 'do', ten: { vi: 'Yếm gà', en: 'Wattle' }, d: 'M121 139C107 150 112 165 122 165C134 163 134 149 131 140Z' },
  { id: 'canh', mau: 'cam', ten: { vi: 'Cánh gà', en: 'Wing' }, d: 'M156 174C178 156 216 162 226 186C210 212 178 219 158 205C149 196 149 183 156 174Z' },
];

/** nét khắc thêm, không tô */
export const NET_PHU = [
  'M170 180C184 173 203 176 213 187M167 192C181 187 197 190 206 198M172 203C181 200 190 201 197 205',
  'M144 152C150 148 157 149 161 154M137 166C144 162 151 164 155 169M134 180C138 177 143 177 146 180',
  'M239 146C242 126 248 108 256 96M246 158C252 142 260 130 269 124M248 178C257 168 265 161 272 159',
  'M196 74L196 79M172 99L177 99M215 99L220 99M179 82L183 86M213 82L209 86',
  'M116 281l5 -6l4 6M150 284l5 -6l4 6M222 280l5 -6l4 6M252 282l5 -6l4 6',
];
export const VIEN_KHUNG = 'M88 66L288 64L290 296L86 298Z';
