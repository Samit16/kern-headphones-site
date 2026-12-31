"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { initHeroAnimations } from "@/lib/animations/hero";
import { initChapterAnimations } from "@/lib/animations/chapters";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ScrollAnimations() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 1024px)",
        isMobile: "(max-width: 1023px)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { isDesktop, reduceMotion } = context.conditions ?? {};
        if (reduceMotion) return;

        initHeroAnimations(Boolean(isDesktop));
        initChapterAnimations(Boolean(isDesktop));
      }
    );

    return () => {
      mm.revert();
    };
  }, []);

  return null;
}
