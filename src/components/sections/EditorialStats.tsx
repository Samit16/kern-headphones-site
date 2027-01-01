"use client";

import { type MouseEvent } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ASSET_MANIFEST } from "@/data/assets";
import { SWISS_INDEX_METRICS } from "@/lib/constants/product";
import styles from "./EditorialStats.module.css";

export function EditorialStats() {
  const handleSpecsLink = (event: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("bento-specs");
    if (!target) return;

    event.preventDefault();
    window.history.pushState(null, "", "#bento-specs");
    target.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <section
      id="editorial-stats"
      data-chapter="editorial-stats"
      className={styles.section}
    >
      <span id="acoustics" className="absolute" aria-hidden="true" />
      <div className={`kern-container ${styles.container}`}>
        <div className={styles.editorialGrid}>
          <figure className={styles.macroPlate}>
            <div className={styles.studioStage} aria-hidden="true" />
            <Image
              src={ASSET_MANIFEST.headphoneCloseup.currentSrc}
              alt="Close-up of KERN SYS_01 earcup grille and hinge in Obsidian Slate"
              fill
              priority={false}
              sizes="(max-width: 1023px) 100vw, 50vw"
              className={styles.macroImage}
            />
          </figure>

          <div className={styles.editorialCopy}>
            <h2 className={`font-display ${styles.heading}`}>
              Machined from solid billet aluminum
            </h2>
            <p className={styles.bodyCopy}>
              CNC-machined aluminum acoustic housings tuned for uncolored
              monitoring and long listening sessions.
            </p>
            <a
              className={styles.specsLink}
              href="#bento-specs"
              onClick={handleSpecsLink}
            >
              <span>Review acoustic specifications</span>
              <ArrowRight
                aria-hidden="true"
                width={16}
                height={16}
                strokeWidth={1.5}
              />
            </a>
          </div>
        </div>

        <dl className={styles.metricStrip}>
          {SWISS_INDEX_METRICS.map((metric) => (
            <div className={styles.metric} key={metric.id}>
              <dt className={styles.metricValue}>
                <span>{metric.numeral}</span>
                <span className={styles.metricUnit}>{metric.unit}</span>
              </dt>
              <dd className={styles.metricDetail}>{metric.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
