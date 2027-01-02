import Image from "next/image";
import { ASSET_MANIFEST } from "@/data/assets";

export function Hero() {
  return (
    <section
      id="hero"
      data-chapter="hero"
      data-hero-reveal
      className="relative h-[100vh] h-[100svh] w-full overflow-hidden flex flex-col justify-between pt-[72px]"
    >
      {/* z-0: Deep slate-teal studio background + centered-right radial atmospheric glow */}
      <div
        aria-hidden="true"
        data-hero-stage
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 56% 52% at 54% 48%, rgba(110, 155, 168, 0.13) 0%, transparent 70%), linear-gradient(180deg, #09181D 0%, #071417 55%, #050E11 100%)",
        }}
      />

      {/* Centerpiece Layer Stack (z-10 wordmark / z-20 headphones / z-30 glass bubbles) */}
      <div className="relative flex-1 w-full flex items-center justify-center px-4 md:px-10 py-4">
        <div className="relative w-full max-w-[1440px] flex items-center justify-center min-h-[420px] sm:min-h-[480px] lg:min-h-[560px]">
          {/* z-10: Giant Monumental Extended KERN Wordmark (behind product) */}
          <div
            aria-hidden="true"
            data-hero-bg-type
            className="pointer-events-none select-none absolute inset-x-0 isolate overflow-visible flex max-w-full items-center justify-center z-10 -translate-y-[6%]"
          >
            <div
              aria-hidden="true"
              className="absolute inset-[-12%] -z-10 rounded-[50%] mix-blend-multiply"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 58%, rgba(7,20,23,0.38) 0%, transparent 58%)",
              }}
            />
            <h1 className="font-display font-bold uppercase text-[clamp(4.6rem,14.5vw,17.5rem)] leading-[1.0] tracking-[-0.03em] px-2 py-4 bg-clip-text text-transparent origin-center scale-x-[1.0] sm:scale-x-[1.48] whitespace-nowrap overflow-visible"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, #EFF5F6 0%, #9AB0B6 62%, #637A81 100%), linear-gradient(180deg in oklch, oklch(0.96 0.008 210) 0%, oklch(0.76 0.025 205) 62%, oklch(0.56 0.035 205) 100%)",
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
              alt="KERN SYS_01 closed-back wireless headphones in Obsidian Slate"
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
            className="pointer-events-none select-none absolute right-[2%] sm:right-[3.5%] md:right-[5%] lg:right-[7%] bottom-[16%] sm:bottom-[14%] lg:bottom-[15%] z-30 will-change-transform"
          >
            <Image
              src={ASSET_MANIFEST.heroBubbles.currentSrc}
              alt=""
              width={2304}
              height={1728}
              priority
              sizes="(max-width: 768px) 205px, (max-width: 1024px) 390px, 468px"
              className="kern-float-bubbles w-[205px] sm:w-[300px] md:w-[390px] lg:w-[468px] h-auto object-contain"
            />
          </div>
        </div>
      </div>

      {/* z-40: Technical Micro-Labels & Corner Anchors */}
      <div
        data-hero-copy
        className="relative z-40 w-full px-6 md:px-10 pb-4 flex flex-col md:flex-row md:items-end justify-between gap-3"
      >
        <div className="max-w-[340px]">
          <p className="text-[12px] leading-relaxed text-[#9DB1B6]">
            CNC-machined aluminum acoustic housings tuned for uncolored
            monitoring and long listening sessions.
          </p>
          <p
            data-hero-detail="model"
            className="mt-2 whitespace-nowrap font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[#8DA2A8]"
          >
            {"SYS_01 // CLOSED-BACK WIRELESS MONITOR"}
          </p>
          <a
            href="#configurator"
            data-hero-detail="cta"
            className="kern-liquid-glass mt-4 inline-flex min-h-11 items-center justify-center rounded-full px-5 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#EFF5F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFF5F6]"
          >
            CONFIGURE SYS_01
          </a>
        </div>

        <p
          data-hero-id
          data-hero-detail="spec"
          className="font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[#8DA2A8] sm:text-right"
        >
          20HZ–40KHZ · 40MM BERYLLIUM
        </p>
      </div>
    </section>
  );
}
