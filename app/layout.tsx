import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";

import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "HireMind AI — Rekrut Lebih Cerdas dengan AI",
  description:
    "HireMind membantu tim HR menganalisis CV, melakukan wawancara berbasis AI, dan mengidentifikasi kandidat terbaik lebih cepat. Kurangi waktu rekrutmen dan tingkatkan kualitas perekrutan.",
  keywords: [
    "rekrutmen AI",
    "teknologi HR",
    "screening kandidat",
    "wawancara AI",
    "otomasi perekrutan",
    "HR SaaS Indonesia",
  ],
  openGraph: {
    title: "HireMind AI — Rekrut Lebih Cerdas dengan AI",
    description:
      "Berhenti buang waktu menyaring kandidat yang salah. HireMind mengotomatiskan analisis CV dan wawancara berbasis AI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={inter.variable} suppressHydrationWarning>
      <body className="font-sans bg-background text-foreground antialiased">
        <ThemeProvider>
          {children}
        </ThemeProvider>
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
