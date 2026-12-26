import type { Metadata } from "next";
import {
  Inter,
  Montserrat,
  Noto_Naskh_Arabic,
  Noto_Sans_Malayalam,
} from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const notoSansMalayalam = Noto_Sans_Malayalam({
  subsets: ["malayalam"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-malayalam",
  display: "swap",
});

const notoNaskhArabic = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "INTROYAL Private Limited | Trade Intelligence for Smarter Global Deals",
  description:
    "INTROYAL Private Limited is a global trade technology company from Kerala, India, building AI-powered trade intelligence, Trade Passport™ readiness, and trusted B2B connections across India, GCC, and global markets.",
};
//
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${montserrat.variable} ${inter.variable} ${notoSansMalayalam.variable} ${notoNaskhArabic.variable}`}
    >
      <body className="min-h-screen bg-[#FFFFFF] text-[#0B1F3A] antialiased selection:bg-[#C9A227]/25 selection:text-[#0B1F3A]">
        {children}
      </body>
    </html>
  );
}
