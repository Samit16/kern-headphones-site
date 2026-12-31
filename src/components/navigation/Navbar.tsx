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
        scrolled ? "bg-[#071417]/82 backdrop-blur-xl" : "bg-transparent"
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

        {/* Center: Translucent glassmorphic pill container */}
        <ul className="hidden lg:flex items-center gap-1 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md px-2 py-1.5">
          {NAV_LINKS.map((link) => {
            const isActive = activeChapter === link.chapterId;
            return (
              <li key={link.href} className="relative">
                <a
                  href={link.href}
                  className={cn(
                    "relative z-10 block font-mono-tech text-[11px] tracking-[0.12em] uppercase px-4 py-1.5 rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFF5F6]",
                    isActive
                      ? "text-[#EFF5F6]"
                      : "text-[#8DA2A8] hover:text-[#EFF5F6]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white/12 -z-10"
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
            href="#expression"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#EFF5F6] text-[#071417] font-mono-tech text-[11px] font-semibold tracking-[0.1em] uppercase px-5 py-2.5 hover:bg-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFF5F6]"
          >
            PRE-ORDER — $490
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden p-2.5 rounded-full bg-white/[0.05] border border-white/10 backdrop-blur-md text-[#EFF5F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFF5F6]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Ultra-thin 1px scroll progress hairline anchored beneath header */}
      <div
        aria-hidden="true"
        className={cn(
          "w-full h-px bg-[#EFF5F6]/10 transition-opacity duration-300",
          scrolled ? "opacity-100" : "opacity-0"
        )}
      >
        <div
          className="h-full bg-[#EFF5F6]/70 origin-left will-change-transform"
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
            className="lg:hidden bg-[#071417]/96 backdrop-blur-xl border-b border-white/10"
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
                href="#expression"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-[#EFF5F6] text-[#071417] font-mono-tech min-h-[44px] px-6 text-[11px] font-semibold tracking-[0.1em] uppercase"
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
