import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PRODUCT_ASSETS, SWISS_INDEX_METRICS } from "@/lib/constants/product";

export function EditorialStats() {
  return (
    <section
      id="editorial-stats"
      data-chapter="editorial-stats"
      className="relative w-full overflow-hidden pt-12 pb-14 lg:pt-20 lg:pb-20"
    >
      <div className="kern-container">
        {/* Asymmetric 58/42 split aligned to unified grid rails — open canvas right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-14">
          {/* Left 58% (7 cols): Macro chassis slot */}
          <div className="lg:col-span-7 relative rounded-2xl overflow-hidden aspect-[5/4] border border-[#EEF4F6]/15 bg-[#071419]">
            <div
              data-editorial-media
              className="relative w-full h-full will-change-transform"
            >
              <Image
                src={PRODUCT_ASSETS.macroChassisRim}
                alt="Side-lit macro of KERN 01 anodized 6061-T6 aluminium yoke and hinge bevel"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center select-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#060E12]/80 via-transparent to-[#060E12]/20"
              />
            </div>

            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3">
              <span className="kern-glass kern-mono-tag text-[11px] text-[#EEF4F6] px-3.5 py-1.5 rounded-full">
                {"// CHASSIS_02"}
              </span>
              <span className="hidden sm:inline kern-mono-tag text-[11px] text-[#D6E0E2]/80">
                ANODIZED 6061-T6
              </span>
            </div>
          </div>

          {/* Right 42% (5 cols): Typography directly on open atmospheric canvas */}
          <div data-editorial-copy className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex items-center justify-between gap-4">
              <span className="kern-mono-tag text-[#B9785B]">
                {"// CRAFT_MANIFESTO"}
              </span>
              <span className="kern-mono-tag text-[#A2B2B6]/80">02 / 06</span>
            </div>

            <h2 className="font-display font-extrabold uppercase text-[#EEF4F6] text-[clamp(2.4rem,4.4vw,4.25rem)] leading-[0.9] tracking-[-0.04em] pb-[0.06em]">
              RAW BLOCK TO
              <br />
              ACOUSTIC CHAMBER.
            </h2>

            <p className="text-[15px] md:text-[16px] text-[#D6E0E2]/82 leading-[1.55] max-w-[44ch]">
              Each earcup is CNC-machined from solid 6061-T6 aluminium billets,
              removing hollow plastic resonance at the source. A concealed
              spring-steel arch distributes clamping force evenly across long
              mastering sessions.
            </p>

            <div className="pt-2">
              <a
                href="#bento-specs"
                className="inline-flex items-center gap-1.5 font-mono-tech text-[12px] tracking-[0.1em] uppercase text-[#EEF4F6] border-b border-[#EEF4F6]/45 pb-1 hover:border-[#EEF4F6] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEF4F6]"
              >
                <span>READ ENGINEERING NOTE</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Monumental Bare Swiss Index Row — borderless hairline dividers only */}
        <div className="mt-14 lg:mt-20 border-t border-b border-[#EEF4F6]/15">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-[#EEF4F6]/15">
            {SWISS_INDEX_METRICS.map((metric) => (
              <div
                key={metric.id}
                data-stat-card
                className="px-4 sm:px-6 lg:px-8 pr-6 py-8 lg:py-10 first:pl-0 flex flex-col justify-between gap-4"
              >
                <span className="kern-mono-tag text-[12px] text-[#B9785B]">
                  {metric.pillar}
                </span>

                <div>
                  <p className="flex items-baseline gap-1.5 text-[#EEF4F6] tabular-nums">
                    <span className="font-display font-extrabold text-[clamp(2.8rem,4.8vw,5.2rem)] leading-none tracking-[-0.045em]">
                      {metric.numeral}
                    </span>
                    <span className="font-sans font-semibold text-[clamp(1.15rem,2vw,2rem)] leading-none tracking-[0.06em] text-[#D6E0E2]/80">
                      {metric.unit}
                    </span>
                  </p>
                  <p className="mt-2.5 text-[13px] md:text-[14px] text-[#D6E0E2]/78 leading-snug">
                    {metric.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
