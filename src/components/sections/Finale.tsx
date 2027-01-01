import { ArrowUpRight } from "lucide-react";
import { Footer } from "@/components/sections/Footer";

export function Finale() {
  return (
    <div>
      {/* Closing manifesto */}
      <section
        id="finale"
        data-chapter="finale"
        className="relative w-full overflow-hidden py-20 md:py-24 lg:py-28 min-h-[62svh] flex flex-col justify-center"
        style={{
          background:
            "linear-gradient(180deg, #071417 0%, #050E11 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(239,245,246,0.18) 15%, rgba(239,245,246,0.18) 85%, transparent)",
            maskImage:
              "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 65% at 50% 72% in oklch, rgba(36, 70, 83, 0.5) 0%, #071619 72%, #071619 100%)",
          }}
        />

        <div className="relative z-10 w-full px-4 md:px-10 text-center flex flex-col items-center">
          <h2
            data-finale-headline
            className="font-display font-semibold uppercase text-balance max-w-[16ch] md:max-w-[18ch] lg:max-w-[19ch] text-[clamp(2.8rem,8vw,7.5rem)] leading-[0.9] tracking-[-0.035em] pb-[0.12em]"
            style={{
              background:
                "linear-gradient(180deg, #EFF5F6 0%, #B5C7CC 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            <span
              className="block"
              style={{
                background:
                  "linear-gradient(180deg in oklch, oklch(0.96 0.008 210) 0%, oklch(0.76 0.025 205) 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              ACCURATE REPRODUCTION BUILT FOR LONG SESSIONS
            </span>
          </h2>
          <p className="max-w-[52ch] mx-auto text-[14px] leading-relaxed text-[#9DB1B6] mt-5">
            Sealed acoustic chambers, matched 40 mm beryllium-coated dynamic drivers, and balanced alloy weight designed to sit comfortably through multi-hour sessions.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#configurator"
              className="inline-flex items-center gap-2 rounded-full bg-[#EFF5F6] text-[#071417] min-h-[44px] px-6 py-3 font-mono-tech text-[11px] font-semibold tracking-[0.1em] uppercase hover:bg-white transition-[background-color,transform] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFF5F6]"
            >
              <span>PRE-ORDER · $490</span>
              <ArrowUpRight className="w-4 h-4 stroke-[1.75] mix-blend-multiply" />
            </a>

            <a
              href="#specs"
              className="inline-flex items-center justify-center rounded-full bg-[#071417]/75 text-[#EFF5F6] min-h-[44px] px-6 py-3 font-mono-tech text-[11px] tracking-[0.1em] uppercase border border-[oklch(0.95_0.01_210/0.16)] hover:border-[oklch(0.95_0.01_210/0.28)] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFF5F6]"
            >
              <span>REVIEW SPECIFICATIONS</span>
            </a>
          </div>
        </div>
      </section>

      {/* Banded 3-zone signature Footer with rising KERN dune horizon */}
      <Footer />
    </div>
  );
}
