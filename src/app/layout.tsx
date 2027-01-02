import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SmoothScroll } from "@/components/motion/SmoothScroll";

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
      className="h-full"
    >
      <body className="min-h-full flex flex-col bg-[#060E12] text-[#EEF4F6]">
        <svg
          aria-hidden="true"
          focusable="false"
          style={{
            position: "absolute",
            width: 0,
            height: 0,
            pointerEvents: "none",
          }}
        >
          <defs>
            <filter id="kern-liquid-glass" colorInterpolationFilters="sRGB">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.012"
                numOctaves="1"
                seed="7"
                result="glass-noise"
              />
              <feGaussianBlur
                in="glass-noise"
                stdDeviation="3"
                result="soft-noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="soft-noise"
                scale="4"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
