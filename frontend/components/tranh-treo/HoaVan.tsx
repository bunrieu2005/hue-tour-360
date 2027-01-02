import type { Van } from '@/data/tranh-lang';

/** Hoa văn chìm, lấy màu chữ (currentColor) của khung chứa: sóng vảy cá, hoa rắc, khói hương, tia nắng, đường đi */
export default function HoaVan({ van, className }: { van: Van; className?: string }) {
  return (
    <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
      {van === 'vay' && Array.from({ length: 45 }, (_, i) => {
        const hang = Math.floor(i / 9);
        const x = (i % 9) * 52 + (hang % 2 ? 26 : 0) - 10;
        const y = 290 + hang * 27;
        return <path key={i} d={`M${x - 26} ${y}A26 26 0 0 1 ${x + 26} ${y}M${x - 16} ${y}A16 16 0 0 1 ${x + 16} ${y}M${x - 6} ${y}A6 6 0 0 1 ${x + 6} ${y}`} />;
      })}
      {van === 'hoa' && [[40, 150], [360, 196], [200, 138], [30, 300], [372, 330], [120, 214], [292, 120], [210, 372], [96, 384], [320, 384]].map(([x, y], i) => (
        <g key={x + y} transform={`translate(${x} ${y}) rotate(${i * 23}) scale(${0.8 + (i % 3) * 0.2})`}>
          {[0, 72, 144, 216, 288].map((a) => <path key={a} d="M0 -5C-13 -12 -10 -28 0 -28C10 -28 13 -12 0 -5Z" transform={`rotate(${a})`} />)}
          <circle r="4" />
        </g>
      ))}
      {van === 'khoi' && [30, 112, 196, 280, 362].map((x, i) => (
        <path key={x} d={`M${x} 410C${x - 40} 350 ${x + 44} 320 ${x + 6} 262C${x - 26} 214 ${x + 40} 192 ${x + 14} ${150 - (i % 2) * 26}c-10 -24 -38 -12 -28 8c8 14 24 4 18 -8`} />
      ))}
      {van === 'tia' && Array.from({ length: 24 }, (_, i) => (
        <path key={i} d={i % 2 ? 'M0 -150L0 -330' : 'M-7 -150L-15 -400L15 -400L7 -150Z'} fill={i % 2 ? 'none' : 'currentColor'} transform={`translate(200 290) rotate(${i * 15})`} />
      ))}
      {van === 'duong' && [170, 250, 330].map((y, i) => (
        <path key={y} strokeWidth="6" strokeDasharray="18 16" d={`M-20 ${y}C80 ${y - 60} 130 ${y + 60} 210 ${y}S350 ${y - 50} 430 ${y + 10 * i}`} />
      ))}
    </svg>
  );
}
