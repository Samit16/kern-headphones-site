"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./KernPreloader.module.css";

type IntroState = "loading" | "revealing" | "revealed";

function waitForImage(image: HTMLImageElement): Promise<void> {
  const decode = () => image.decode().then(() => undefined, () => undefined);
  if (image.complete) return decode();

  return new Promise((resolve) => {
    const cleanup = () => {
      image.removeEventListener("load", handleLoad);
      image.removeEventListener("error", handleError);
    };
    const handleLoad = () => {
      cleanup();
      void decode().then(resolve);
    };
    const handleError = () => {
      cleanup();
      resolve();
    };

    image.addEventListener("load", handleLoad, { once: true });
    image.addEventListener("error", handleError, { once: true });
  });
}

export function KernPreloader({ children }: { children: React.ReactNode }) {
  const [counter, setCounter] = useState(0);
  const [introState, setIntroState] = useState<IntroState>("loading");
  const [overlayMounted, setOverlayMounted] = useState(true);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    let frame = 0;
    let lastCounter = 0;
    const timers = new Set<number>();
    const previousOverflow = document.body.style.overflow;
    const startedAt = performance.now();
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    document.body.style.overflow = "hidden";
    if (contentRef.current) contentRef.current.inert = true;

    const delay = (duration: number) =>
      new Promise<void>((resolve) => {
        const timer = window.setTimeout(() => {
          timers.delete(timer);
          resolve();
        }, duration);
        timers.add(timer);
      });

    const showCounter = (value: number) => {
      const next = Math.max(0, Math.min(100, Math.round(value)));
      if (next === lastCounter) return;
      lastCounter = next;
      setCounter(next);
    };

    const animateCounter = (duration: number) =>
      new Promise<void>((resolve) => {
        if (duration <= 0) {
          showCounter(100);
          resolve();
          return;
        }

        const from = lastCounter;
        const start = performance.now();
        const tick = (now: number) => {
          if (cancelled) {
            resolve();
            return;
          }
          const progress = Math.min(1, (now - start) / duration);
          showCounter(from + (100 - from) * (1 - (1 - progress) ** 3));
          if (progress === 1) resolve();
          else frame = window.requestAnimationFrame(tick);
        };
        frame = window.requestAnimationFrame(tick);
      });

    const animateLoadingCounter = () =>
      new Promise<void>((resolve) => {
        let resolved = false;
        const finish = () => {
          if (resolved) return;
          resolved = true;
          resolve();
        };
        const tick = (now: number) => {
          if (cancelled) {
            finish();
            return;
          }

          const progress = Math.min(1, (now - startedAt) / 1800);
          const easeOut = (value: number) => 1 - (1 - value) ** 3;
          let value: number;
          if (progress < 0.2) {
            value = 35 * easeOut(progress / 0.2);
          } else if (progress < 0.55) {
            value = 35 + 33 * easeOut((progress - 0.2) / 0.35);
          } else if (progress < 0.68) {
            value = 68;
          } else if (progress < 0.86) {
            value = 68 + 16 * easeOut((progress - 0.68) / 0.18);
          } else {
            value = 84 + 11 * easeOut((progress - 0.86) / 0.14);
          }

          showCounter(value);
          if (progress === 1) finish();
          else frame = window.requestAnimationFrame(tick);
        };
        frame = window.requestAnimationFrame(tick);
      });

    const run = async () => {
      const heroImages = Array.from(
        document.querySelectorAll<HTMLImageElement>(
          "[data-hero-product] img, [data-hero-bubbles] img",
        ),
      );
      const imagesReady = Promise.all(heroImages.map(waitForImage));
      const fontsReady = document.fonts?.ready ?? Promise.resolve();
      const assetsReady = Promise.all([imagesReady, fontsReady]);

      if (prefersReducedMotion) {
        await Promise.race([
          Promise.all([assetsReady, delay(250)]),
          delay(3200),
        ]);
        if (cancelled) return;
        showCounter(100);
      } else {
        const loadingCounter = animateLoadingCounter();
        await Promise.race([
          Promise.all([assetsReady, loadingCounter, delay(1800)]),
          delay(3200),
        ]);
        if (cancelled) return;
        window.cancelAnimationFrame(frame);
        const remaining = Math.max(
          0,
          Math.min(220, 3200 - (performance.now() - startedAt)),
        );
        await animateCounter(remaining);
      }

      if (cancelled) return;
      await delay(180);
      if (cancelled) return;

      setIntroState("revealing");
      const overlayDuration = prefersReducedMotion ? 250 : 900;
      const revealDuration = prefersReducedMotion ? 250 : 1350;
      const overlayTimer = window.setTimeout(() => {
        timers.delete(overlayTimer);
        if (!cancelled) setOverlayMounted(false);
      }, overlayDuration);
      const revealTimer = window.setTimeout(() => {
        timers.delete(revealTimer);
        if (cancelled) return;
        setIntroState("revealed");
        document.body.style.overflow = previousOverflow;
        if (contentRef.current) contentRef.current.inert = false;
      }, revealDuration);
      timers.add(overlayTimer);
      timers.add(revealTimer);
    };

    void run();

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
      timers.forEach(window.clearTimeout);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div
      className={styles.root}
      data-kern-intro
      data-intro-state={introState}
    >
      <div ref={contentRef} className={styles.content}>
        {children}
      </div>
      {overlayMounted && (
        <div
          className={styles.overlay}
          role="status"
          aria-label="Loading KERN SYS_01"
        >
          <div className={styles.brand}>
            <span className="font-display">KERN</span>
            <span className={styles.model}>SYS_01</span>
          </div>
          <div className={styles.counterGroup}>
            <span
              className={styles.counter}
              data-preloader-counter
              aria-hidden="true"
            >
              {String(counter).padStart(2, "0")}
            </span>
            <span className={styles.track} aria-hidden="true">
              <span
                className={styles.progress}
                style={{ transform: `scaleX(${counter / 100})` }}
              />
            </span>
          </div>
          <p className={styles.status}>CALIBRATING ACOUSTIC ARCHITECTURE</p>
        </div>
      )}
      <noscript>
        <style>
          {`
            [data-kern-intro] [role="status"] { display: none !important; }
            [data-kern-intro] [data-hero-reveal] { filter: none !important; opacity: 1 !important; transform: none !important; }
            [data-kern-intro] [data-hero-detail] { opacity: 1 !important; transform: none !important; }
            body:has([data-kern-intro]) { overflow-y: auto !important; }
          `}
        </style>
      </noscript>
    </div>
  );
}
