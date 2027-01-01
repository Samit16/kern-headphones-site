"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, Check, Copy } from "lucide-react";
import { BlurredIconSwap } from "@/components/visuals/BlurredIconSwap";
import styles from "./BentoSpecs.module.css";

const SIGNAL_MODES = [
  {
    id: "wired-usbc",
    label: "WIRED USB-C DAC",
    nodes: [
      "SOURCE DEVICE",
      "USB-C DIGITAL INPUT",
      "ONBOARD DAC (192 kHz / 24-bit)",
      "40 mm DYNAMIC DRIVER",
    ],
    note:
      "Bit-exact wired PCM input up to 192 kHz / 24-bit with simultaneous charging support. Frequency response rated 20 Hz–40 kHz in wired mode.",
  },
  {
    id: "wireless-anc",
    label: "WIRELESS ANC",
    nodes: [
      "SOURCE DEVICE",
      "WIRELESS TRANSCEIVER",
      "HYBRID ANC DSP (up to 45 dB)",
      "40 mm DYNAMIC DRIVER",
    ],
    note:
      "Closed-back sealed acoustic chamber paired with dual-feed hybrid active noise reduction. Up to 48 hours wireless playback (ANC off / standard level).",
  },
  {
    id: "passive-bypass",
    label: "PASSIVE 3.5 mm BYPASS",
    nodes: [
      "ANALOG SOURCE",
      "3.5 mm TRS INPUT",
      "DIRECT HARDWIRE BYPASS",
      "40 mm DYNAMIC DRIVER",
    ],
    note:
      "Direct analog connection bypassing internal DSP and wireless stages for zero-battery studio monitoring.",
  },
] as const;

const KEY_READOUTS = [
  ["40 mm", "Beryllium-coated dynamic transducer"],
  ["265 g", "CNC-machined aluminum chassis"],
  ["Up to 48 h", "Wireless playback (ANC off, standard volume)"],
  ["Up to 45 dB", "Hybrid active noise reduction"],
] as const;

const SPEC_GROUPS = [
  {
    title: "Acoustic architecture",
    rows: [
      ["Enclosure", "Closed-back sealed dynamic monitor"],
      ["Driver", "40 mm beryllium-coated dynamic transducer"],
      ["Frequency response", "20 Hz–40 kHz (wired USB-C / analog mode)"],
      ["Noise reduction", "Hybrid ANC, up to 45 dB attenuation"],
      ["Tuning profile", "Stereo reference tuning"],
    ],
  },
  {
    title: "Signal & connectivity",
    rows: [
      ["Wired digital", "USB-C audio, up to 192 kHz / 24-bit PCM"],
      ["Wired analog", "3.5 mm TRS direct passive bypass"],
      // Codec details remain unverified; make no codec-specific claim.
      ["Wireless audio", "Bluetooth wireless"],
    ],
  },
  {
    title: "Power & runtime",
    rows: [
      ["Battery runtime", "Up to 48 hours wireless (ANC off, standard playback)"],
      ["Charging interface", "USB-C"],
    ],
  },
  {
    title: "Materials & mechanics",
    rows: [
      ["Housings & yoke", "CNC-machined anodized aluminum"],
      ["Cushions & headband", "Matte black lambskin over molded foam"],
      ["Total mass", "265 g"],
    ],
  },
] as const;

const SPEC_SUMMARY = [
  "KERN SYS_01 · REV A",
  "",
  ...SPEC_GROUPS.flatMap(({ title, rows }) => [
    title,
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
  ]),
  "Specifications reflect current SYS_01 production targets. Final impedance, sensitivity, and ANC-on runtime measurements will be published ahead of batch dispatch.",
].join("\n");

const SPEC_FOOTNOTE =
  "Specifications reflect current SYS_01 production targets. Final impedance, sensitivity, and ANC-on runtime measurements will be published ahead of batch dispatch.";

