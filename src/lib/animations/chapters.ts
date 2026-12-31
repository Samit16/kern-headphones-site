import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initChapterAnimations(isDesktop: boolean) {
  // Section 2 — Editorial + Bare Swiss Index
  const editorial = document.querySelector<HTMLElement>(
    "[data-chapter='editorial-stats']"
  );
  if (editorial) {
    const media = editorial.querySelector("[data-editorial-media]");
    const statCards = editorial.querySelectorAll("[data-stat-card]");

    if (media && isDesktop) {
      gsap.fromTo(
        media,
        { scale: 1.05 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: editorial,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
    }

    if (statCards.length > 0) {
      gsap.fromTo(
        statCards,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: editorial,
            start: "top 92%",
            toggleActions: "play none none none",
          },
        }
      );
    }
  }

  // Note: Section 3 CardCarousel owns all card transforms via Framer Motion
  // so GSAP intentionally does NOT mutate [data-carousel-card] nodes.

  // Section 5 — Asymmetric Bento Grid
  const bento = document.querySelector<HTMLElement>(
    "[data-chapter='bento-specs']"
  );
  if (bento) {
    const cards = bento.querySelectorAll("[data-bento-card]");
    if (cards.length > 0) {
      gsap.fromTo(
        cards,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: bento,
            start: "top 92%",
            toggleActions: "play none none none",
          },
        }
      );
    }
  }

  // Section 6 — Closing Manifesto & Headband Arch (zero clipPath slicing)
  const finale = document.querySelector<HTMLElement>("[data-chapter='finale']");
  if (finale) {
    const product = finale.querySelector("[data-finale-product]");
    const headline = finale.querySelector("[data-finale-headline]");

    if (product) {
      gsap.fromTo(
        product,
        { y: 20, opacity: 0.6 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: finale,
            start: "top 92%",
            toggleActions: "play none none none",
          },
        }
      );
    }

    if (headline) {
      gsap.fromTo(
        headline,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          ease: "power3.out",
          scrollTrigger: {
            trigger: finale,
            start: "top 92%",
            toggleActions: "play none none none",
          },
        }
      );
    }
  }

  // Footer Band 3 — Monumental KERN wordmark slowly rises from behind the ribbed dunes
  const footer = document.querySelector<HTMLElement>("[data-chapter='footer']");
  if (footer) {
    const footerKern = footer.querySelector("[data-footer-kern]");
    if (footerKern) {
      gsap.fromTo(
        footerKern,
        { y: isDesktop ? 30 : 18 },
        {
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: footerKern,
            start: "top bottom",
            end: "bottom bottom",
            scrub: 1.2,
          },
        }
      );
    }
  }
}
