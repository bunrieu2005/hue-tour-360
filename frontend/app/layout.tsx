import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { ProgressProvider } from "@/context/ProgressContext";
import { Toaster } from "sonner";
import ChatBox from "@/components/AITourGuide/ChatBox";
import {
    Alex_Brush,
    Be_Vietnam_Pro,
    Cormorant_Garamond,
    Lora,
    Playfair_Display,
} from "next/font/google";
import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import { GeistSerif } from "geist/font/serif/variable";

const cormorantGaramond = Cormorant_Garamond({
    subsets: ["latin"],
    weight: ["400", "600", "700"],
    variable: "--font-cormorant-garamond",
    display: "swap",
});

const alexBrush = Alex_Brush({
    subsets: ["latin", "vietnamese"],
    weight: "400",
    variable: "--font-alex-brush",
    display: "swap",
});

const backToBlack = localFont({
    src: "./fonts/DL-Back-to-Black.ttf",
    weight: "400",
    variable: "--font-script",
    display: "swap",
});

const lienxo = localFont({
    src: "./fonts/font-lienxo.ttf",
    weight: "400",
    variable: "--font-lienxo",
    display: "swap",
});

const playfairDisplay = Playfair_Display({
    subsets: ["latin", "vietnamese"],
    weight: ["700", "800", "900"],
    variable: "--font-playfair-display",
    display: "swap",
});

const lora = Lora({
    subsets: ["latin", "vietnamese"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-lora",
    display: "swap",
});

const beVietnamPro = Be_Vietnam_Pro({
    subsets: ["latin", "vietnamese"],
    weight: ["500", "600", "700"],
    variable: "--font-be-vietnam-pro",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Tour Huế 360° - Di Sản & Làng Nghề Cố Đô",
    description: "Trải nghiệm thực tế ảo và khám phá văn hóa làng nghề xứ Huế",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="vi">
        <body className={`${cormorantGaramond.variable} ${alexBrush.variable} ${backToBlack.variable} ${lienxo.variable} ${playfairDisplay.variable} ${lora.variable} ${beVietnamPro.variable} ${GeistSans.variable} ${GeistSerif.variable} bg-[#0E0602] text-white antialiased`}>
        <LanguageProvider>
            <ProgressProvider>
                {/* Nội dung các trang */}
                {children}

                {/* 🔥 ĐẶT CHATBOX Ở ĐÂY ĐỂ NÓ NỔI GÓC DƯỚI BÊN PHẢI MỌI TRANG */}
                <div className="fixed bottom-6 right-6 z-50 w-80 sm:w-96 shadow-2xl">
                    <ChatBox />
                </div>

                <Toaster position="top-right" richColors />
            </ProgressProvider>
        </LanguageProvider>
        </body>
        </html>
    );
}