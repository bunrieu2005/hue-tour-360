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
  if (!village || !book) return { title: "HueCraft" };

  const title = `${book.artisan.name} – ${village.name.vi} | HueCraft`;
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
