import type { Metadata } from "next";
import VillageTour from "@/features/tour/VillageTour";
import { villages } from "@/data/villages";
import { getVillageEditorial } from "@/data/editorial";

interface VillagePageProps {
  params: Promise<{ villageId: string }>;
}

export async function generateMetadata({ params }: VillagePageProps): Promise<Metadata> {
  const { villageId } = await params;
  const village = villages.find((v) => v.id === villageId);
  const book = getVillageEditorial(villageId);
  if (!village || !book) return { title: { absolute: "HueCraft" } };

  // Tên làng đứng đầu + cụm "làng nghề Huế" để khớp từ khóa tìm kiếm; " | HueCraft" do template ở layout thêm vào
  const title = `${village.name.vi} – Làng nghề Huế | ${book.artisan.name}`;
  const description = village.description.vi;
  const image = book.artisan.portrait?.src;

  return {
    title,
    description,
    alternates: { canonical: `/village/${villageId}` },
    openGraph: {
      title,
      description,
      type: "article",
      locale: "vi_VN",
      images: image ? [{ url: image, alt: `${book.artisan.name} – ${village.name.vi}` }] : undefined,
    },
  };
}

export default function VillagePage() {
  return <VillageTour />;
}
