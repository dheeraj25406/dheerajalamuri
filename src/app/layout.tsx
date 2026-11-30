import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07080c",
};

export const metadata: Metadata = {
  title: "Dheeraj Alamuri | AI/ML & Systems Engineer",
  description:
    "Portfolio of Dheeraj Alamuri — AI/ML Engineer and SDE specializing in low-level LLM inference optimization, temporal memory systems, and autonomous reliability agents.",
  keywords: [
    "Dheeraj Alamuri",
    "AI Engineer",
    "Machine Learning Engineer",
    "Systems Engineer",
    "TurboKV",
    "Mnemos",
    "Wingman AI",
    "OpenCV",
    "Kornia",
  ],
  authors: [{ name: "Dheeraj Alamuri" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} dark`}>
      <body className="min-h-screen bg-[#07080c] text-slate-200 antialiased selection:bg-sky-500/20 selection:text-sky-200">
        {children}
      </body>
    </html>
  );
}
