/**
 * 10 biểu tượng cho section "Vì sao chọn HueCraft".
 * SVG vẽ tay, 2 tông màu đồng bộ với vòng xoay: xanh lá + đỏ đất (+ vàng nhấn).
 */
import type { ReactElement, SVGProps } from 'react';

const G = '#2f5d34'; // xanh lá
const G2 = '#24492a'; // xanh đậm
const R = '#b5452f'; // đỏ đất
const Y = '#c9a24a'; // vàng
const W = '#fff';

type IconProps = SVGProps<SVGSVGElement>;

function Svg({ children, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" {...props}>
      {children}
    </svg>
  );
}

/** 1. Nón lá kèm bong bóng thoại và sóng âm */
export function IconNonKeChuyen(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M5 40 L26 17 L47 40 Z" fill={R} />
      <g stroke={W} strokeOpacity=".45" strokeWidth="1.2">
        <path d="M26 17 L13 40" />
        <path d="M26 17 L20 40" />
        <path d="M26 17 L32 40" />
        <path d="M26 17 L39 40" />
      </g>
      <ellipse cx="26" cy="40.5" rx="22" ry="2.6" fill={R} />
      <path d="M12 43 Q26 56 40 43" stroke={G} strokeWidth="3.2" strokeLinecap="round" />
      <path d="M42 6 h16 a4 4 0 0 1 4 4 v9 a4 4 0 0 1 -4 4 h-8 l-6 5 v-5 h-2 a4 4 0 0 1 -4 -4 v-9 a4 4 0 0 1 4 -4z" fill={G} />
      <g fill={W}>
        <rect x="43" y="12.5" width="2.2" height="4" rx="1.1" />
        <rect x="47" y="9.5" width="2.2" height="10" rx="1.1" />
        <rect x="51" y="11.5" width="2.2" height="6" rx="1.1" />
        <rect x="55" y="10.5" width="2.2" height="8" rx="1.1" />
      </g>
    </Svg>
  );
}

/** 2. Mũi tên tròn 360° bao quanh con mắt */
export function Icon360(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M32 6 A26 26 0 1 1 9.5 19" stroke={R} strokeWidth="3.6" strokeLinecap="round" />
      <path d="M11.5 13.5 L13 24 L4.5 20.5 Z" fill={R} />
      <path d="M13 32 Q32 15 51 32 Q32 49 13 32 Z" fill={G} />
      <circle cx="32" cy="32" r="7.5" fill={W} />
      <circle cx="32" cy="32" r="3.8" fill={R} />
    </Svg>
  );
}

/** 3. Quyển sách mở kèm dấu tích */
export function IconSachNguon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M5 18 Q18 13 31 19 V52 Q18 46 5 51 Z" fill={G} />
      <path d="M33 19 Q46 13 59 18 V51 Q46 46 33 52 Z" fill={G2} />
      <g stroke={W} strokeOpacity=".5" strokeWidth="1.5" strokeLinecap="round">
        <path d="M10 25 Q18 22 26 26" />
        <path d="M10 31 Q18 28 26 32" />
        <path d="M10 37 Q18 34 26 38" />
        <path d="M38 26 Q46 22 54 25" />
      </g>
      <circle cx="49" cy="45" r="11" fill={R} stroke="#f3ede2" strokeWidth="2.5" />
      <path d="M43.5 45 l3.8 3.8 L54.5 41" stroke={W} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

/** 4. Ghim bản đồ trên tấm bản đồ gấp, đường uốn lượn */
export function IconBanDo(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M5 24 L21 18 L42 24 L59 18 V50 L42 56 L21 50 L5 56 Z" fill={G} />
      <path d="M21 18 V50 M42 24 V56" stroke={W} strokeOpacity=".3" strokeWidth="1.5" />
      <path d="M10 49 Q18 38 27 45 T44 38" stroke={W} strokeWidth="2.2" strokeDasharray="3 3" strokeLinecap="round" />
      <path d="M45 3 a11 11 0 0 1 11 11 c0 9 -11 19 -11 19 s-11 -10 -11 -19 a11 11 0 0 1 11 -11z" fill={R} />
      <circle cx="45" cy="14" r="4" fill={W} />
    </Svg>
  );
}

/** 5. Lịch kèm bàn tay cầm cọ */
export function IconDatLich(p: IconProps) {
  return (
    <Svg {...p}>
      <rect x="5" y="13" width="38" height="38" rx="4" fill={G} />
      <path d="M9 13 h30 a4 4 0 0 1 4 4 v6 H5 v-6 a4 4 0 0 1 4 -4z" fill={R} />
      <rect x="13" y="8" width="3.4" height="9" rx="1.7" fill={Y} />
      <rect x="31.6" y="8" width="3.4" height="9" rx="1.7" fill={Y} />
      <g fill={W} fillOpacity=".85">
        {[29, 36, 43].map((y) =>
          [11, 19, 27, 35].map((x) => <rect key={`${x}-${y}`} x={x} y={y} width="3.6" height="3.6" rx=".8" />)
        )}
      </g>
      <path d="M61 22 L44 48" stroke={Y} strokeWidth="4" strokeLinecap="round" />
      <path d="M44.5 47 l-5 10 l8.5 -6.5 z" fill={R} />
      <path d="M48 47 q-4 -6 1 -11 l5 -3 q5 -1 7 3 q1 4 -3 7 l-4 5 q-3 2 -6 -1z" fill={R} />
    </Svg>
  );
}

