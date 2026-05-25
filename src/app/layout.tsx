import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "EnglishHub — Platform Belajar Bahasa Inggris #1 untuk Pelajar Indonesia",
    template: "%s | EnglishHub",
  },
  description:
    "Platform belajar bahasa Inggris terlengkap untuk pelajar Indonesia. Tanya jawab, terjemahan, konsultasi tutor, latihan speaking, dan komunitas belajar. Dari beginner hingga advanced.",
  keywords: [
    "belajar bahasa inggris",
    "english learning",
    "terjemahan",
    "tutor bahasa inggris",
    "TOEFL",
    "IELTS",
    "grammar",
    "speaking practice",
    "pelajar indonesia",
  ],
  authors: [{ name: "EnglishHub" }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://englishhub.id",
    siteName: "EnglishHub",
    title: "EnglishHub — Platform Belajar Bahasa Inggris #1 untuk Pelajar Indonesia",
    description:
      "Platform belajar bahasa Inggris terlengkap untuk pelajar Indonesia. Tanya jawab, terjemahan, konsultasi tutor, dan komunitas belajar.",
  },
  twitter: {
    card: "summary_large_image",
    title: "EnglishHub — Belajar Bahasa Inggris untuk Pelajar Indonesia",
    description:
      "Tanya jawab, terjemahan, konsultasi tutor, latihan speaking, dan komunitas belajar bahasa Inggris.",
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
    <html lang="id" className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
