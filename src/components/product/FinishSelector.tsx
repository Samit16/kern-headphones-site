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
      className="flex flex-col"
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
              "flex w-full items-center justify-between gap-4 px-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFF5F6]",
              isActive
                ? "text-[#EFF5F6]"
                : "text-[#CBD8DC] hover:text-[#EFF5F6]"
            )}
          >
            <span className="flex min-w-0 items-center gap-3">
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
                <span className="block font-brukt text-[18px] md:text-[20px] tracking-[-0.01em]">
                  {finish.name}
                </span>
                <span className="mt-1 block font-mono-tech text-[10px] tracking-[0.08em] text-[#8DA2A8]">
                  {finish.metaCode}
                </span>
              </span>
            </span>
            <BlurredIconSwap
              active={isActive}
              activeIcon={<Check className="h-[14px] w-[14px]" strokeWidth={1.5} />}
              inactiveIcon={<Plus className="h-[14px] w-[14px]" strokeWidth={1.35} />}
              className="h-5 w-5 shrink-0 text-[#CBD8DC]"
            />
          </button>
        );
      })}
    </div>
  );
}
