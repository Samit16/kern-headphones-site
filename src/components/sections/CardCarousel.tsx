"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Disc3,
  Headphones,
} from "lucide-react";
import { SHOWCASE_CARDS } from "@/lib/constants/product";
import { cn } from "@/lib/utils/cn";

/**
 * Symmetrical 7-card stagger around center peak (offset 0).
 * Slots -3, -2, -1 populate LEFT (bleeding off left edge).
 * Slot 0 is CENTER active peak.
 * Slots +1, +2, +3 populate RIGHT (bleeding off right edge).
 */
const SLOT_STAGGER_Y: Record<number, number> = {
  [-3]: -20,
  [-2]: 28,
  [-1]: -16,
  0: -38,
  1: 24,
  2: -22,
  3: 18,
};

const SLOT_SCALE: Record<number, number> = {
  [-3]: 0.94,
  [-2]: 0.96,
  [-1]: 0.98,
  0: 1.07,
  1: 0.98,
  2: 0.96,
  3: 0.94,
};

const SLOT_OPACITY: Record<number, number> = {
  [-3]: 0.72,
  [-2]: 0.88,
  [-1]: 0.96,
  0: 1,
  1: 0.96,
  2: 0.88,
  3: 0.72,
};

export function CardCarousel() {
  const [activeIndex, setActiveIndex] = useState(3);
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});

  const total = SHOWCASE_CARDS.length;
  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  const toggleSave = (id: string) => {
    setSavedIds((prevMap) => ({ ...prevMap, [id]: !prevMap[id] }));
  };

  // Ordered deterministically from offset -3 (left edge) to +3 (right edge)
  const orderedSlots = [-3, -2, -1, 0, 1, 2, 3].map((offset) => {
    const idx = (activeIndex + offset + total) % total;
    return { offset, card: SHOWCASE_CARDS[idx], originalIndex: idx };
  });

  return (
    <section
      id="carousel"
      data-chapter="carousel"
      className="relative w-full overflow-hidden py-14 lg:py-20"
    >
      {/* Compact aligned header bar directly above the card fan */}
      <div className="kern-container relative z-20 flex items-center justify-between gap-4 mb-8">
        <span className="kern-mono-tag text-[12px] text-[#B9785B]">
          {"// ARCHIVE — 07 SCENES"}
        </span>

        <div className="flex items-center gap-3">
          <span className="kern-mono-tag text-[12px] text-[#EEF4F6]/85 mr-1">
            {SHOWCASE_CARDS[activeIndex].index}
          </span>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous showcase card"
            className="w-10 h-10 rounded-full kern-glass text-[#EEF4F6] flex items-center justify-center hover:bg-[#EEF4F6] hover:text-[#060E12] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEF4F6]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next showcase card"
            className="w-10 h-10 rounded-full kern-glass text-[#EEF4F6] flex items-center justify-center hover:bg-[#EEF4F6] hover:text-[#060E12] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEF4F6]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Full-bleed MUSE-style stacked backdrop + symmetrical 7-card fan */}
      <div className="relative w-full py-12 md:py-20 flex items-center justify-center overflow-hidden">
        {/* Giant 2-line towering backdrop wordmark with vertical silver luminance fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 flex flex-col items-center justify-center text-center z-0 overflow-hidden"
        >
          <span className="font-display font-extrabold uppercase bg-gradient-to-b from-[#EEF4F6]/30 to-[#EEF4F6]/10 bg-clip-text text-transparent text-[clamp(5.5rem,15.5vw,18rem)] leading-[0.84] tracking-[-0.055em] whitespace-nowrap">
            BEYOND
          </span>
          <span className="font-display font-extrabold uppercase bg-gradient-to-b from-[#EEF4F6]/28 to-[#EEF4F6]/10 bg-clip-text text-transparent text-[clamp(5.5rem,15.5vw,18rem)] leading-[0.84] tracking-[-0.055em] whitespace-nowrap">
            SILENCE
          </span>
        </div>

        {/* Desktop symmetrical 7-card track sized to bleed Cards #1 and #7 off viewport edges at 1440px */}
        <div className="hidden md:flex items-center justify-center gap-3.5 md:gap-5 relative z-10 w-max min-w-full py-12">
          {orderedSlots.map(({ offset, card, originalIndex }) => {
            const isActive = offset === 0;
            const isSaved = Boolean(savedIds[card.id]);

            return (
              <motion.article
                key={card.id}
                layout
                onClick={() => setActiveIndex(originalIndex)}
                animate={{
                  y: SLOT_STAGGER_Y[offset],
                  scale: SLOT_SCALE[offset],
                  opacity: SLOT_OPACITY[offset],
                }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                drag={isActive ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -50) next();
                  else if (info.offset.x > 50) prev();
                }}
                className={cn(
                  "relative shrink-0 w-[228px] lg:w-[258px] xl:w-[274px] aspect-[3/4] rounded-2xl overflow-hidden border cursor-pointer select-none",
                  isActive
                    ? "z-20 border-[#EEF4F6]/55 shadow-[0_32px_72px_rgba(2,6,8,0.88),0_0_24px_rgba(238,244,246,0.08)]"
                    : "z-10 border-[#EEF4F6]/20 shadow-[0_18px_40px_rgba(2,6,8,0.68)]"
                )}
              >
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="300px"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#060E12]/88 via-transparent to-[#060E12]/25"
                />

                {/* Top corner UI overlays */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
                  <span className="kern-glass font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#EEF4F6] px-2.5 py-1 rounded-full">
                    {card.pill}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleSave(card.id);
                    }}
                    aria-label={isSaved ? `Unsave ${card.title}` : `Save ${card.title}`}
                    className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center border transition-colors shrink-0",
                      isSaved
                        ? "bg-[#EEF4F6] text-[#060E12] border-[#EEF4F6]"
                        : "kern-glass text-[#EEF4F6] hover:border-[#EEF4F6]/50"
                    )}
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Bottom frosted dark-glass footer bar */}
                <div className="absolute bottom-3 left-3 right-3 kern-glass rounded-xl p-3 flex items-center gap-3 z-10">
                  <div className="w-8 h-8 rounded-lg bg-[#060E12]/85 border border-[#EEF4F6]/20 flex items-center justify-center shrink-0 text-[#EEF4F6]">
                    {originalIndex % 2 === 0 ? (
                      <Headphones className="w-4 h-4" />
                    ) : (
                      <Disc3 className="w-4 h-4" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-display font-bold uppercase text-[14px] leading-tight tracking-[0.03em] text-[#EEF4F6] truncate">
                      {card.title}
                    </p>
                    <p className="font-mono-tech text-[11px] tracking-[0.06em] uppercase text-[#D6E0E2]/75 mt-0.5 truncate">
                      {card.subtitle}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Mobile touch-friendly horizontal snap strip */}
        <div className="md:hidden relative z-10 flex gap-4 overflow-x-auto snap-x snap-mandatory px-5 pb-4 w-full">
          {SHOWCASE_CARDS.map((card, index) => (
            <article
              key={card.id}
              className="snap-center shrink-0 w-[76vw] max-w-[310px] aspect-[3/4] relative rounded-2xl overflow-hidden border border-[#EEF4F6]/25"
            >
              <Image
                src={card.image}
                alt={card.alt}
                fill
                sizes="76vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#060E12]/88 via-transparent to-[#060E12]/25"
              />
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                <span className="kern-glass font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#EEF4F6] px-2.5 py-1 rounded-full">
                  {card.pill}
                </span>
                <span className="kern-glass font-mono-tech text-[11px] text-[#D6E0E2]/85 px-2.5 py-1 rounded-full">
                  {card.index}
                </span>
              </div>
              <div className="absolute bottom-3 left-3 right-3 kern-glass rounded-xl p-3 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#060E12]/85 border border-[#EEF4F6]/20 flex items-center justify-center shrink-0 text-[#EEF4F6]">
                  {index % 2 === 0 ? (
                    <Headphones className="w-4 h-4" />
                  ) : (
                    <Disc3 className="w-4 h-4" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-display font-bold uppercase text-[14px] text-[#EEF4F6] truncate">
                    {card.title}
                  </p>
                  <p className="font-mono-tech text-[11px] text-[#D6E0E2]/75 truncate">
                    {card.subtitle}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
