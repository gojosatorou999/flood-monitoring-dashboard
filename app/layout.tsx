import type { Metadata } from "next";
import { Instrument_Serif, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-instrument-serif",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "FloodGuard — Climate Risk Intelligence Platform",
  description:
    "God-tier climate-risk intelligence for India's 726 districts. Real-time telemetry, AI-driven alerts, and regulatory compliance across TCFD, CSRD, BRSR, and RBI frameworks.",
  keywords: [
    "flood risk",
    "climate intelligence",
    "India districts",
    "CWC monitoring",
    "TCFD compliance",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${dmSans.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-canvas text-fg-primary">{children}</body>
    </html>
  );
}
