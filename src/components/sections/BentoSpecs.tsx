"use client";

import Image from "next/image";
import {
  PRECISION_SPECS,
  PRODUCT_ASSETS,
  TRUST_STRIP_ITEMS,
} from "@/lib/constants/product";

export function BentoSpecs() {
  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty("--spot-x", `${x.toFixed(1)}%`);
    e.currentTarget.style.setProperty("--spot-y", `${y.toFixed(1)}%`);
  };

  return (
    <section
      id="bento-specs"
      data-chapter="bento-specs"
      className="relative w-full overflow-hidden py-16 lg:py-24"
    >
      <div className="kern-container relative z-10">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="kern-mono-tag text-[12px] text-[#B9785B] block mb-2">
              {"// ACOUSTIC_TELEMETRY"}
            </span>
            <h2 className="font-display font-extrabold uppercase text-[#EEF4F6] text-[clamp(2.4rem,4.8vw,4.5rem)] leading-[0.9] tracking-[-0.04em] pb-[0.06em]">
              SIGNAL ARCHITECTURE.
            </h2>
          </div>
          <span className="kern-mono-tag text-[12px] text-[#A2B2B6]">
            05 / 06 — PRE-PRODUCTION TARGETS
          </span>
        </div>

        {/* True asymmetric 12-col Bento Grid with 1 inverted light accent card */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Tile A (col-span-7): Hero 48H Metric + full-width frequency response curve */}
          <article
            data-bento-card
            onPointerMove={handlePointerMove}
            className="kern-sheen-card md:col-span-12 lg:col-span-7 rounded-2xl p-6 md:p-8 flex flex-col justify-between min-h-[320px]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="kern-mono-tag text-[12px] text-[#D6E0E2]/80">
                {"// ENDURANCE_AND_RESPONSE"}
              </span>
              <span className="kern-glass font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#EEF4F6] px-3 py-1 rounded-full">
                15MIN = 6H QUICK CHARGE
              </span>
            </div>

            <div className="mt-3 mb-2 flex flex-wrap items-baseline gap-4">
              <p className="font-display font-extrabold text-[clamp(4rem,7vw,6.5rem)] leading-none tracking-[-0.05em] text-[#EEF4F6] tabular-nums">
                48H
              </p>
              <p className="text-[14px] md:text-[15px] text-[#D6E0E2]/82 max-w-[22ch] leading-snug">
                Continuous adaptive ANC playback per charge cycle.
              </p>
            </div>

            {/* Full-width acoustic frequency-response curve with vertical grid hairlines */}
            <div className="pt-1">
              <svg
                viewBox="0 0 640 120"
                fill="none"
                aria-label="Flat reference acoustic frequency response curve"
                className="w-full h-28"
              >
                {[120, 240, 360, 480].map((x) => (
                  <line
                    key={x}
                    x1={x}
                    y1="8"
                    x2={x}
                    y2="112"
                    stroke="#EEF4F6"
                    strokeOpacity="0.07"
                  />
                ))}
                <line
                  x1="0"
                  y1="62"
                  x2="640"
                  y2="62"
                  stroke="#EEF4F6"
                  strokeOpacity="0.16"
                  strokeDasharray="4 4"
                />
                <path
                  d="M8 86 C76 50, 148 48, 232 54 C318 59, 396 52, 480 44 C544 38, 594 64, 632 82"
                  stroke="#EEF4F6"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M8 86 C76 50, 148 48, 232 54 C318 59, 396 52, 480 44 C544 38, 594 64, 632 82"
                  stroke="#B9785B"
                  strokeOpacity="0.45"
                  strokeWidth="7"
                  strokeLinecap="round"
                  filter="blur(5px)"
                />
              </svg>
              <div className="flex justify-between font-mono-tech text-[11px] text-[#D6E0E2]/65 pt-1 border-t border-[#EEF4F6]/10">
                <span>20HZ</span>
                <span>100HZ</span>
                <span>1KHZ</span>
                <span>10KHZ</span>
                <span>40KHZ</span>
              </div>
            </div>
          </article>

          {/* Tile B (col-span-5): INVERTED COOL OFF-WHITE ACCENT CARD (locked palette!) */}
          <article
            data-bento-card
            className="kern-surface-inverted md:col-span-12 lg:col-span-5 rounded-2xl p-6 md:p-8 flex flex-col justify-between min-h-[320px]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-tech text-[12px] tracking-[0.1em] uppercase text-[#244653] font-medium">
                {"// SPATIAL_LATENCY"}
              </span>
              <span className="font-mono-tech text-[12px] text-[#102F38]">
                02
              </span>
            </div>

            <div className="my-6 flex flex-col divide-y divide-[#060E12]/15">
              <div className="pb-5 flex items-baseline justify-between gap-4">
                <p className="font-display font-extrabold text-[clamp(2.75rem,4.6vw,4.25rem)] leading-none tracking-[-0.045em] text-[#060E12] tabular-nums">
                  0.02MS
                </p>
                <span className="font-mono-tech text-[12px] uppercase tracking-[0.08em] text-[#244653]">
                  WIRED USB-C
                </span>
              </div>

              <div className="pt-5 flex items-baseline justify-between gap-4">
                <p className="font-display font-extrabold text-[clamp(2.75rem,4.6vw,4.25rem)] leading-none tracking-[-0.045em] text-[#102F38] tabular-nums">
                  360°
                </p>
                <span className="font-mono-tech text-[12px] uppercase tracking-[0.08em] text-[#244653]">
                  HEAD TRACKING
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-5">
              {["• Lossless USB-C", "• Head Track", "• Dual Link"].map((chip) => (
                <span
                  key={chip}
                  className="font-mono-tech text-[12px] font-medium text-[#060E12] bg-[#060E12]/8 border border-[#060E12]/18 px-3 py-1.5 rounded-full"
                >
                  {chip}
                </span>
              ))}
            </div>

            {/* 3-column mini-telemetry strip eliminating lower blank pocket */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#060E12]/15">
              <div>
                <p className="font-mono-tech text-[11px] uppercase text-[#060E12]/65">
                  DAC
                </p>
                <p className="font-display font-bold text-[13px] md:text-[14px] text-[#060E12]/90 mt-0.5 tabular-nums">
                  32-BIT
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[11px] uppercase text-[#060E12]/65">
                  TRACK
                </p>
                <p className="font-display font-bold text-[13px] md:text-[14px] text-[#060E12]/90 mt-0.5 tabular-nums">
                  6-AXIS
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[11px] uppercase text-[#060E12]/65">
                  LINK
                </p>
                <p className="font-display font-bold text-[13px] md:text-[14px] text-[#060E12]/90 mt-0.5 whitespace-nowrap">
                  BT 5.4 / USB-C
                </p>
              </div>
            </div>
          </article>

          {/* Tile C (col-span-5): Full-bleed macro weave slot */}
          <article
            data-bento-card
            onPointerMove={handlePointerMove}
            className="kern-sheen-card md:col-span-5 relative rounded-2xl overflow-hidden min-h-[260px]"
          >
            <Image
              src={PRODUCT_ASSETS.macroWeave}
              alt="Close-up macro of KERN 01 woven acoustic mesh"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#060E12] via-[#060E12]/35 to-transparent"
            />
            <div className="absolute bottom-5 left-6 right-6 z-10">
              <p className="kern-mono-tag text-[12px] text-[#B9785B] mb-1">
                03 {"// ACOUSTIC WEAVE"}
              </p>
              <p className="text-[14px] text-[#EEF4F6]/90 leading-snug">
                Hydrophobic micro-woven acoustic textile rated IPX4.
              </p>
            </div>
          </article>

          {/* Tile D (col-span-7): Structured 2-column Precision Specs Matrix */}
          <article
            data-bento-card
            onPointerMove={handlePointerMove}
            className="kern-sheen-card md:col-span-7 rounded-2xl p-6 md:p-8 flex flex-col justify-between min-h-[260px]"
          >
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="kern-mono-tag text-[12px] text-[#EEF4F6]">
                {"// PRECISION_SPECS_MATRIX"}
              </span>
              <span className="kern-mono-tag text-[12px] text-[#B9785B]">04</span>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 divide-y divide-[#EEF4F6]/12">
              {PRECISION_SPECS.map((row) => (
                <div
                  key={row.label}
                  className="py-3 flex items-center justify-between gap-4 border-b border-[#EEF4F6]/12 sm:border-b-0"
                >
                  <dt className="font-mono-tech text-[13px] text-[#D6E0E2]/62">
                    {row.label}
                  </dt>
                  <dd className="text-[13px] md:text-[14px] font-medium text-[#EEF4F6]/92 text-right tabular-nums whitespace-nowrap">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        </div>

        {/* Clean compact horizontal trust/feature strip directly beneath Bento */}
        <ul className="mt-8 pt-6 border-t border-[#EEF4F6]/15 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {TRUST_STRIP_ITEMS.map((item) => (
            <li
              key={item}
              className="text-[13px] md:text-[14px] text-[#D6E0E2]/85 flex items-center gap-2"
            >
              <span aria-hidden="true" className="text-[#B9785B]">
                •
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