export function BentoSpecs() {
  const [activeModeIndex, setActiveModeIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeMode = SIGNAL_MODES[activeModeIndex];

  useEffect(
    () => () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    },
    [],
  );

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex = index;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = (index + 1) % SIGNAL_MODES.length;
        break;
      case "ArrowLeft":
        nextIndex = (index - 1 + SIGNAL_MODES.length) % SIGNAL_MODES.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = SIGNAL_MODES.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActiveModeIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  const handleCopySpecs = async () => {
    setCopyError("");

    try {
      await navigator.clipboard.writeText(SPEC_SUMMARY);
      setCopied(true);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
      setCopyError(
        "Could not copy. Check clipboard permissions and try again.",
      );
    }
  };

  return (
    <section
      id="bento-specs"
      data-chapter="bento-specs"
      className={styles.section}
    >
      <span id="specs" className="absolute" aria-hidden="true" />
      <div className={`kern-container ${styles.container}`}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>Signal path &amp; engineering data</p>
          <h2 className={`font-display ${styles.heading}`}>
            Acoustic path &amp; specifications
          </h2>
          <p className={styles.intro}>
            Three hardware signal paths route audio directly to the matched 40
            mm beryllium-coated dynamic drivers depending on your source.
          </p>
        </header>

        <section
          className={styles.signalStrip}
          aria-label="Selectable signal paths"
        >
          <div className={styles.tabScroller}>
            <div className={styles.tabList} role="tablist" aria-label="Signal mode">
              {SIGNAL_MODES.map((mode, index) => (
                <button
                  key={mode.id}
                  ref={(element) => {
                    tabRefs.current[index] = element;
                  }}
                  id={`signal-tab-${mode.id}`}
                  type="button"
                  role="tab"
                  aria-selected={activeModeIndex === index}
                  aria-controls="signal-mode-panel"
                  tabIndex={activeModeIndex === index ? 0 : -1}
                  className={styles.tab}
                  onClick={() => setActiveModeIndex(index)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>

          <div
            id="signal-mode-panel"
            className={styles.modePanel}
            role="tabpanel"
            aria-labelledby={`signal-tab-${activeMode.id}`}
            tabIndex={0}
          >
            <div
              className={styles.flowScroller}
              role="region"
              aria-label={`${activeMode.label} signal routing`}
              tabIndex={0}
            >
              <div className={styles.flow}>
                {activeMode.nodes.map((node, index) => (
                  <div className={styles.flowItem} key={`${activeMode.id}-${index}`}>
                    <div className={styles.node} data-active="true">
                      <p key={node} className={styles.nodeDescription}>
                        {node}
                      </p>
                    </div>
                    {index < activeMode.nodes.length - 1 && (
                      <ArrowRight
                        className={styles.arrow}
                        aria-hidden="true"
                        width={12}
                        height={12}
                        strokeWidth={1.35}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
            <p key={activeMode.id} className={styles.modeNote}>
              {activeMode.note}
            </p>
          </div>
        </section>

        <div className={styles.specLayout}>
          <aside className={styles.leftRail}>
            <section aria-labelledby="key-readout-heading">
              <h3 id="key-readout-heading" className={styles.railHeading}>
                Key hardware readout
              </h3>
              <dl className={styles.readoutList}>
                {KEY_READOUTS.map(([value, description]) => (
                  <div className={styles.readoutRow} key={value}>
                    <dt className={styles.readoutValue}>{value}</dt>
                    <dd className={styles.readoutDescription}>{description}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section
              className={styles.stampPanel}
              aria-labelledby="model-stamp-heading"
            >
              <svg
                className={`${styles.registrationMark} ${styles.stampInk}`}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12 1v22M1 12h22M4 4l16 16M20 4 4 20" />
              </svg>
              <h3 id="model-stamp-heading" className={styles.modelStamp}>
                KERN SYS_01 · REV A
              </h3>
              <button
                className={styles.copyButton}
                type="button"
                onClick={handleCopySpecs}
                aria-label={copied ? "Copied" : "Copy spec summary"}
              >
                <BlurredIconSwap
                  active={copied}
                  activeIcon={<Check width={14} height={14} strokeWidth={1.5} />}
                  inactiveIcon={<Copy width={14} height={14} strokeWidth={1.5} />}
                  className={styles.copyIcon}
                />
                <span>{copied ? "Copied" : "Copy spec summary"}</span>
              </button>
              <p className={styles.copyStatus} role="status" aria-live="polite">
                {copyError || (copied ? "Specifications copied." : "")}
              </p>
            </section>
          </aside>

          <section
            className={styles.specSheet}
            aria-label="SYS_01 specifications"
          >
            {SPEC_GROUPS.map((group) => (
              <section className={styles.specGroup} key={group.title}>
                <h3 className={styles.groupHeading}>{group.title}</h3>
                <dl className={styles.specRows}>
                  {group.rows.map(([label, value]) => (
                    <div className={styles.specRow} key={label}>
                      <dt className={styles.specLabel}>{label}</dt>
                      <dd className={styles.specValue}>{value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
            <p className={styles.footnote}>{SPEC_FOOTNOTE}</p>
          </section>
        </div>
      </div>
    </section>
  );
}
