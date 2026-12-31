import Image from "next/image";
import { ASSET_MANIFEST } from "@/data/assets";

export function Hero() {
  return (
    <section
      id="hero"
      data-chapter="hero"
      className="relative min-h-[100svh] w-full overflow-hidden flex flex-col justify-between pt-[72px]"
    >
      {/* z-0: Deep slate-teal studio background + centered-right radial atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 56% 52% at 54% 48%, rgba(110, 155, 168, 0.14) 0%, transparent 70%), linear-gradient(180deg, #09181D 0%, #071417 55%, #050E11 100%)",
        }}
      />

      {/* z-0: Subtle film grain overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(239, 245, 246, 0.5) 0.5px, transparent 0.5px)",
          backgroundSize: "4px 4px",
        }}
      />

      {/* Centerpiece Layer Stack (z-10 wordmark / z-20 headphones / z-30 glass bubbles) */}
      <div className="relative flex-1 w-full flex items-center justify-center px-4 md:px-10 py-4">
        <div className="relative w-full max-w-[1440px] flex items-center justify-center min-h-[420px] sm:min-h-[480px] lg:min-h-[560px]">
          {/* z-10: Giant Monumental Extended KERN Wordmark (behind product) */}
          <div
            aria-hidden="true"
            data-hero-bg-type
            className="pointer-events-none select-none absolute inset-x-0 flex items-center justify-center z-10 -translate-y-[6%]"
          >
            <h1 className="font-display font-black uppercase text-[clamp(4.6rem,16.5vw,18.5rem)] leading-[0.82] tracking-[-0.04em] bg-clip-text text-transparent origin-center scale-x-[1.18] whitespace-nowrap"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, #EFF5F6 0%, #9AB0B6 62%, rgba(111, 135, 142, 0.75) 100%)",
              }}
            >
              KERN
            </h1>
          </div>

          {/* z-20: Isolated Gunmetal Headphone Mockup (dead-center, ambient float) */}
          <div
            data-hero-product
            className="relative z-20 flex items-center justify-center will-change-transform"
          >
            <Image
              src={ASSET_MANIFEST.hero.currentSrc}
              alt="KERN 01 Obsidian Slate over-ear reference headphones"
              width={1317}
              height={1194}
              priority
              sizes="(max-width: 768px) 75vw, 660px"
              className="kern-float-headphone w-[75vw] max-w-[360px] sm:w-auto sm:max-w-none sm:h-[56vh] sm:min-h-[380px] sm:max-h-[600px] object-contain select-none drop-shadow-[0_32px_64px_rgba(0,0,0,0.65)]"
            />
          </div>

          {/* z-30: 3-Bubble Liquid-Glass Cluster (overlapping right flank & N edge) */}
          <div
            data-hero-bubbles
            aria-hidden="true"
            className="pointer-events-none select-none absolute right-[2%] sm:right-[4%] md:right-[6%] lg:right-[8%] bottom-[12%] sm:bottom-[10%] lg:bottom-[11%] z-30 will-change-transform"
          >
            <Image
              src={ASSET_MANIFEST.heroBubbles.currentSrc}
              alt=""
              width={2304}
              height={1728}
              priority
              sizes="(max-width: 768px) 160px, (max-width: 1024px) 290px, 340px"
              className="kern-float-bubbles w-[150px] sm:w-[220px] md:w-[290px] lg:w-[340px] h-auto object-contain mix-blend-screen"
            />
          </div>
        </div>
      </div>

      {/* z-40: Technical Micro-Labels & Corner Anchors */}
      <div
        data-hero-copy
        className="relative z-40 w-full px-6 md:px-10 pb-7 md:pb-9 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
      >
        <div className="max-w-[280px]">
          <p className="text-[12px] leading-relaxed text-[#9DB1B6]">
            Precision-machined acoustic architecture crafted for uncolored
            reference monitoring and sustained listening.
          </p>
          <p className="mt-2 font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[#8DA2A8]">
            {"SYS_01 // OPEN-BACK REFERENCE MONITOR"}
          </p>
        </div>

        <p
          data-hero-id
          className="font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[#8DA2A8] sm:text-right"
        >
          20HZ — 40KHZ &nbsp;•&nbsp; 50MM BERYLLIUM
        </p>
      </div>
    </section>
  );
}
