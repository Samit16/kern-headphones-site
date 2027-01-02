"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { ASSET_MANIFEST } from "@/data/assets";
import { FOOTER_COLUMNS } from "@/lib/constants/product";
import { BlurredIconSwap } from "@/components/visuals/BlurredIconSwap";

const FOOTER_DUNES_SRC = ASSET_MANIFEST.footerDunes.currentSrc;

const SOCIAL_LINKS = [
  { label: "X (Twitter)", href: "#footer", icon: "x" },
  { label: "Instagram", href: "#footer", icon: "instagram" },
  { label: "YouTube", href: "#footer", icon: "youtube" },
  { label: "LinkedIn", href: "#footer", icon: "linkedin" },
  { label: "Discord", href: "#footer", icon: "discord" },
] as const;

function SocialIcon({ icon }: { icon: (typeof SOCIAL_LINKS)[number]["icon"] }) {
  if (icon === "x") {
    return (
      <svg viewBox="0 0 24 24" className="w-[16px] h-[16px]" fill="currentColor" aria-hidden="true">
        <path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.24l-4.89-6.39L6.48 22H3.36l7.25-8.29L2.98 2h6.4l4.42 5.84L18.9 2Zm-1.1 17.84h1.72L8.44 4.05H6.61l11.19 15.79Z" />
      </svg>
    );
  }
  if (icon === "instagram") {
    return (
      <svg viewBox="0 0 24 24" className="w-[17px] h-[17px]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.35" cy="6.65" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (icon === "youtube") {
    return (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="currentColor" aria-hidden="true">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
      </svg>
    );
  }
  if (icon === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" className="w-[17px] h-[17px]" fill="currentColor" aria-hidden="true">
        <path d="M5.3 7.9H2.2V21h3.1V7.9ZM3.75 2.2a1.85 1.85 0 1 0 0 3.7 1.85 1.85 0 0 0 0-3.7ZM21.8 13.2c0-4-2.1-5.7-5-5.7-2.3 0-3.3 1.3-3.9 2.1V7.9H9.8V21h3.1v-6.5c0-1.7.3-3.4 2.5-3.4 2.1 0 2.1 2 2.1 3.5V21h3.1l.2-7.8Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="currentColor" aria-hidden="true">
      <path d="M20 5.2A19 19 0 0 0 15.3 4l-.5 1a17 17 0 0 0-5.6 0L8.7 4A19 19 0 0 0 4 5.2C1.5 9.4.8 13.5 1.1 17.5a18.7 18.7 0 0 0 5.7 2.9l1.4-2.2a11.5 11.5 0 0 1-2.2-1.1l.5-.4a13.5 13.5 0 0 0 11 0l.5.4a11.5 11.5 0 0 1-2.2 1.1l1.4 2.2a18.7 18.7 0 0 0 5.7-2.9c.4-4.6-.7-8.7-2.9-12.3ZM8.7 15.2c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Zm6.6 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Z" />
    </svg>
  );
}

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "subscribed">("idle");

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      return;
    }
    setStatus("subscribed");
    setEmail("");
  };

  return (
    <footer
      id="footer"
      data-chapter="footer"
      className="relative w-full bg-transparent text-[#F2F7F8] overflow-x-clip"
    >
      {/* BAND 1 · Top Navigation and Drop Dispatch */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 pt-10 md:pt-12 pb-8 md:pb-10">
        <div className="flex flex-col lg:grid lg:grid-cols-[1.2fr_2.4fr_1.45fr] gap-10 lg:gap-10 items-start">
          {/* Left: Brand anchor block */}
          <div>
            <a
              href="#hero"
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ECF3F4] rounded-sm"
            >
              <span className="block font-display font-bold text-[34px] leading-none tracking-[0.04em] uppercase text-[#F2F7F8] origin-left scale-x-[1.08]">
                KERN
              </span>
              <span className="block mt-1.5 font-sans font-normal text-[10.5px] leading-none tracking-[0.22em] uppercase text-[#92A8AE]">
                AUDIO SYSTEMS
              </span>
            </a>

            <p className="mt-4 max-w-[250px] text-[13.5px] leading-[1.5] text-[#92A8AE]">
              Selected acoustic tools built for focused creators &amp; sound
              engineers.
            </p>

            <div className="mt-5 flex items-center gap-3">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  className="text-[#92A8AE]/90 hover:text-[#F2F7F8] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ECF3F4] rounded-sm flex items-center justify-center w-6 h-6"
                >
                  <SocialIcon icon={item.icon} />
                </a>
              ))}
            </div>
          </div>

          {/* Center: Sitemap grid */}
          <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-8 lg:gap-6">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="font-sans font-bold text-[12px] tracking-[0.08em] uppercase text-[#F2F7F8] mb-3">
                  {col.heading}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-[13.5px] md:text-[14px] font-normal text-[#92A8AE] hover:text-[#F2F7F8] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#ECF3F4] rounded-sm"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Right: Drop dispatch newsletter card */}
          <div className="w-full rounded-2xl bg-[#0E2228]/55 border border-[rgba(239,245,246,0.09)] p-5 md:p-6">
            <h3 className="font-sans font-bold text-[12px] tracking-[0.08em] uppercase text-[#F2F7F8]">
              DROP DISPATCH
            </h3>
            <p className="mt-1.5 text-[13px] leading-[1.45] text-[#92A8AE]">
              Subscribe for product updates and acoustic engineering notes.
            </p>

            <form
              onSubmit={handleSubscribe}
              noValidate
              className="mt-4 flex items-center rounded-full h-[44px] p-1 pl-4 bg-[#142B31]/70 border border-[rgba(239,245,246,0.09)] focus-within:border-[rgba(239,245,246,0.18)] transition-colors duration-200"
            >
              <label htmlFor="kern-drop-dispatch" className="sr-only">
                Enter email address
              </label>
              <input
                id="kern-drop-dispatch"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder="Enter email address"
                className="flex-1 min-w-0 bg-transparent border-0 outline-none text-[13px] text-[#ECF3F4] placeholder:text-[#92A8AE]/75"
              />
              <button
                type="submit"
                className="shrink-0 h-full px-4.5 rounded-full bg-[#E9F1F2] hover:bg-white text-[#071619] text-[11px] font-bold tracking-[0.08em] uppercase inline-flex items-center gap-1.5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ECF3F4]"
              >
                {status === "subscribed" ? (
                  <>
                    <BlurredIconSwap
                      active
                      activeIcon={<Check className="w-3.5 h-3.5" strokeWidth={1.5} />}
                      inactiveIcon={<ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />}
                      className="w-3.5 h-3.5"
                    />
                    <span>JOINED</span>
                  </>
                ) : (
                  <>
                    <span>SUBSCRIBE</span>
                    <BlurredIconSwap
                      active={false}
                      activeIcon={<Check className="w-3.5 h-3.5" strokeWidth={1.5} />}
                      inactiveIcon={<ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />}
                      className="w-3.5 h-3.5"
                    />
                  </>
                )}
              </button>
            </form>

            {status === "error" && (
              <p className="mt-2 font-mono-tech text-[11px] tracking-[0.06em] uppercase text-[#B9785B]">
                ENTER A VALID EMAIL ADDRESS
              </p>
            )}
            {status === "subscribed" && (
              <p className="mt-2 font-mono-tech text-[11px] tracking-[0.06em] uppercase text-[#D6E0E2]">
                SUBSCRIBED · CHECK INBOX
              </p>
            )}
          </div>
        </div>
      </div>

      {/* BAND 2: Divider and meta strip */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="border-t border-[#DCEEF0]/14 py-4 md:py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="font-mono-tech text-[11.5px] md:text-[12px] tracking-[0.14em] uppercase text-[#92A8AE]/85">
            © 2026 KERN AUDIO SYSTEMS.
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p className="font-mono-tech text-[11.5px] tracking-[0.14em] uppercase text-[#92A8AE]/85">
              DESIGN &amp; ENGINEERING BY KERN STUDIO
            </p>

            {/* 4 uniform monochrome rounded-rect payment badges */}
            <div className="flex items-center gap-2" aria-label="Accepted payment methods">
              <span className="h-[22px] min-w-[38px] px-2 rounded-[4px] bg-[#A8BCC2]/55 text-[#09181C] font-sans font-extrabold text-[9.5px] tracking-[0.04em] inline-flex items-center justify-center">
                VISA
              </span>
              <span
                className="h-[22px] min-w-[38px] px-2 rounded-[4px] bg-[#A8BCC2]/55 inline-flex items-center justify-center"
                aria-label="Mastercard"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#09181C]/85" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#09181C]/45 -ml-1" />
              </span>
              <span className="h-[22px] min-w-[38px] px-2 rounded-[4px] bg-[#A8BCC2]/55 text-[#09181C] font-sans font-extrabold text-[9px] tracking-[0.02em] inline-flex items-center justify-center">
                AMEX
              </span>
              <span className="h-[22px] min-w-[38px] px-2 rounded-[4px] bg-[#A8BCC2]/55 text-[#09181C] font-sans font-semibold text-[9.5px] inline-flex items-center justify-center gap-0.5">
                <svg viewBox="0 0 14 17" fill="currentColor" className="w-2.5 h-2.5" aria-hidden="true">
                  <path d="M11.6 9c0-2 1.6-3 1.7-3.1-.9-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7-.6 0-1.6-.7-2.6-.7-1.3 0-2.6.8-3.3 2-1.4 2.4-.4 6 1 8 .7 1 1.5 2 2.5 2s1.4-.6 2.6-.6c1.2 0 1.5.6 2.6.6 1.1 0 1.8-1 2.4-2 .8-1.1 1.1-2.2 1.1-2.3 0 0-2.1-.8-2.1-3zM9.6 3.1c.6-.7 1-1.7.8-2.7-.8 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 2-.5 2.6-1.2z" />
                </svg>
                <span>Pay</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* BAND 3: Panoramic KERN wordmark seated cleanly just above the dune peaks */}
      <div className="relative w-full h-[290px] sm:h-[330px] lg:h-[370px] xl:h-[400px] overflow-hidden bg-transparent">
        {/* Hidden SVG clipPath traced along exact horizon ridge of public/images/Footer kern.png */}
        <svg aria-hidden="true" className="absolute w-0 h-0 overflow-hidden">
          <defs>
            <clipPath id="kern-dune-ridge-mask" clipPathUnits="objectBoundingBox">
              <path d="M 0 0.50 L 0.04 0.47 L 0.08 0.44 L 0.14 0.48 L 0.18 0.46 L 0.22 0.49 L 0.29 0.45 L 0.35 0.48 L 0.40 0.44 L 0.46 0.48 L 0.52 0.50 L 0.58 0.49 L 0.62 0.46 L 0.69 0.50 L 0.77 0.47 L 0.83 0.48 L 0.89 0.43 L 0.95 0.47 L 1 0.48 L 1 1 L 0 1 Z" />
            </clipPath>
          </defs>
        </svg>

        {/* z-10: Seamless top sky-fade scrim anchored to outer Band 3 top edge (BEHIND KERN) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[44%] z-10"
          style={{
            background:
              "linear-gradient(180deg in oklch, var(--kern-void-slate) 0%, rgba(6, 14, 18, 0.65) 45%, transparent 100%)",
          }}
        />

        {/* Aspect-locked 1918:820 inner stage shifted down to reclaim dark sky headroom above dunes */}
        <div className="absolute inset-x-0 bottom-[-31%] w-full aspect-[1918/820]">
          {/* z-0: Base landscape image */}
          <Image
            src={FOOTER_DUNES_SRC}
            alt="KERN nocturnal acoustic dune landscape with listening pavilion and concrete arch"
            fill
            sizes="100vw"
            className="object-cover object-bottom select-none pointer-events-none z-0"
          />

          {/* z-10: Atmospheric horizon glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10"
            style={{
              background:
                "radial-gradient(ellipse 58% 36% at 50% 56% in oklch, rgba(168, 200, 208, 0.20), transparent 72%)",
            }}
          />

          {/* z-20: Monumental KERN wordmark towering wide and nested into the dune ridge */}
          <div
            data-footer-kern
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-x-0 top-[27%] flex justify-center z-20 will-change-transform"
          >
            <span
              className="font-display font-bold uppercase text-[clamp(5.2rem,17.5vw,21rem)] leading-[1.15] -translate-y-12 tracking-[-0.03em] bg-clip-text text-transparent origin-center scale-x-[1.22]"
              style={{
                backgroundImage:
                  "linear-gradient(180deg in oklch, #EFF5F6 0%, #DCE6E9 55%, #C8D7DB 100%)",
              }}
            >
              KERN
            </span>
          </div>

          {/* z-30: Foreground dune ridge occlusion */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30"
            style={{ clipPath: "url(#kern-dune-ridge-mask)" }}
          >
            <Image
              src={FOOTER_DUNES_SRC}
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-bottom select-none"
            />
          </div>

          {/* z-30: Low-lying horizon mist */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[46%] h-[16%] z-30"
            style={{
              background:
                "radial-gradient(ellipse 34% 60% at 25% 65% in oklch, rgba(176, 204, 212, 0.14), transparent 72%), radial-gradient(ellipse 36% 60% at 75% 60% in oklch, rgba(176, 204, 212, 0.12), transparent 72%)",
            }}
          />

          {/* z-40: Pinned technical micro-annotations */}
          <span
            aria-hidden="true"
            className="hidden sm:block pointer-events-none select-none absolute z-40 font-mono-tech text-[10.5px] md:text-[11px] tracking-[0.12em] uppercase text-[#DCEAEF]/85 drop-shadow-[0_1px_4px_rgba(4,12,15,0.9)]"
            style={{ left: "23.5%", top: "52%" }}
          >
            20HZ–40KHZ WIRED
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:block pointer-events-none select-none absolute z-40 font-mono-tech text-[10.5px] md:text-[11px] tracking-[0.12em] uppercase text-[#DCEAEF]/85 drop-shadow-[0_1px_4px_rgba(4,12,15,0.9)]"
            style={{ left: "79.8%", top: "48.5%" }}
          >
            {"SYS_01 // SOUNDSCAPE"}
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:block pointer-events-none select-none absolute z-40 font-mono-tech text-[10.5px] md:text-[11px] tracking-[0.12em] uppercase text-[#DCEAEF]/85 drop-shadow-[0_1px_4px_rgba(4,12,15,0.9)]"
            style={{ left: "59.5%", top: "65.5%" }}
          >
            WIRED REFERENCE MONITOR
          </span>
        </div>
      </div>
    </footer>
  );
}