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
  title: "KERN 01 — Precision Acoustic Architecture",
  description:
    "Flagship over-ear acoustic hardware. Machined 6061-T6 aluminium, 40mm beryllium-coated drivers, -45dB adaptive isolation.",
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
        {/* Analog cinema film-grain overlay (2.8% opacity) */}
        <svg
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-40 h-full w-full opacity-[0.03]"
        >
          <filter id="kern-film-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.82"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#kern-film-grain)" />
        </svg>

        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
