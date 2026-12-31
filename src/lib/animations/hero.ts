import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initHeroAnimations(isDesktop: boolean) {
  const heroSection = document.querySelector<HTMLElement>("[data-chapter='hero']");
  if (!heroSection) return;

  const product = heroSection.querySelector("[data-hero-product]");
  const bgType = heroSection.querySelector("[data-hero-bg-type]");
  const lines = heroSection.querySelectorAll("[data-hero-line]");
  const identifier = heroSection.querySelector("[data-hero-id]");
  const sub = heroSection.querySelector("[data-hero-sub]");
  const scrollCue = heroSection.querySelector("[data-hero-scroll]");

  const intro = gsap.timeline({ defaults: { ease: "power3.out" } });

  if (bgType) {
    intro.fromTo(
      bgType,
      { opacity: 0, scale: 0.97 },
      { opacity: 1, scale: 1, duration: 0.65 }
    );
  }

  if (product) {
    intro.fromTo(
      product,
      { opacity: 0, scale: 0.94, y: 16 },
      { opacity: 1, scale: 1, y: 0, duration: 0.7 },
      "-=0.45"
    );
  }

  if (lines.length > 0) {
    intro.fromTo(
      lines,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.55, stagger: 0.08 },
      "-=0.4"
    );
  }

  if (identifier || sub || scrollCue) {
    intro.fromTo(
      [identifier, sub, scrollCue].filter(Boolean),
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.06 },
      "-=0.35"
    );
  }

  // Subtle depth separation on scroll
  const bridge = gsap.timeline({
    scrollTrigger: {
      trigger: heroSection,
      start: "top top",
      end: "bottom top",
      scrub: 1,
    },
  });

  if (product) {
    bridge.to(
      product,
      {
        yPercent: isDesktop ? -8 : -4,
        scale: isDesktop ? 1.06 : 1.02,
        ease: "none",
      },
      0
    );
  }

  if (bgType) {
    bridge.to(
      bgType,
      {
        yPercent: 12,
        opacity: 0.35,
        ease: "none",
      },
      0
    );
  }
}
