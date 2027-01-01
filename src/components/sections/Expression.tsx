"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { PRODUCT_FINISHES, type FinishId } from "@/lib/constants/product";
import { ProductViewer } from "@/components/product/ProductViewer";
import { FinishSelector } from "@/components/product/FinishSelector";
import { BlurredIconSwap } from "@/components/visuals/BlurredIconSwap";

export function Expression() {
  const [selectedId, setSelectedId] = useState<FinishId>("obsidian");
  const [confirmed, setConfirmed] = useState(false);
  const activeFinish =
    PRODUCT_FINISHES.find((f) => f.id === selectedId) ?? PRODUCT_FINISHES[0];

  return (
    <section
      id="expression"
      data-chapter="expression"
      className="relative w-full overflow-hidden"
    >
      <span id="configurator" className="absolute" aria-hidden="true" />
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-6 py-20 md:px-10 lg:grid-cols-12 lg:gap-14 lg:py-28">
        <div className="contents">
          {/* Left control column */}
          <div className="order-2 flex flex-col gap-7 lg:order-1 lg:col-span-5">
            <div>
              <p className="mb-3 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#8DA2A8]">
                SURFACE CONFIGURATOR
              </p>
              <h2 className="font-display text-[clamp(2.25rem,3.8vw,3.4rem)] font-semibold uppercase leading-[0.96] text-[#EFF5F6]">
                ONE CHASSIS IN THREE
                <br />
                ANODIZED FINISHES
              </h2>
            </div>

            <FinishSelector
              finishes={PRODUCT_FINISHES}
              activeId={selectedId}
              onSelect={(id) => {
                setSelectedId(id);
                setConfirmed(false);
              }}
            />

            <div>
              <p className="mb-4 text-[14px] leading-relaxed text-[#CBD8DC]">
                {activeFinish.description}
              </p>
              <dl className="divide-y divide-[rgba(239,245,246,0.09)] border-y border-[rgba(239,245,246,0.09)]">
                <div className="flex items-center justify-between gap-4 py-3 text-[13px]">
                  <dt className="text-[#8DA2A8]">Acoustic design</dt>
                  <dd className="text-right text-[#EFF5F6]">
                    Closed-back wireless ANC
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3 text-[13px]">
                  <dt className="text-[#8DA2A8]">Transducer</dt>
                  <dd className="text-right text-[#EFF5F6]">
                    40 mm beryllium-coated dynamic
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3 text-[13px]">
                  <dt className="text-[#8DA2A8]">Chassis mass</dt>
                  <dd className="text-right text-[#EFF5F6]">
                    265 g · provisional
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3 text-[13px]">
                  <dt className="text-[#8DA2A8]">Active finish</dt>
                  <dd className="text-right text-[#EFF5F6]">
                    {activeFinish.finishValue}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="pt-2">
              <a
                href="#finale"
                aria-label={
                  confirmed
                    ? `${activeFinish.name} configuration selected`
                    : `Pre-order ${activeFinish.name} for $490`
                }
                onClick={() => setConfirmed(true)}
                className="inline-flex min-h-12 w-fit items-center justify-center gap-2 rounded-full bg-[#EFF5F6] px-6 py-3 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.1em] text-[#071417] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CBD8DC]"
              >
                <span>PRE-ORDER {activeFinish.name.toUpperCase()} · $490</span>
                <BlurredIconSwap
                  active={confirmed}
                  activeIcon={<Check className="h-4 w-4" strokeWidth={1.75} />}
                  inactiveIcon={<ArrowRight className="h-4 w-4" strokeWidth={1.75} />}
                  className="h-4 w-4"
                />
              </a>
            </div>
          </div>

          {/* Right Lightbox Stage (62% -> 7 cols) */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <ProductViewer finish={activeFinish} />
          </div>
        </div>
      </div>
    </section>
  );
}
