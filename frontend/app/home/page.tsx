import { Suspense } from "react";
import type { Metadata } from "next";

import Home from "@/features/landingpage/Home";

export const metadata: Metadata = {
  title: { absolute: "Làng nghề Huế – 6 làng nghề truyền thống qua tour 360° | HueCraft" },
  alternates: { canonical: "/home" },
};

export default function HomePage() {
  return (
    <Suspense fallback={null}>
      <Home />
    </Suspense>
  );
}