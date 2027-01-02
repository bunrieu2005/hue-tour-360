import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { ProgressProvider } from "@/context/ProgressContext";
import { Toaster } from "sonner";
import Script from "next/script";
import {
    Alex_Brush,
    Be_Vietnam_Pro,
    Cormorant_Garamond,
    Lora,
    Playfair_Display,
    Merriweather,
    Patrick_Hand,
    Protest_Revolution,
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

// Tiêu đề trang chủ: nét cọ khô như in từ ván khắc
const netCo = Protest_Revolution({
    subsets: ["latin", "vietnamese"],
    weight: "400",
    variable: "--font-co",
    display: "swap",
});

// Menu và câu mô tả trang chủ: chữ viết tay
const vietTay = Patrick_Hand({
    subsets: ["latin", "vietnamese"],
    weight: "400",
    variable: "--font-tay",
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

const SITE_URL = "https://huecraft.vn";
const SITE_TITLE = "HueCraft – Khám phá làng nghề Huế qua tour 360°";
const SITE_DESCRIPTION =
    "Khám phá làng nghề Huế truyền thống: tranh làng Sình, hoa giấy Thanh Tiên, hương Thủy Xuân, nón lá, gốm Phước Tích, dệt Zèng A Lưới – qua tour thực tế ảo 360° và câu chuyện nghệ nhân.";

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: SITE_TITLE,
        template: "%s | HueCraft",
    },
    description: SITE_DESCRIPTION,
    keywords: [
        "làng nghề Huế",
        "làng nghề truyền thống Huế",
        "du lịch làng nghề Huế",
        "tour 360 Huế",
        "tranh làng Sình",
        "hoa giấy Thanh Tiên",
        "làng hương Thủy Xuân",
        "nón lá Huế",
        "gốm Phước Tích",
        "dệt Zèng A Lưới",
    ],
    applicationName: "HueCraft",
    openGraph: {
        type: "website",
        url: SITE_URL,
        siteName: "HueCraft",
        locale: "vi_VN",
        title: SITE_TITLE,
        description: SITE_DESCRIPTION,
    },
    robots: { index: true, follow: true },
};

// Dữ liệu cấu trúc (schema.org) giúp Google hiểu trang về du lịch làng nghề Huế
const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            url: SITE_URL,
            name: "HueCraft",
            alternateName: "HueCraft – Làng nghề Huế",
            description: SITE_DESCRIPTION,
            inLanguage: "vi-VN",
        },
        {
            "@type": "TouristDestination",
            "@id": `${SITE_URL}/#destination`,
            name: "Làng nghề truyền thống Huế",
            description: SITE_DESCRIPTION,
            url: SITE_URL,
            touristType: ["Du lịch văn hóa", "Du lịch làng nghề"],
            containedInPlace: { "@type": "City", name: "Huế", addressCountry: "VN" },
        },
    ],
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="vi">
        <body className={`${cormorantGaramond.variable} ${alexBrush.variable} ${backToBlack.variable} ${netCo.variable} ${vietTay.variable} ${playfairDisplay.variable} ${lora.variable} ${merriweather.variable} ${beVietnamPro.variable} ${GeistSans.variable} ${GeistSerif.variable} ${conten.variable} bg-[#0E0602] text-white antialiased`}>
        <LanguageProvider>
            <ProgressProvider>
                {/* Nội dung các trang */}
                {children}

                <Toaster position="top-right" richColors />
            </ProgressProvider>
        </LanguageProvider>

        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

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