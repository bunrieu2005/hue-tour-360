import type { Metadata } from "next";

import VillageMap from "@/features/village-map/VillageMap";

export const metadata: Metadata = {
  title: { absolute: "Làng nghề Huế – 6 làng nghề truyền thống qua tour 360° | HueCraft" },
  alternates: { canonical: "/home" },
};

export default function HomePage() {
  return <VillageMap />;
}
