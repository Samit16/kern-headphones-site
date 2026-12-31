"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants/product";
import { cn } from "@/lib/utils/cn";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeChapter, setActiveChapter] = useState<string>("editorial-stats");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const max =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      setScrollProgress(Math.min(1, Math.max(0, y / max)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.chapterId);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveChapter(entry.target.id);
          }
        }
      },
      { rootMargin: "-38% 0px -45% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-[background-color,backdrop-filter] duration-300",
        scrolled ? "bg-[#060E12]/82 backdrop-blur-xl" : "bg-transparent"
      )}
    >
      <nav
        aria-label="Primary navigation"
        className="kern-container h-[72px] flex items-center justify-between gap-4"
      >
        {/* Left: Brand wordmark + readable SYS_01 */}
        <a
          href="#hero"
          className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEF4F6] rounded-md py-1"
        >
          <span className="font-display font-extrabold text-[15px] tracking-[0.26em] uppercase text-[#EEF4F6]">
            KERN
          </span>
          <span className="hidden sm:inline kern-mono-tag text-[11px] text-[#A2B2B6]/85">
            SYS_01
          </span>
        </a>

        {/* Center: Larger, cleaner frosted pill dock with subtle active highlight */}
        <ul className="hidden lg:flex items-center gap-1 rounded-full kern-glass px-1.5 py-1.5">
          {NAV_LINKS.map((link) => {
            const isActive = activeChapter === link.chapterId;
            return (
              <li key={link.href} className="relative">
                <a
                  href={link.href}
                  className={cn(
                    "relative z-10 block font-mono-tech text-[12px] tracking-[0.08em] uppercase px-4 py-1.5 rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEF4F6]",
                    isActive
                      ? "text-[#EEF4F6] font-medium"
                      : "text-[#D6E0E2]/70 hover:text-[#EEF4F6]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#EEF4F6]/14 border border-[#EEF4F6]/22 -z-10"
                    />
                  )}
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: Single highest-contrast pill CTA + mobile trigger */}
        <div className="flex items-center gap-3">
          <a
            href="#expression"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#EEF4F6] text-[#060E12] min-h-[42px] px-6 text-[12px] font-bold uppercase tracking-[0.12em] hover:bg-[#D6E0E2] hover:translate-y-[-1px] transition-[background-color,transform] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEF4F6]"
          >
            PRE-ORDER — $490
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden p-2.5 rounded-full kern-glass text-[#EEF4F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEF4F6]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Ultra-thin 1px scroll progress hairline anchored beneath header */}
      <div
        aria-hidden="true"
        className={cn(
          "w-full h-px bg-[#EEF4F6]/10 transition-opacity duration-300",
          scrolled ? "opacity-100" : "opacity-0"
        )}
      >
        <div
          className="h-full bg-[#EEF4F6]/70 origin-left will-change-transform"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden bg-[#060E12]/96 backdrop-blur-xl border-b border-[#EEF4F6]/15"
          >
            <div className="kern-container py-6 flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "font-mono-tech text-[13px] tracking-[0.08em] uppercase py-3 px-4 rounded-xl border transition-colors",
                    activeChapter === link.chapterId
                      ? "text-[#EEF4F6] bg-[#102F38]/70 border-[#EEF4F6]/25"
                      : "text-[#D6E0E2]/75 border-transparent"
                  )}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#expression"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-[#EEF4F6] text-[#060E12] min-h-[46px] px-6 text-[12px] font-bold uppercase tracking-[0.12em]"
              >
                PRE-ORDER — $490
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
