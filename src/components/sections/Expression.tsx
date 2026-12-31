"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PRODUCT_FINISHES, type FinishId } from "@/lib/constants/product";
import { ProductViewer } from "@/components/product/ProductViewer";
import { FinishSelector } from "@/components/product/FinishSelector";

export function Expression() {
  const [selectedId, setSelectedId] = useState<FinishId>("obsidian");
  const activeFinish =
    PRODUCT_FINISHES.find((f) => f.id === selectedId) ?? PRODUCT_FINISHES[0];

  return (
    <section
      id="expression"
      data-chapter="expression"
      className="relative w-full overflow-hidden py-16 lg:py-24"
    >
      <div className="kern-container relative z-10">
        {/* Open 38/62 split aligned flush top & bottom to unified rail */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Control Column (38% -> 5 cols) — locked flush top & bottom */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-7 h-full">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="kern-mono-tag text-[12px] text-[#B9785B]">
                  {"// STUDIO_CONFIGURATOR"}
                </span>
                <span className="kern-mono-tag text-[12px] text-[#A2B2B6]/80">
                  04 / 06
                </span>
              </div>

              <h2 className="font-display font-extrabold uppercase text-[#EEF4F6] text-[clamp(2.25rem,3.8vw,3.4rem)] leading-[0.92] tracking-[-0.04em] pb-[0.06em]">
                THREE SURFACES.
                <br />
                ONE ARCHITECTURE.
              </h2>
            </div>

            <FinishSelector
              finishes={PRODUCT_FINISHES}
              activeId={selectedId}
              onSelect={setSelectedId}
            />

            {/* Concise 3-row material readout at 13px */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFinish.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-[15px] text-[#D6E0E2]/82 leading-[1.55] mb-4">
                  {activeFinish.description}
                </p>

                <dl className="divide-y divide-[#EEF4F6]/12">
                  <div className="py-2.5 flex items-center justify-between gap-4 text-[13px]">
                    <dt className="font-mono-tech text-[12px] text-[#A2B2B6]">
                      ALLOY
                    </dt>
                    <dd className="text-[#EEF4F6] text-right">
                      {activeFinish.alloy}
                    </dd>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-4 text-[13px]">
                    <dt className="font-mono-tech text-[12px] text-[#A2B2B6]">
                      COATING
                    </dt>
                    <dd className="text-[#EEF4F6] text-right">
                      {activeFinish.coating}
                    </dd>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-4 text-[13px]">
                    <dt className="font-mono-tech text-[12px] text-[#A2B2B6]">
                      WEIGHT DELTA
                    </dt>
                    <dd className="font-mono-tech text-[#B9785B] text-right tabular-nums">
                      {activeFinish.weightDelta}
                    </dd>
                  </div>
                </dl>
              </motion.div>
            </AnimatePresence>

            <div className="pt-2">
              <a
                href="#finale"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#EEF4F6] text-[#060E12] min-h-[50px] px-8 text-[12px] font-bold uppercase tracking-[0.12em] hover:bg-[#D6E0E2] hover:translate-y-[-1px] transition-[background-color,transform] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEF4F6]"
              >
                <span>RESERVE FINISH — $490</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Lightbox Stage (62% -> 7 cols) */}
          <div className="lg:col-span-7">
            <ProductViewer finish={activeFinish} />
          </div>
        </div>
      </div>
    </section>
  );
}
