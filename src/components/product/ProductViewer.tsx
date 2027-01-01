"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import type { ProductFinish } from "@/lib/constants/product";

interface ProductViewerProps {
  finish: ProductFinish;
}

export function ProductViewer({ finish }: ProductViewerProps) {
  return (
    <div className="kern-sheen-card relative w-full h-full min-h-[460px] lg:min-h-[560px] rounded-2xl overflow-hidden flex items-center justify-center p-8 md:p-12">
      {/* Finish-matched studio lightbox radial glow */}
      <motion.div
        aria-hidden="true"
        animate={{
          background: `radial-gradient(ellipse 68% 58% at 50% 18% in oklch, ${finish.softboxGlow} 0%, rgba(16, 47, 56, 0.14) 58%, transparent 100%)`,
        }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 pointer-events-none"
      />

      {/* Minimal corner serial stamp */}
      <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-2 z-10 pointer-events-none">
        <span className="kern-glass kern-mono-tag text-[11px] text-[#EEF4F6] px-3.5 py-1.5 rounded-full">
          {finish.code}
        </span>
      </div>

      {/* Aspect-locked hero hardware slot */}
      <AnimatePresence mode="wait">
        <motion.div
          key={finish.id}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.015 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-[460px] aspect-square z-10"
        >
          <Image
            src={finish.image}
            alt={finish.alt}
            fill
            sizes="(max-width: 1024px) 88vw, 460px"
            className="object-contain select-none drop-shadow-[0_28px_56px_rgba(2,6,8,0.8)]"
            style={{ transform: `scale(${finish.viewerScale})` }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Bottom corners: finish thumbnail pill (left) + minimal spec stamp (right) */}
      <div className="absolute bottom-5 left-5 right-5 z-10 flex items-end justify-between gap-4">
        <div className="flex items-center gap-3 kern-glass rounded-xl p-2 pr-4">
          <div className="relative w-12 h-12 rounded-lg overflow-hidden border border-[#EEF4F6]/20 bg-[#071419]/70 shrink-0">
            <Image
              src={finish.image}
              alt={finish.alt}
              fill
              sizes="48px"
              className="object-contain p-1"
            />
          </div>
          <div>
            <p className="font-mono-tech text-[12px] tracking-[0.06em] uppercase text-[#EEF4F6]">
              {finish.name}
            </p>
            <p className="text-[12px] text-[#D6E0E2]/78 mt-0.5">
              {finish.coating}
            </p>
          </div>
        </div>

        <span className="hidden sm:inline kern-glass kern-mono-tag text-[11px] text-[#D6E0E2]/85 px-3.5 py-2 rounded-full whitespace-nowrap">
          MILLED ALUMINUM · {finish.weightDelta}
        </span>
      </div>
    </div>
  );
}
