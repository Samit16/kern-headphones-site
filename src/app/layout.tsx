import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/motion/SmoothScroll";

const display = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "KERN SYS_01 · Closed-Back Wireless ANC Monitor",
  description:
    "Closed-back wireless ANC monitor with a 40 mm beryllium-coated driver, 265 g milled alloy chassis, wired 20 Hz–40 kHz response, up to 45 dB hybrid ANC, up to 48 hours wireless playback with ANC off or standard, and 192 kHz / 24-bit wired USB-C audio. Core specifications are provisional pending lab verification.",
};

export const viewport: Viewport = {
  themeColor: "#060E12",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${inter.variable} ${mono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#060E12] text-[#EEF4F6]">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
