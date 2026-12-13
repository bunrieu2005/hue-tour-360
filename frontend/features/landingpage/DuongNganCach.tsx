/**
 * Đường gạch ngang ngăn cách giữa các section trang chủ.
 * Một nét vàng mảnh, đậm ở giữa và mờ dần ra hai mép.
 * Khoảng cách trên/dưới chỉnh qua prop `khoangCach`.
 */

interface DuongNganCachProps {
  /** 'lon' cho giữa các phần chính, 'nho' cho hai phần liền mạch */
  khoangCach?: 'lon' | 'nho';
}

export default function DuongNganCach({ khoangCach = 'lon' }: DuongNganCachProps) {
  const my = khoangCach === 'lon' ? 'my-16 sm:my-20' : 'my-10 sm:my-12';

  return (
    <div role="separator" aria-hidden="true" className={`${my} flex justify-center`}>
      <span className="h-px w-full max-w-3xl bg-gradient-to-r from-transparent via-amber-400/70 to-transparent" />
    </div>
  );
}
