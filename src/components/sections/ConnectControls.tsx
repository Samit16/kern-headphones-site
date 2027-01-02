import Image from "next/image";
import { ArrowRight } from "lucide-react";
import styles from "./ConnectControls.module.css";

const FEATURES = [
  {
    title: "SOUND CUSTOMIZATION",
    description: "10-band EQ and saved reference presets",
  },
  {
    title: "ADAPTIVE ANC",
    description: "Isolation, ambient, and transparency modes",
  },
  {
    title: "TOUCH GESTURES",
    description: "Swipe, tap, and programmable hold actions",
  },
  {
    title: "POWER & CONNECTIVITY",
    description: "48-hour battery (ANC off) and multipoint",
  },
] as const;

export function ConnectControls() {
  return (
    <section
      id="controls"
      data-chapter="controls"
      aria-labelledby="controls-title"
      className={styles.section}
    >
      <span id="carousel" className={styles.anchor} aria-hidden="true" />
      <div className={styles.container}>
        <header className={styles.masthead}>
          <p className={styles.eyebrow}>SYS_01 // INTELLIGENCE &amp; CONTROLS</p>
          <h2 id="controls-title" className={styles.heading}>
            TOTAL SONIC CONTROL
          </h2>
        </header>

        <div className={styles.featureSplit}>
          <div className={styles.imageStage}>
            <Image
              src="/images/headphone_smartphone_mockup.png"
              alt="KERN SYS_01 Obsidian Slate headphones paired with a smartphone running the SYS_01 / CONNECT companion app"
              width={2048}
              height={2048}
              loading="lazy"
              decoding="async"
              className={styles.mockup}
            />
          </div>

          <div className={styles.editorialCopy}>
            <p className={styles.eyebrow}>
              SYS_01 // CONNECT APP &amp; SMART CONTROLS
            </p>
            <h3 className={styles.subheading}>SCULPT YOUR SOUNDSTAGE</h3>
            <p className={styles.intro}>
              Full acoustic control, adaptive ANC modes, and customizable touch
              gestures tuned directly for SYS_01.
            </p>

            <ul className={styles.featureGrid}>
              {FEATURES.map((feature) => (
                <li className={styles.feature} key={feature.title}>
                  <h4 className={styles.featureTitle}>{feature.title}</h4>
                  <p className={styles.featureDescription}>
                    {feature.description}
                  </p>
                </li>
              ))}
            </ul>

            <a className={styles.action} href="#specs">
              <span>EXPLORE THE APP</span>
              <ArrowRight
                width={16}
                height={16}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
