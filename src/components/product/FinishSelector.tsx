"use client";

import { Check, Plus } from "lucide-react";
import type { FinishId, ProductFinish } from "@/lib/constants/product";
import { cn } from "@/lib/utils/cn";
import { BlurredIconSwap } from "@/components/visuals/BlurredIconSwap";
import styles from "./Configurator.module.css";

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
  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | undefined;

    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        nextIndex = (index + 1) % finishes.length;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        nextIndex = (index - 1 + finishes.length) % finishes.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = finishes.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const nextFinish = finishes[nextIndex];
    onSelect(nextFinish.id);
    document.getElementById(`finish-${nextFinish.id}`)?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label="Select KERN SYS_01 finish"
      className="kern-liquid-glass flex w-full flex-wrap items-stretch gap-1 rounded-[22px] p-1"
    >
      {finishes.map((finish) => {
        const isActive = finish.id === activeId;
        return (
          <button
            key={finish.id}
            id={`finish-${finish.id}`}
            type="button"
            role="radio"
            aria-checked={isActive}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onSelect(finish.id)}
            onKeyDown={(event) => handleKeyDown(event, finishes.indexOf(finish))}
            className={cn(
              styles.row,
              "relative flex min-w-0 flex-1 basis-0 flex-col items-center justify-center gap-1.5 px-2 py-2 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFF5F6]",
              isActive
                ? "text-[#EFF5F6]"
                : "text-[#CBD8DC] hover:text-[#EFF5F6]"
            )}
          >
            <span className="flex min-w-0 flex-col items-center gap-1.5">
              <span className={styles.swatchTray} aria-hidden="true">
                <span
                  className={cn(
                    styles.swatch,
                    finish.id === "obsidian" && styles.swatchSlate,
                    finish.id === "silver" && styles.swatchSilver,
                    finish.id === "pine" && styles.swatchPine,
                  )}
                />
              </span>
              <span className="min-w-0">
                <span className="block font-brukt text-[12px] leading-tight tracking-[-0.01em]">
                  {finish.name}
                </span>
                <span className="mt-1 block font-mono-tech text-[9px] leading-tight tracking-[0.04em] text-[#8DA2A8]">
                  {finish.metaCode}
                </span>
              </span>
            </span>
            <BlurredIconSwap
              active={isActive}
              activeIcon={<Check className="h-[14px] w-[14px]" strokeWidth={1.5} />}
              inactiveIcon={<Plus className="h-[14px] w-[14px]" strokeWidth={1.35} />}
              className="absolute right-2 top-2 h-4 w-4 text-[#CBD8DC]"
            />
          </button>
        );
      })}
    </div>
  );
}
