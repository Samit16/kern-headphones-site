"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, Check, Copy, X } from "lucide-react";
import { ASSET_MANIFEST } from "@/data/assets";
import { BlurredIconSwap } from "@/components/visuals/BlurredIconSwap";
import styles from "./BentoSpecs.module.css";

const SIGNAL_MODES = [
  {
    id: "usb-c-dac",
    label: "USB-C DAC",
    description: "Bit-exact wired PCM up to 192 kHz / 24-bit, rated 20 Hz–40 kHz.",
  },
  {
    id: "wireless-anc",
    label: "Wireless ANC",
    description: "Closed-back sealed chamber with hybrid noise reduction up to 45 dB.",
  },
  {
    id: "35-mm-bypass",
    label: "3.5 mm Bypass",
    description: "Direct passive analog connection bypassing internal DSP and battery.",
  },
] as const;

const SPEC_SUMMARY = [
  "KERN SYS_01",
  "40 mm beryllium-coated driver",
  "265 g CNC aluminum chassis",
  "48 h wireless playback",
  "-45 dB hybrid ANC",
  "20 Hz–40 kHz wired response",
  "24-bit / 192 kHz wired USB-C audio",
  "USB-C / 3.5 mm inputs",
  "Housing and yoke: CNC-machined anodized aluminum",
  "Cushions: matte black lambskin",
  "Impedance, sensitivity, and ANC-on runtime measurements publish ahead of batch dispatch.",
].join("\n");

const LEDGER = [
  {
    title: "Acoustic",
    rows: [
      ["Enclosure", "Closed-back sealed dynamic"],
      ["Driver", "40 mm beryllium-coated"],
      ["Frequency response", "20 Hz–40 kHz, wired"],
      ["Noise reduction", "Hybrid ANC, up to 45 dB"],
    ],
  },
  {
    title: "Connectivity",
    rows: [
      ["Wired digital", "USB-C PCM, 192 kHz / 24-bit"],
      ["Wired analog", "3.5 mm TRS passive bypass"],
    ],
  },
  {
    title: "Power & Build",
    rows: [
      ["Battery runtime", "Up to 48 h wireless, ANC off"],
      ["Housing & yoke", "CNC-machined anodized aluminum"],
      ["Cushions", "Matte black lambskin"],
      ["Total mass", "265 g"],
    ],
  },
] as const;

export function BentoSpecs() {
  const [activeMode, setActiveMode] = useState(0);
  const [copied, setCopied] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const drawerRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (copyTimer.current) clearTimeout(copyTimer.current);
  }, []);

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % SIGNAL_MODES.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + SIGNAL_MODES.length) % SIGNAL_MODES.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = SIGNAL_MODES.length - 1;
    else return;
    event.preventDefault();
    setActiveMode(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  const openDrawer = () => {
    drawerRef.current?.showModal();
    requestAnimationFrame(() => closeRef.current?.focus());
  };

  const closeDrawer = () => drawerRef.current?.close();

  const handleDrawerClose = () => triggerRef.current?.focus();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SPEC_SUMMARY);
      setCopied(true);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="bento-specs" data-chapter="bento-specs" className={styles.section}>
      <span id="specs" className="absolute" aria-hidden="true" />
      <div className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>SYS_01</p>
          <h2 className={`font-display ${styles.heading}`}>
            ACOUSTIC ARCHITECTURE
          </h2>
        </header>

        <div className={styles.focalStage}>
          <div className={styles.imageStage}>
            <Image
              src={ASSET_MANIFEST.headphoneExploded.currentSrc}
              alt="Exploded Obsidian Slate SYS_01 earcup assembly"
              fill
              sizes="(max-width: 1023px) 100vw, 58vw"
              priority={false}
              className={styles.cutawayImage}
            />
          </div>

          <div className={styles.details}>
            <dl className={styles.heroFigures}>
              <div>
                <dt>40 mm</dt>
                <dd>Beryllium-coated driver</dd>
              </div>
              <div>
                <dt>265 g</dt>
                <dd>CNC aluminum chassis</dd>
              </div>
              <div>
                <dt>48 h</dt>
                <dd>Wireless playback</dd>
              </div>
              <div>
                <dt>-45 dB</dt>
                <dd>Hybrid ANC</dd>
              </div>
            </dl>

            <div className={styles.divider} />

            <dl className={styles.microRow}>
              <div>
                <dt>RESPONSE</dt>
                <dd>20 Hz–40 kHz</dd>
              </div>
              <div>
                <dt>WIRED AUDIO</dt>
                <dd>24-bit / 192 kHz</dd>
              </div>
              <div>
                <dt>INPUTS</dt>
                <dd>USB-C / 3.5 mm</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className={styles.bottomRail}>
          <div className={styles.selectorGroup}>
            <div className={styles.tabList} role="tablist" aria-label="Signal mode">
              {SIGNAL_MODES.map((mode, index) => (
                <button
                  key={mode.id}
                  ref={(element) => { tabRefs.current[index] = element; }}
                  id={`signal-tab-${mode.id}`}
                  type="button"
                  role="tab"
                  aria-selected={activeMode === index}
                  aria-controls="signal-mode-description"
                  tabIndex={activeMode === index ? 0 : -1}
                  className={styles.tab}
                  onClick={() => setActiveMode(index)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                >
                  {mode.label}
                </button>
              ))}
            </div>
            <p
              id="signal-mode-description"
              className={styles.modeDescription}
              role="tabpanel"
              aria-labelledby={`signal-tab-${SIGNAL_MODES[activeMode].id}`}
              key={SIGNAL_MODES[activeMode].id}
            >
              {SIGNAL_MODES[activeMode].description}
            </p>
          </div>

          <button ref={triggerRef} type="button" className={`${styles.drawerTrigger} kern-liquid-glass`} onClick={openDrawer}>
            <span>Full specifications</span>
            <ArrowRight width={16} height={16} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>

      <dialog
        ref={drawerRef}
        className={styles.drawer}
        aria-label="SYS_01 full specifications"
        onClose={handleDrawerClose}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDrawer();
        }}
      >
        <div className={styles.drawerHeader}>
          <h3>SYS_01 SPECIFICATIONS</h3>
          <button ref={closeRef} type="button" className={styles.closeButton} onClick={closeDrawer} aria-label="Close specifications">
            <X width={18} height={18} strokeWidth={1.5} />
          </button>
        </div>

        <div className={styles.drawerBody}>
          {LEDGER.map((group) => (
            <section className={styles.ledgerGroup} key={group.title}>
              <h4>{group.title}</h4>
              {group.rows.map(([label, value]) => (
                <dl key={label} className={styles.ledgerRow}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </dl>
              ))}
            </section>
          ))}
          <p className={styles.footnote}>
            Impedance, sensitivity, and ANC-on runtime measurements publish ahead of batch dispatch.
          </p>
        </div>

        <div className={styles.drawerFooter}>
          <button type="button" className={`${styles.copyButton} kern-liquid-glass`} onClick={handleCopy}>
            <BlurredIconSwap
              active={copied}
              activeIcon={<Check width={16} height={16} strokeWidth={1.75} />}
              inactiveIcon={<Copy width={16} height={16} strokeWidth={1.75} />}
              className={styles.copyIcon}
            />
            <span>{copied ? "Copied" : "Copy spec summary"}</span>
          </button>
        </div>
      </dialog>
    </section>
  );
}
