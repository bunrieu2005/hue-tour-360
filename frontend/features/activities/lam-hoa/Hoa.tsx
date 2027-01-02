import { MUC } from '../khung/SanKhau';

/** số cánh của mỗi lớp */
export const CANH = 8;

export const canhD = (r: number) => `M0 0C${-r * 0.3} ${-r * 0.3} ${-r * 0.44} ${-r * 0.82} ${-r * 0.13} ${-r * 0.97}Q0 ${-r * 0.88} ${r * 0.13} ${-r * 0.97}C${r * 0.44} ${-r * 0.82} ${r * 0.3} ${-r * 0.3} 0 0Z`;

/** Một lớp cánh nhìn từ trên xuống. nep[i] = cánh thứ i đã có gân. */
export function LopCanh({ r, mau, nep }: { r: number; mau: string; nep: boolean[] | true }) {
  // lớp càng nhỏ nét càng mảnh, không thì mực lấn hết màu giấy
  const net = Math.min(3.4, 0.9 + r * 0.034);
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {Array.from({ length: CANH }, (_, i) => {
        const co = nep === true || nep[i];
        return (
          <g key={i} transform={`rotate(${(i * 360) / CANH})`}>
            <path d={canhD(r)} fill={mau} stroke={MUC} strokeWidth={net} />
            {co && (
              <>
                <path d={`M0 ${-r * 0.82}C${r * 0.34} ${-r * 0.74} ${r * 0.24} ${-r * 0.36} 0 ${-r * 0.1}Z`} fill={MUC} opacity="0.13" />
                <path d={`M0 ${-r * 0.3}L0 ${-r * 0.8}M${-r * 0.09} ${-r * 0.44}L${-r * 0.16} ${-r * 0.74}M${r * 0.09} ${-r * 0.44}L${r * 0.16} ${-r * 0.74}`} fill="none" stroke={MUC} strokeWidth={net * 0.55} opacity="0.7" />
              </>
            )}
          </g>
        );
      })}
      <circle r={r * 0.07} fill={MUC} />
    </g>
  );
}

/** Nhụy giấy vàng cắt tua */
export function Nhuy({ r }: { r: number }) {
  return (
    <g strokeLinecap="round">
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M0 0L0 ${-r}`} transform={`rotate(${i * 30})`} stroke={MUC} strokeWidth={r * 0.14 + 2} />)}
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M0 0L0 ${-r}`} transform={`rotate(${i * 30})`} stroke="#f3cf5a" strokeWidth={r * 0.1 + 0.8} />)}
      <circle r={r * 0.36} fill="#e9b23a" stroke={MUC} strokeWidth={r * 0.06 + 0.9} />
    </g>
  );
}

/** Bông hoa đủ ba lớp: mau = [lớp lớn, lớp vừa, lớp nhỏ] */
export function BongHoa({ r, mau }: { r: number; mau: string[] }) {
  return (
    <g>
      {[1, 0.77, 0.54].map((k, i) => <g key={k} transform={`rotate(${i * 22.5})`}><LopCanh r={r * k} mau={mau[i]} nep /></g>)}
      <Nhuy r={r * 0.24} />
    </g>
  );
}