/** 6. Cây cọ và bản khắc gỗ */
export function IconThuLamNghe(p: IconProps) {
  return (
    <Svg {...p}>
      <rect x="5" y="25" width="38" height="31" rx="3" fill={G} />
      <rect x="9" y="29" width="30" height="23" rx="1.5" stroke={W} strokeOpacity=".35" strokeWidth="1.4" />
      <g fill={W} fillOpacity=".85">
        <path d="M24 49 q-7 -6 0 -16 q7 10 0 16z" />
        <path d="M23 49 q-9 0 -11 -9 q8 1 11 9z" />
        <path d="M25 49 q9 0 11 -9 q-8 1 -11 9z" />
      </g>
      <path d="M60 5 L40 28" stroke={Y} strokeWidth="5" strokeLinecap="round" />
      <path d="M43 24.5 l-4.5 5" stroke="#8a6d2f" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M38 30 q-7 2 -9 12 q9 -2 11 -10z" fill={R} />
    </Svg>
  );
}

/** 7. Hộp quà có đoá sen */
export function IconDoiQua(p: IconProps) {
  return (
    <Svg {...p}>
      <rect x="10" y="32" width="44" height="25" rx="2" fill={G} />
      <rect x="7" y="25" width="50" height="9" rx="2" fill={G2} />
      <rect x="29" y="25" width="6" height="32" fill={R} />
      <path d="M32 24 q-6 -9 0 -18 q6 9 0 18z" fill={R} />
      <path d="M31 24 q-11 -2 -14 -12 q10 1 14 12z" fill={R} fillOpacity=".85" />
      <path d="M33 24 q11 -2 14 -12 q-10 1 -14 12z" fill={R} fillOpacity=".85" />
    </Svg>
  );
}

/** 8. Quả địa cầu kèm hai bong bóng thoại */
export function IconDaNgonNgu(p: IconProps) {
  return (
    <Svg {...p}>
      <circle cx="25" cy="38" r="19" fill={G} />
      <g stroke={W} strokeOpacity=".5" strokeWidth="1.5">
        <ellipse cx="25" cy="38" rx="8" ry="19" />
        <path d="M6 38 H44 M9 28 H41 M9 48 H41" />
      </g>
      <path d="M38 4 h18 a4 4 0 0 1 4 4 v8 a4 4 0 0 1 -4 4 h-12 l-5 4 v-4 h-1 a4 4 0 0 1 -4 -4 v-8 a4 4 0 0 1 4 -4z" fill={R} />
      <path d="M40 10 h14 M40 15 h9" stroke={W} strokeWidth="2" strokeLinecap="round" />
      <path d="M49 25 h9 a3.5 3.5 0 0 1 3.5 3.5 v6 a3.5 3.5 0 0 1 -3.5 3.5 h-1 v4 l-5 -4 h-3 a3.5 3.5 0 0 1 -3.5 -3.5 v-6 a3.5 3.5 0 0 1 3.5 -3.5z" fill={Y} />
      <path d="M50 31.5 h8" stroke={W} strokeWidth="2" strokeLinecap="round" />
    </Svg>
  );
}

/** 9. Hai bàn tay nâng đoá sen */
export function IconGinGiuDiSan(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M32 43 q-8 -11 0 -27 q8 16 0 27z" fill={R} />
      <path d="M31 43 q-14 -3 -17 -17 q13 3 17 17z" fill={R} fillOpacity=".85" />
      <path d="M33 43 q14 -3 17 -17 q-13 3 -17 17z" fill={R} fillOpacity=".85" />
      <path d="M4 43 q11 -3 19 6 l9 2 l9 -2 q8 -9 19 -6 v7 q-11 0 -17 8 H21 q-6 -8 -17 -8z" fill={G} />
    </Svg>
  );
}

/** 10. Điện thoại và laptop cạnh nhau */
export function IconDaThietBi(p: IconProps) {
  return (
    <Svg {...p}>
      <rect x="16" y="12" width="42" height="28" rx="2.5" fill={G} />
      <rect x="19.5" y="15.5" width="35" height="21" rx="1" fill={W} fillOpacity=".22" />
      <path d="M10 42 h54 l-4 7 H14 z" fill={G2} />
      <rect x="3" y="24" width="18" height="33" rx="3.5" fill={R} stroke="#f3ede2" strokeWidth="2.5" />
      <rect x="6.5" y="29" width="11" height="21" rx="1" fill={W} fillOpacity=".35" />
      <circle cx="12" cy="53.5" r="1.4" fill={W} />
    </Svg>
  );
}

export type FeatureIcon = (p: IconProps) => ReactElement;
