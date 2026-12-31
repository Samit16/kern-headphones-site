import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { PRODUCT_ASSETS } from "@/lib/constants/product";

export function Hero() {
  return (
    <section
      id="hero"
      data-chapter="hero"
      className="relative min-h-[96svh] w-full overflow-hidden flex flex-col justify-between pt-20 pb-10 md:pt-24 md:pb-12"
    >
      {/* Dramatic radial studio spotlight behind center hardware */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(36, 70, 83, 0.56) 0%, rgba(16, 47, 56, 0.34) 38%, rgba(6, 14, 18, 0.94) 74%)",
        }}
      />

      {/* Full-bleed monumental display type sliced by enlarged 3/4 hardware centerpiece */}
      <div className="relative flex-1 flex items-center justify-center py-6 md:py-4">
        <div
          aria-hidden="true"
          data-hero-bg-type
          className="pointer-events-none select-none absolute inset-x-0 flex flex-col items-center justify-center text-center z-0 overflow-hidden"
        >
          <span className="font-display font-extrabold uppercase bg-gradient-to-b from-[#EEF4F6]/36 to-[#EEF4F6]/14 bg-clip-text text-transparent text-[clamp(5.8rem,17.5vw,20.5rem)] leading-[0.82] tracking-[-0.055em] whitespace-nowrap">
            PURE
          </span>
          <span className="font-display font-extrabold uppercase bg-gradient-to-b from-[#EEF4F6]/38 to-[#EEF4F6]/16 bg-clip-text text-transparent text-[clamp(5.8rem,17.5vw,20.5rem)] leading-[0.82] tracking-[-0.055em] whitespace-nowrap">
            SIGNAL
          </span>
        </div>

        {/* Enlarged unboxed hardware slot (~12% larger) */}
        <div
          data-hero-product
          className="relative z-20 h-[60vh] sm:h-[66vh] lg:h-[72vh] max-h-[760px] aspect-square will-change-transform"
        >
          <Image
            src={PRODUCT_ASSETS.heroThreeQuarter}
            alt="KERN 01 three-quarter studio render with specular rim lighting"
            fill
            priority
            sizes="(max-width: 768px) 90vw, 700px"
            className="object-contain select-none drop-shadow-[0_32px_64px_rgba(2,6,8,0.88)]"
          />
        </div>
      </div>

      {/* Balanced 3-zone bottom anchor bar aligned to unified grid rails */}
      <div className="kern-container relative z-20 grid grid-cols-1 lg:grid-cols-12 items-end gap-6 pt-4">
        {/* Left: Crisp 2-line manifesto */}
        <div data-hero-copy className="lg:col-span-5">
          <h1 className="font-display font-extrabold uppercase text-[#EEF4F6] text-[clamp(1.75rem,3.1vw,2.75rem)] leading-[0.95] tracking-[-0.04em]">
            <span data-hero-line className="block pb-[0.06em]">
              SILENCE × SIGNAL.
            </span>
          </h1>
          <p
            data-hero-sub
            className="mt-2.5 text-[15px] md:text-[16px] text-[#D6E0E2]/82 max-w-md leading-[1.55]"
          >
            Machined 6061-T6 acoustic architecture built for reference isolation.
          </p>
        </div>

        {/* Center: Compact scroll/spec stamp */}
        <div
          data-hero-id
          className="hidden lg:flex lg:col-span-3 justify-center pb-2"
        >
          <span className="kern-mono-tag text-[11px] text-[#A2B2B6]/80 whitespace-nowrap">
            ↓ SCROLL — 01 / 06
          </span>
        </div>

        {/* Right: Larger grounded pill CTAs */}
        <div className="lg:col-span-4 flex flex-wrap items-center lg:justify-end gap-4">
          <a
            href="#expression"
            className="inline-flex items-center gap-2 rounded-full bg-[#EEF4F6] text-[#060E12] min-h-[46px] px-7 text-[12px] font-bold uppercase tracking-[0.12em] hover:bg-[#D6E0E2] hover:translate-y-[-1px] transition-[background-color,transform] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEF4F6]"
          >
            <span>RESERVE — $490</span>
            <ArrowDownRight className="w-4 h-4" />
          </a>

          <a
            href="#bento-specs"
            data-hero-scroll
            className="kern-glass inline-flex items-center rounded-full min-h-[46px] px-6 font-mono-tech text-[12px] tracking-[0.1em] uppercase text-[#EEF4F6] hover:border-[#EEF4F6]/45 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEF4F6]"
          >
            SPECS
          </a>
        </div>
      </div>
    </section>
  );
}
