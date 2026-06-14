import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { LayoutWrapper } from "@/components/layout/layout-wrapper";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://geloof.ua"),
  title: {
    default: "Geloof Nail Studio | Преміальний манікюр в Одесі",
    template: "%s | Geloof Nail Studio",
  },
  description:
    "Люксова нейл-студія в Одесі. Манікюр, педикюр, нейл-арт, гель-нарощування та віртуальна примірка. Запишіться онлайн.",
  keywords: [
    "nail salon Odesa",
    "manicure Odesa",
    "gel nails Ukraine",
    "luxury nail studio",
    "Geloof",
    "нейл-арт Одеса",
    "манікюр Одеса",
  ],
  authors: [{ name: "Geloof Nail Studio" }],
  openGraph: {
    type: "website",
    locale: "uk_UA",
    alternateLocale: "en_US",
    url: "/",
    siteName: "Geloof Nail Studio",
    title: "Geloof Nail Studio | Преміальний манікюр в Одесі",
    description: "Розкішний нейл-арт у серці Одеси. Запишіться онлайн сьогодні.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Geloof Nail Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Geloof Nail Studio",
    description: "Преміальний манікюр в Одесі, Україна",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="min-h-screen flex flex-col">
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}
