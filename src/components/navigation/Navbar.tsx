"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants/product";
import { cn } from "@/lib/utils/cn";
import { BlurredIconSwap } from "@/components/visuals/BlurredIconSwap";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [navbarVisible, setNavbarVisible] = useState(true);
  const [activeChapter, setActiveChapter] = useState<string>("acoustics");
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const lastScrollY = useRef(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    let frame = 0;
    lastScrollY.current = window.scrollY;

    const updateScrollState = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 24);

      const delta = y - lastScrollY.current;
      const headerHasFocus = headerRef.current?.contains(document.activeElement);
      if (mobileOpen || y <= 80 || headerHasFocus) {
        setNavbarVisible(true);
        lastScrollY.current = y;
        return;
      }

      if (delta > 6) {
        setNavbarVisible(false);
        lastScrollY.current = y;
      } else if (delta < -6) {
        setNavbarVisible(true);
        lastScrollY.current = y;
      }
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateScrollState);
    };

    updateScrollState();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [mobileOpen]);

  useEffect(() => {
    const aliasToSection: Record<string, string> = {
      acoustics: "editorial-stats",
      archive: "carousel",
      configurator: "expression",
      specs: "bento-specs",
    };
    const elements = Object.values(aliasToSection)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const alias = Object.entries(aliasToSection).find(
              ([, sectionId]) => sectionId === entry.target.id,
            )?.[0];
            if (alias) setActiveChapter(alias);
          }
        }
      },
      { rootMargin: "-38% 0px -45% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const drawer = drawerRef.current;
    const firstFocusable = drawer?.querySelector<HTMLElement>(
      'a[href], button:not([disabled])',
    );
    firstFocusable?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !drawer) return;
      const items = Array.from(
        drawer.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      );
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  return (
    <motion.header
      ref={headerRef}
      initial={false}
      animate={{
        y: prefersReducedMotion || navbarVisible ? 0 : "-100%",
        opacity: navbarVisible ? 1 : 0,
      }}
      transition={{
        duration: prefersReducedMotion ? 0.12 : navbarVisible ? 0.46 : 0.28,
        ease: [0.16, 1, 0.3, 1],
      }}
      onFocusCapture={() => setNavbarVisible(true)}
      style={{ pointerEvents: navbarVisible ? "auto" : "none" }}
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-[background-color] duration-300",
        scrolled ? "bg-[#071417]/92" : "bg-transparent"
      )}
    >
      <nav
        aria-label="Primary navigation"
        className="w-full px-6 md:px-10 h-[72px] flex items-center justify-between gap-4"
      >
        {/* Left: KERN + SYS_01 */}
        <a
          href="#hero"
          className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFF5F6] rounded-md py-1"
        >
          <span className="font-display font-black text-[15px] tracking-[0.08em] uppercase text-[#EFF5F6]">
            KERN
          </span>
          <span className="hidden sm:inline font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[#8DA2A8]">
            SYS_01
          </span>
        </a>

        {/* Center: Flat navigation tray */}
        <ul
          className="hidden md:flex items-center gap-1 p-1 rounded-full bg-[#071417]/80 border border-[rgba(239,245,246,0.12)]"
          style={{ borderColor: "oklch(0.95 0.01 210 / 0.12)" }}
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeChapter === link.chapterId;
            return (
              <li key={link.href} className="relative">
                <a
                  href={link.href}
                  className={cn(
                    "relative z-10 block font-mono-tech text-[11px] tracking-[0.12em] uppercase px-4 py-2 rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFF5F6]",
                    isActive
                      ? "text-[#EFF5F6]"
                      : "text-[#8DA2A8] hover:text-[#EFF5F6]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[oklch(0.95_0.01_210/0.11)] -z-10"
                    />
                  )}
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: Solid ice-white pill CTA + mobile trigger */}
        <div className="flex items-center gap-3">
          <a
            href="#configurator"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#EFF5F6] text-[#071417] font-mono-tech text-[11px] font-semibold tracking-[0.1em] uppercase px-5 py-2.5 hover:bg-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFF5F6]"
          >
            PRE-ORDER · $490
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden p-2.5 rounded-lg bg-[#071417]/80 border border-[rgba(239,245,246,0.12)] text-[#EFF5F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFF5F6]"
            style={{ borderColor: "oklch(0.95 0.01 210 / 0.12)" }}
          >
            <BlurredIconSwap
              active={mobileOpen}
              activeIcon={<X className="w-5 h-5" strokeWidth={1.5} />}
              inactiveIcon={<Menu className="w-5 h-5" strokeWidth={1.5} />}
              className="w-5 h-5"
            />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="md:hidden fixed inset-x-0 top-[72px] bottom-0 min-h-[100vh] min-h-[100dvh] overflow-y-auto bg-[#071417] border-t border-b border-[rgba(239,245,246,0.12)]"
          >
            <div className="px-6 py-6 flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "font-mono-tech text-[12px] tracking-[0.12em] uppercase py-3 px-4 rounded-xl border transition-colors",
                    activeChapter === link.chapterId
                      ? "text-[#EFF5F6] bg-white/10 border-white/20"
                      : "text-[#8DA2A8] border-transparent"
                  )}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#configurator"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-[#EFF5F6] text-[#071417] font-mono-tech min-h-[44px] px-6 text-[11px] font-semibold tracking-[0.1em] uppercase"
              >
                PRE-ORDER · $490
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
