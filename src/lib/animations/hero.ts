import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initHeroAnimations(isDesktop: boolean) {
  const heroSection = document.querySelector<HTMLElement>("[data-chapter='hero']");
  if (!heroSection) return;

  const product = heroSection.querySelector("[data-hero-product]");
  const bgType = heroSection.querySelector("[data-hero-bg-type]");
  const bubbles = heroSection.querySelector("[data-hero-bubbles]");
  const copy = heroSection.querySelector("[data-hero-copy]");

  const intro = gsap.timeline({ defaults: { ease: "power3.out" } });

  if (bgType) {
    intro.fromTo(
      bgType,
      { opacity: 0, scale: 0.97 },
      { opacity: 1, scale: 1, duration: 0.7 }
    );
  }

  if (product) {
    intro.fromTo(
      product,
      { opacity: 0, scale: 0.94, y: 18 },
      { opacity: 1, scale: 1, y: 0, duration: 0.75 },
      "-=0.45"
    );
  }

  if (bubbles) {
    intro.fromTo(
      bubbles,
      { opacity: 0, scale: 0.92, y: 14 },
      { opacity: 1, scale: 1, y: 0, duration: 0.7 },
      "-=0.5"
    );
  }

  if (copy) {
    intro.fromTo(
      copy,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.55 },
      "-=0.4"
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
        scale: isDesktop ? 1.05 : 1.02,
        ease: "none",
      },
      0
    );
  }

  if (bubbles) {
    bridge.to(
      bubbles,
      {
        yPercent: isDesktop ? -16 : -8,
        ease: "none",
      },
      0
    );
  }

  if (bgType) {
    bridge.to(
      bgType,
      {
        yPercent: 10,
        opacity: 0.4,
        ease: "none",
      },
      0
    );
  }
}
