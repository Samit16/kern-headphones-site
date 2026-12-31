import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PRODUCT_ASSETS } from "@/lib/constants/product";
import { Footer } from "@/components/sections/Footer";

export function Finale() {
  return (
    <div>
      {/* Section 6: Tight, Unclipped Full-Bleed Closing Manifesto */}
      <section
        id="finale"
        data-chapter="finale"
        className="relative w-full overflow-hidden pt-16 pb-0 lg:pt-20 min-h-[62svh] flex flex-col justify-between border-t border-[#EEF4F6]/15"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 65% at 50% 72%, rgba(36, 70, 83, 0.5) 0%, rgba(7, 22, 25, 0.96) 72%)",
          }}
        />

        {/* Edge-pinned drop metadata labels */}
        <div className="kern-container relative z-10 flex flex-wrap items-center justify-between gap-2 mb-6">
          <span className="kern-mono-tag text-[12px] text-[#B9785B]">
            {"DROP 01 // LIMITED RUN"}
          </span>
          <span className="kern-mono-tag text-[12px] text-[#D6E0E2]/80">
            SHIPS Q2 2026 [PLACEHOLDER]
          </span>
        </div>

        <div className="relative z-10 w-full px-4 md:px-10 text-center flex flex-col items-center">
          {/* Generous bottom padding guarantees zero descender/stroke clipping */}
          <h2
            data-finale-headline
            className="font-display font-extrabold uppercase text-[#EEF4F6] text-[clamp(3.1rem,11vw,10.5rem)] leading-[0.88] tracking-[-0.05em] pb-[0.12em] w-full"
          >
            HEAR LESS.
            <br />
            FEEL EVERYTHING.
          </h2>

          {/* Enlarged balanced dual CTA lockup */}
          <div className="mt-6 md:mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#expression"
              className="inline-flex items-center gap-2 rounded-full bg-[#EEF4F6] text-[#060E12] min-h-[52px] px-8 text-[12px] md:text-[13px] font-bold uppercase tracking-[0.12em] hover:bg-[#D6E0E2] hover:translate-y-[-1px] transition-[background-color,transform] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEF4F6]"
            >
              <span>RESERVE DROP 01</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href="#bento-specs"
              className="kern-glass inline-flex items-center gap-2 rounded-full min-h-[52px] px-8 font-mono-tech text-[12px] md:text-[13px] tracking-[0.12em] uppercase text-[#EEF4F6] hover:border-[#EEF4F6]/45 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEF4F6]"
            >
              <span>DOWNLOAD SPEC SHEET</span>
            </a>
          </div>

          {/* Crisp 1-line horizontal micro-metadata anchor */}
          <p className="mt-5 font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#D6E0E2]/70">
            DROP 01 · LIMITED TO 1,000 UNITS · 3-YEAR WARRANTY
          </p>
        </div>

        {/* Curved headband silhouette pulled tight beneath CTAs with top-edge radial sheen */}
        <div
          data-finale-product
          className="relative w-full h-[180px] sm:h-[220px] md:h-[270px] mt-2 md:mt-3 will-change-transform"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent to-[#244653]/18 z-0"
          />
          <Image
            src={PRODUCT_ASSETS.finaleArch}
            alt="Extreme macro silhouette of KERN 01 spring-steel headband arch"
            fill
            sizes="100vw"
            className="object-cover object-top select-none relative z-10"
          />
        </div>
      </section>

      {/* Banded 3-zone signature Footer with rising KERN dune horizon */}
      <Footer />
    </div>
  );
}
