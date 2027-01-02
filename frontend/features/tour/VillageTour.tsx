'use client';

import { useCallback, useState, type ComponentType } from 'react';
import dynamic from 'next/dynamic';
import { useParams, useRouter } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { useProgress } from '@/context/ProgressContext';
import Navbar from '@/components/Navbar';
import { villages } from '@/data/villages';
import { getVillageEditorial } from '@/data/editorial';
import { pick } from '@/features/editorial/i18n';
import ArtisanHero from '@/features/village-page/ArtisanHero';
import StoryBook from '@/features/village-page/StoryBook';
import ExperienceBlock from '@/features/village-page/ExperienceBlock';
import MapReturn from '@/features/village-map/MapReturn';
import { getMapVillage, MAP_PATH, MAP_VILLAGES } from '@/features/village-map/mapData';
import FooterHueCraft from '@/features/landingpage/footer/FooterHueCraft';
import pageStyles from '@/features/village-page/VillagePage.module.css';
import type { Village } from '@/data/villages';
import type { TroProps } from '@/features/activities/khung/KhungTro';
import BookingModal from './BookingModal';
import ItineraryModal from './ItineraryModal';

/** Trò làm thử của từng loại nghề; chỉ tải khi khách mở. */
const TRO: Partial<Record<Village['activity']['type'], ComponentType<TroProps>>> = {
  painting: dynamic(() => import('@/features/activities/PaintingActivity'), { ssr: false }),
  sequencing: dynamic(() => import('@/features/activities/FlowerActivity'), { ssr: false }),
  incense: dynamic(() => import('@/features/activities/IncenseActivity'), { ssr: false }),
};

const COPY = {
  vi: {
    back: 'Về bản đồ',
    notFound: 'Không tìm thấy làng nghề',
    age: (n: number) => `${n} tuổi`,
  },
  en: {
    back: 'Back to map',
    notFound: 'Village not found',
    age: (n: number) => `age ${n}`,
  },
};

export default function VillageTour() {
  const params = useParams<{ villageId?: string }>() ?? {};
  const villageId = Array.isArray(params.villageId) ? params.villageId[0] : (params.villageId ?? '');
  const router = useRouter();
  const { language } = useLanguage();
  const { completedVillages, markVillageComplete } = useProgress();

  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isItineraryOpen, setIsItineraryOpen] = useState(false);

  const openBooking = useCallback(() => setIsBookingOpen(true), []);
  const closeBooking = useCallback(() => setIsBookingOpen(false), []);
  const closeItinerary = useCallback(() => setIsItineraryOpen(false), []);

  const village = villages.find((v) => v.id === villageId);
  const book = village ? getVillageEditorial(village.id) : undefined;
  const lang: 'vi' | 'en' = language === 'en' || language === 'ja' ? 'en' : 'vi';
  const copy = COPY[lang];

  if (!village || !book) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F4EBDD] text-[#21150F]">
        <p className="text-xl">{copy.notFound}</p>
      </div>
    );
  }

  const Tro = TRO[village.activity.type];
  const isActivityDone = (completedVillages || []).includes(villageId);
  const artisanLine = [pick(book.artisan.title, language), book.artisan.name].filter(Boolean).join(' ');
  const navbarArtisan = book.artisan.age ? `${artisanLine} • ${copy.age(book.artisan.age)}` : artisanLine;

  return (
    <div className={`${pageStyles.page} relative min-h-screen`}>
      <Navbar
        variant="village"
        villageName={village.name[lang].normalize('NFC')}
        artisanName={navbarArtisan}
        backLabel={copy.back}
        onBack={() => router.push(`${MAP_PATH}?village=${village.id}`)}
      />

      <main>
        {/* 2. Nghệ nhân */}
        <ArtisanHero book={book} lang={lang} />

        {/* 3. Bước vào làng nghề: cuốn sổ câu chuyện + bốn trải nghiệm */}
        <ExperienceBlock
          village={village}
          lang={lang}
          book={<StoryBook village={village} lang={lang} />}
          hasVR360={Boolean(book.hasVR360)}
          activityDone={isActivityDone}
          onItinerary={() => setIsItineraryOpen(true)}
          onBooking={openBooking}
          activity={
            Tro
              ? (close) => (
                  <Tro
                    lang={lang}
                    onDone={() => markVillageComplete(villageId)}
                    onItinerary={() => {
                      close();
                      setIsItineraryOpen(true);
                    }}
                    onClose={close}
                  />
                )
              : undefined
          }
        />

        {/* 5. Đóng dấu "Đã ghé", về bản đồ hoặc sang làng kế bên */}
        <MapReturn villageId={village.id} lang={lang} />
      </main>

      <FooterHueCraft language={language} />

      <ItineraryModal open={isItineraryOpen} lang={lang} place={getMapVillage(village.id) ?? MAP_VILLAGES[0]} onClose={closeItinerary} onBook={openBooking} />
      <BookingModal open={isBookingOpen} lang={lang} village={village} onClose={closeBooking} />
    </div>
  );
}
