import { Suspense } from "react";

import Home from "@/features/landingpage/Home";

export default function HomePage() {
  return (
    <Suspense fallback={null}>
      <Home />
    </Suspense>
  );
}