import StreetViewClientWrapper from '@/features/map/StreetViewClientWrapper';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Bản đồ 360° làng nghề Huế',
  description: 'Trải nghiệm khám phá các góc làng nghề Cố đô Huế bằng chế độ xem phố 360 độ tương tác.',
  alternates: { canonical: '/map' },
};

export default function MapPage() {
  return <StreetViewClientWrapper />;
}
