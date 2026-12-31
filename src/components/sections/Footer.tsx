"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { ASSET_MANIFEST } from "@/data/assets";
import { FOOTER_COLUMNS } from "@/lib/constants/product";

const FOOTER_DUNES_SRC = ASSET_MANIFEST.footerDunes.currentSrc;

const SOCIAL_LINKS = [
  {
    label: "X (Twitter)",
    href: "#footer",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-[17px] h-[17px]" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "#footer",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#footer",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]" aria-hidden="true">
        <path d="M21.582 6.186a2.506 2.506 0 0 0-1.768-1.768C18.254 4 12 4 12 4s-6.254 0-7.814.418A2.506 2.506 0 0 0 2.418 6.186C2 7.746 2 12 2 12s0 4.254.418 5.814a2.506 2.506 0 0 0 1.768 1.768C5.746 20 12 20 12 20s6.254 0 7.814-.418a2.506 2.506 0 0 0 1.768-1.768C22 16.254 22 12 22 12s0-4.254-.418-5.814zM10 15.464V8.536L16 12z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#footer",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-[17px] h-[17px]" aria-hidden="true">
        <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
      </svg>
    ),
  },
  {
    label: "Discord",
    href: "#footer",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]" aria-hidden="true">
        <path d="M19.27 5.33C17.94 4.71 16.5 4.26 15 4a.09.09 0 0 0-.07.03c-.18.33-.39.76-.53 1.09a16.09 16.09 0 0 0-4.8 0c-.14-.34-.35-.76-.54-1.09-.01-.02-.04-.03-.07-.03-1.5.26-2.93.71-4.27 1.33-.01 0-.02.01-.03.02-2.72 4.07-3.47 8.03-3.1 11.95 0 .02.01.04.03.05 1.8 1.32 3.53 2.12 5.24 2.65.03.01.06 0 .07-.02.4-.55.76-1.13 1.07-1.74.02-.04 0-.08-.04-.09-.57-.22-1.11-.48-1.64-.78-.04-.02-.04-.08-.01-.11.11-.08.22-.17.33-.25.02-.02.05-.02.07-.01 3.44 1.57 7.15 1.57 10.55 0 .02-.01.05-.01.07.01.11.09.22.17.33.26.04.03.04.09-.01.11-.52.31-1.07.56-1.64.78-.04.01-.05.06-.04.09.32.61.68 1.19 1.07 1.74.03.01.06.02.09.01 1.72-.53 3.45-1.33 5.25-2.65.02-.01.03-.03.03-.05.44-4.53-.73-8.46-3.1-11.95-.01-.01-.02-.02-.04-.02zM8.52 14.91c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.84 2.12-1.89 2.12zm6.97 0c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.83 2.12-1.89 2.12z" />
      </svg>
    ),
  },
] as const;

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
      className="relative w-full bg-[#071619] text-[#F2F7F8] border-t border-[#DCEEF0]/12 overflow-x-clip"
    >
      {/* BAND 1 — Tightened Top Navigation & Drop Dispatch */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 pt-10 md:pt-12 pb-8 md:pb-10">
        <div className="flex flex-col lg:grid lg:grid-cols-[1.2fr_2.4fr_1.45fr] gap-10 lg:gap-10 items-start">
          {/* Left — Brand Anchor Block */}
          <div>
            <a
              href="#hero"
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ECF3F4] rounded-sm"
            >
              <span className="block font-display font-black text-[34px] leading-none tracking-[0.04em] uppercase text-[#F2F7F8] origin-left scale-x-[1.08]">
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

            <div className="mt-5 flex items-center gap-4">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  className="text-[#92A8AE]/90 hover:text-[#F2F7F8] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ECF3F4] rounded-sm flex items-center justify-center w-5 h-5"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Center — 4-Column Sitemap Grid */}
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

          {/* Right — Drop Dispatch Newsletter Card (top-aligned near nav headers) */}
          <div className="w-full rounded-2xl bg-[#0E2228]/55 backdrop-blur-sm border border-[#DCEEF0]/14 p-5 md:p-6">
            <h3 className="font-sans font-bold text-[12px] tracking-[0.08em] uppercase text-[#F2F7F8]">
              DROP DISPATCH
            </h3>
            <p className="mt-1.5 text-[13px] leading-[1.45] text-[#92A8AE]">
              Subscribe for limited edition drops &amp; acoustic engineering
              notes.
            </p>

            <form
              onSubmit={handleSubscribe}
              noValidate
              className="mt-4 flex items-center rounded-full h-[44px] p-1 pl-4 bg-[#142B31]/70 border border-[#DCEEF0]/18 focus-within:border-[#ECF3F4]/45 transition-colors duration-200"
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
                    <Check className="w-3.5 h-3.5" />
                    <span>JOINED</span>
                  </>
                ) : (
                  <>
                    <span>SUBSCRIBE</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>

            {status === "error" && (
              <p className="mt-2 font-mono-tech text-[11px] tracking-[0.06em] uppercase text-[#C16C72]">
                ENTER A VALID EMAIL ADDRESS
              </p>
            )}
            {status === "subscribed" && (
              <p className="mt-2 font-mono-tech text-[11px] tracking-[0.06em] uppercase text-[#D6E0E2]">
                SUBSCRIBED — CHECK INBOX
              </p>
            )}
          </div>
        </div>
      </div>

      {/* BAND 2 — Tightened Divider & Meta Strip with Uniform Payment Badges */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="border-t border-[#DCEEF0]/14 py-4 md:py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-[11.5px] md:text-[12px] tracking-[0.04em] uppercase text-[#92A8AE]/85">
            © 2026 KERN AUDIO SYSTEMS.
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p className="text-[11.5px] tracking-[0.08em] uppercase text-[#92A8AE]/85">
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

      {/* BAND 3 — Tight Panoramic Rising KERN Wordmark + Ribbed Dune Occlusion */}
      <div className="relative w-full h-[290px] sm:h-[330px] lg:h-[370px] xl:h-[400px] overflow-hidden bg-[#071619]">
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
              "linear-gradient(180deg, #071619 0%, rgba(7, 22, 25, 0.65) 45%, transparent 100%)",
          }}
        />

        {/* Aspect-locked 1918:820 inner stage shifted down to reclaim dark sky headroom above dunes */}
        <div className="absolute inset-x-0 bottom-[-31%] w-full aspect-[1918/820]">
          {/* z-0 — Base Landscape Image */}
          <Image
            src={FOOTER_DUNES_SRC}
            alt="KERN nocturnal acoustic dune landscape with listening pavilion and concrete arch"
            fill
            sizes="100vw"
            className="object-cover object-bottom select-none pointer-events-none z-0"
          />

          {/* z-10 — Soft Atmospheric Horizon Glow (BEHIND KERN) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10"
            style={{
              background:
                "radial-gradient(ellipse 58% 36% at 50% 56%, rgba(168, 200, 208, 0.20), transparent 72%)",
            }}
          />

          {/* z-20 — Unclipped Bright Solid KERN Wordmark (~80-85% above dunes, bottom ~15-20% behind) */}
          <div
            data-footer-kern
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-x-0 top-[23%] flex justify-center z-20 will-change-transform"
          >
            <span
              className="font-display font-black uppercase text-[clamp(4.2rem,13.5vw,15.5rem)] leading-[0.82] tracking-[-0.03em] bg-clip-text text-transparent origin-center scale-x-[1.48]"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, #EFF5F6 0%, #DCE6E9 55%, #C8D7DB 100%)",
              }}
            >
              KERN
            </span>
          </div>

          {/* z-30 — Foreground Dune Ridge Occlusion (Exact 1:1 clipped duplicate image) */}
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

          {/* z-30 — Subtle low-lying mist strictly near the bottom horizon line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[46%] h-[16%] z-30"
            style={{
              background:
                "radial-gradient(ellipse 34% 60% at 25% 65%, rgba(176, 204, 212, 0.14), transparent 72%), radial-gradient(ellipse 36% 60% at 75% 60%, rgba(176, 204, 212, 0.12), transparent 72%)",
            }}
          />

          {/* z-40 — Pinned Technical Micro-Annotations in calm dark zones */}
          <span
            aria-hidden="true"
            className="hidden sm:block pointer-events-none select-none absolute z-40 font-mono-tech text-[10.5px] md:text-[11px] tracking-[0.12em] uppercase text-[#DCEAEF]/85 drop-shadow-[0_1px_4px_rgba(4,12,15,0.9)]"
            style={{ left: "23.5%", top: "52%" }}
          >
            20HZ — 40KHZ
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
            36.4°N 117.6°E
          </span>
        </div>
      </div>
    </footer>
  );
}
