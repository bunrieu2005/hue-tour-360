'use client';

import { useCallback, useState } from 'react';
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
import { MAP_PATH } from '@/features/village-map/mapData';
import FooterHueCraft from '@/features/landingpage/footer/FooterHueCraft';
import pageStyles from '@/features/village-page/VillagePage.module.css';
import ExperienceTab from './ExperienceTab';
import BookingModal from './BookingModal';
import ItineraryModal from './ItineraryModal';

const COPY = {
  vi: {
    back: 'Về bản đồ',
    notFound: 'Không tìm thấy làng nghề',
    quiz: 'Làm bài kiểm tra',
    done: 'Hoạt động hoàn thành!',
    quizHint: 'Bạn đã sẵn sàng làm bài kiểm tra để nhận phần thưởng',
    age: (n: number) => `${n} tuổi`,
  },
  en: {
    back: 'Back to map',
    notFound: 'Village not found',
    quiz: 'Take Quiz',
    done: 'Activity complete!',
    quizHint: 'You are ready to take the quiz for your reward',
    age: (n: number) => `age ${n}`,
  },
};

export default function VillageTour() {
  const params = useParams<{ villageId?: string }>() ?? {};
  const villageId = Array.isArray(params.villageId) ? params.villageId[0] : (params.villageId ?? '');
  const router = useRouter();
  const { language } = useLanguage();
  const { completedVillages } = useProgress();

  const [currentStep, setCurrentStep] = useState(0);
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

        {/* 3. Cuốn sách câu chuyện */}
        <StoryBook village={village} lang={lang} />

        {/* 4. Trải nghiệm */}
        <ExperienceBlock
          village={village}
          lang={lang}
          hasVR360={Boolean(book.hasVR360)}
          activityDone={isActivityDone}
          onItinerary={() => setIsItineraryOpen(true)}
          onBooking={openBooking}
          activity={
            <ExperienceTab
              village={village}
              villageId={villageId}
              lang={lang}
              copy={copy}
              currentStep={currentStep}
              setCurrentStep={setCurrentStep}
              isActivityDone={isActivityDone}
              sceneColor="#68432C"
            />
          }
        />

        {/* 5. Đóng dấu "Đã ghé", về bản đồ hoặc sang làng kế bên */}
        <MapReturn villageId={village.id} lang={lang} />
      </main>

      <FooterHueCraft language={language} />

      <ItineraryModal open={isItineraryOpen} lang={lang} onClose={closeItinerary} onBook={openBooking} />
      <BookingModal open={isBookingOpen} lang={lang} village={village} onClose={closeBooking} />
    </div>
  );
}
