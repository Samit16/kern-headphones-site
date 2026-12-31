"use client";

import { motion } from "framer-motion";
import type { FinishId, ProductFinish } from "@/lib/constants/product";
import { cn } from "@/lib/utils/cn";

interface FinishSelectorProps {
  finishes: ProductFinish[];
  activeId: FinishId;
  onSelect: (id: FinishId) => void;
}

export function FinishSelector({
  finishes,
  activeId,
  onSelect,
}: FinishSelectorProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Select KERN 01 finish"
      className="flex flex-col divide-y divide-[#EEF4F6]/12 border-y border-[#EEF4F6]/12"
    >
      {finishes.map((finish, idx) => {
        const isActive = finish.id === activeId;
        return (
          <button
            key={finish.id}
            type="button"
            role="radio"
            aria-checked={isActive}
            onClick={() => onSelect(finish.id)}
            className={cn(
              "relative flex items-center justify-between py-4 pl-5 pr-2 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEF4F6]",
              isActive
                ? "text-[#EEF4F6]"
                : "text-[#D6E0E2]/65 hover:text-[#EEF4F6]"
            )}
          >
            {isActive && (
              <motion.span
                layoutId="finish-left-bar"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full bg-[#EEF4F6]"
              />
            )}

            <div className="flex items-center gap-3.5">
              <span className="font-mono-tech text-[12px] tabular-nums text-[#A2B2B6]">
                0{idx + 1}
              </span>
              <span
                aria-hidden="true"
                className="w-4 h-4 rounded-sm border shrink-0"
                style={{
                  backgroundColor: finish.swatchHex,
                  borderColor: finish.swatchRimHex,
                }}
              />
              <span className="font-display font-bold uppercase text-[15px] md:text-[16px] tracking-[0.02em]">
                {finish.name}
              </span>
            </div>

            <span className="flex items-center gap-2 font-mono-tech text-[12px] tracking-[0.08em] text-[#A2B2B6]">
              <span>{finish.shortCode}</span>
              {isActive && (
                <span aria-hidden="true" className="text-[#EEF4F6]">
                  →
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
