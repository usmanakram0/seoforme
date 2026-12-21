import type { Metadata } from "next";
import { Funnel_Display, Funnel_Sans, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

const funnelSans = Funnel_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-funnel-sans",
});

const funnelDisplay = Funnel_Display({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-funnel-display",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["200", "400", "600", "700"],
  variable: "--gos-inter",
});

export const metadata: Metadata = {
  title: "AI SEO For Me | AI SEO Software for Local Businesses",
  description:
    "AI SEO software that gets local service businesses found on Google, Maps and AI search, then books jobs and collects reviews.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${funnelSans.variable} ${funnelDisplay.variable} ${geistMono.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
