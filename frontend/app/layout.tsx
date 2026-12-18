import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { ProgressProvider } from "@/context/ProgressContext";
import { Toaster } from "sonner";
import Script from "next/script";
import ChatBox from "@/components/AITourGuide/ChatBox";
import {
    Alex_Brush,
    Be_Vietnam_Pro,
    Cormorant_Garamond,
    Lora,
    Playfair_Display,
    Merriweather,
} from "next/font/google";
import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import { GeistSerif } from "geist/font/serif/variable";

// Local content font for Vietnamese body text
const conten = localFont({
    src: "./fonts/conten.otf",
    weight: "400",
    variable: "--font-conten",
    display: "swap",
});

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

// Newspaper-style reading font for article/content areas
const merriweather = Merriweather({
    subsets: ["latin", "vietnamese"],
    weight: ["300", "400", "700", "900"],
    variable: "--font-article",
    display: "swap",
});

const beVietnamPro = Be_Vietnam_Pro({
    subsets: ["latin", "vietnamese"],
    weight: ["500", "600", "700"],
    variable: "--font-be-vietnam-pro",
    display: "swap",
});

export const metadata: Metadata = {
    title: "HueCraft",
    description: "HueCraft đưa bạn khám phá các làng nghề truyền thống hơn 400 năm lịch sử tại Cố đô Huế qua trải nghiệm thực tế ảo 360° sống động.",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="vi">
        <body className={`${cormorantGaramond.variable} ${alexBrush.variable} ${backToBlack.variable} ${lienxo.variable} ${playfairDisplay.variable} ${lora.variable} ${merriweather.variable} ${beVietnamPro.variable} ${GeistSans.variable} ${GeistSerif.variable} ${conten.variable} bg-[#0E0602] text-white antialiased`}>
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

        {/* Google Analytics 4 */}
        <Script
            src="https://www.googletagmanager.com/gtag/js?id=G-Q1B2TTCJVW"
            strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
            {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', 'G-Q1B2TTCJVW');
            `}
        </Script>
        </body>
        </html>
    );
}