import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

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
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
