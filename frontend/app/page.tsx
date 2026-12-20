import type { Metadata } from "next";
import LanguageSelection from "@/features/landingpage/LanguageSelection";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <LanguageSelection />
    </>
  );
}