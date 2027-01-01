"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Maximize2,
  X,
} from "lucide-react";
import { BlurredIconSwap } from "@/components/visuals/BlurredIconSwap";
import { SHOWCASE_CARDS } from "@/lib/constants/product";
import styles from "./CardCarousel.module.css";

const INITIAL_INDEX = 2;
const DESKTOP_OFFSETS = [-2, -1, 0, 1, 2] as const;

function getCropStyle(
  scale: number | undefined,
  focalPoint: readonly [number, number] | undefined,
): CSSProperties | undefined {
  if (!scale || !focalPoint) return undefined;

  const [x, y] = focalPoint;
  const translateX = ((0.5 - x) * (scale - 1) * 100).toFixed(2);
  const translateY = ((0.5 - y) * (scale - 1) * 100).toFixed(2);

  return {
    transform: `translate(${translateX}%, ${translateY}%) scale(${scale})`,
    transformOrigin: "center",
  };
}

export function CardCarousel() {
  const [activeIndex, setActiveIndex] = useState(INITIAL_INDEX);
  const [inspectIndex, setInspectIndex] = useState<number | null>(null);
  const [isInspecting, setIsInspecting] = useState(false);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const mobileCardRefs = useRef<Array<HTMLElement | null>>([]);
  const desktopCardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const selectedCard =
    inspectIndex === null ? null : SHOWCASE_CARDS[inspectIndex];

  const scrollToMobileCard = useCallback(
    (index: number, behavior: ScrollBehavior = "smooth") => {
      const track = mobileTrackRef.current;
      const card = mobileCardRefs.current[index];
      if (!track || !card) return;

      const left =
        card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      track.scrollTo({
        left,
        behavior: reducedMotion ? "auto" : behavior,
      });
    },
    [],
  );

  useEffect(() => {
    const track = mobileTrackRef.current;
    if (track && window.matchMedia("(max-width: 1023px)").matches) {
      requestAnimationFrame(() => scrollToMobileCard(INITIAL_INDEX, "auto"));
    }
  }, [scrollToMobileCard]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (inspectIndex !== null && dialog && !dialog.open) {
      dialog.showModal();
      setIsInspecting(true);
      requestAnimationFrame(() => closeRef.current?.focus());
    }
  }, [inspectIndex]);

  const selectCard = (index: number, focus = false) => {
    setActiveIndex(index);
    if (window.matchMedia("(max-width: 1023px)").matches) {
      scrollToMobileCard(index);
    } else if (focus) {
      requestAnimationFrame(() => desktopCardRefs.current[index]?.focus());
    }
  };

  const goToRelativeCard = (step: number, focus = false) => {
    const currentIndex = inspectIndex ?? activeIndex;
    const nextIndex =
      (currentIndex + step + SHOWCASE_CARDS.length) % SHOWCASE_CARDS.length;
    selectCard(nextIndex, focus);
    if (inspectIndex !== null) setInspectIndex(nextIndex);
  };

  const openInspection = (index: number, trigger: HTMLElement) => {
    lastTriggerRef.current = trigger;
    setActiveIndex(index);
    if (window.matchMedia("(max-width: 1023px)").matches) {
      scrollToMobileCard(index);
    }
    setInspectIndex(index);
  };

  const closeInspection = () => {
    if (dialogRef.current?.open) dialogRef.current.close();
  };

  const handleDialogClose = () => {
    setInspectIndex(null);
    setIsInspecting(false);
    lastTriggerRef.current?.focus();
  };

  const handleDesktopCardKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      selectCard(
        (index + (event.key === "ArrowRight" ? 1 : -1) + SHOWCASE_CARDS.length) %
          SHOWCASE_CARDS.length,
        true,
      );
    }
  };

  const handleMobileTrackKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;

    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      goToRelativeCard(event.key === "ArrowRight" ? 1 : -1);
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      const index = event.key === "Home" ? 0 : SHOWCASE_CARDS.length - 1;
      selectCard(index);
    }
  };

  const handleMobileScroll = () => {
    const track = mobileTrackRef.current;
    if (!track) return;

    const trackCenter = track.getBoundingClientRect().left + track.clientWidth / 2;
    let nearestIndex = activeIndex;
    let nearestDistance = Number.POSITIVE_INFINITY;

    mobileCardRefs.current.forEach((card, index) => {
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - trackCenter);
      if (distance < nearestDistance) {
        nearestIndex = index;
        nearestDistance = distance;
      }
    });

    setActiveIndex((current) =>
      current === nearestIndex ? current : nearestIndex,
    );
  };

  const handleMobileCardClick = (
    index: number,
    event: MouseEvent<HTMLElement>,
  ) => {
    if (activeIndex !== index) {
      selectCard(index);
      return;
    }
    openInspection(index, event.currentTarget);
  };

  const handleMobileCardKeyDown = (
    event: KeyboardEvent<HTMLElement>,
    index: number,
  ) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      selectCard(
        (index + (event.key === "ArrowRight" ? 1 : -1) + SHOWCASE_CARDS.length) %
          SHOWCASE_CARDS.length,
      );
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openInspection(index, event.currentTarget);
    }
  };

  const handleMobileCardFocus = (index: number) => {
    if (activeIndex !== index) selectCard(index, false);
  };

  const handleDesktopCardClick = (
    index: number,
    isActive: boolean,
    event: MouseEvent<HTMLButtonElement>,
  ) => {
    if (!isActive) {
      selectCard(index);
      return;
    }
    openInspection(index, event.currentTarget);
  };

  return (
    <section
      id="carousel"
      data-chapter="carousel"
      className={styles.section}
    >
      <span id="archive" className="absolute" aria-hidden="true" />
      <header className={`kern-container ${styles.header}`}>
        <div className={styles.headingGroup}>
          <h2 className={`font-display ${styles.heading}`}>
            Finishes &amp; structural details
          </h2>
        </div>
        <div className={styles.navigation}>
          <button
            type="button"
            className={styles.navButton}
            onClick={() => goToRelativeCard(-1)}
            aria-label="Previous card"
          >
            <ArrowLeft width={16} height={16} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            className={styles.navButton}
            onClick={() => goToRelativeCard(1)}
            aria-label="Next card"
          >
            <ArrowRight width={16} height={16} strokeWidth={1.5} />
          </button>
        </div>
      </header>

      <div className={styles.desktopViewport}>
        <div
          className={styles.desktopTrack}
          role="group"
          aria-label="SYS_01 finishes and structural details"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.target !== event.currentTarget) return;
            if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
              event.preventDefault();
              goToRelativeCard(event.key === "ArrowRight" ? 1 : -1);
            } else if (event.key === "Home" || event.key === "End") {
              event.preventDefault();
              selectCard(
                event.key === "Home" ? 0 : SHOWCASE_CARDS.length - 1,
              );
            }
          }}
        >
          {DESKTOP_OFFSETS.map((offset) => {
            const index =
              (activeIndex + offset + SHOWCASE_CARDS.length) %
              SHOWCASE_CARDS.length;
            const card = SHOWCASE_CARDS[index];
            const isActive = offset === 0;

            return (
              <article
                className={styles.desktopCard}
                data-depth={Math.abs(offset)}
                key={card.id}
              >
                <button
                  ref={(element) => {
                    desktopCardRefs.current[index] = element;
                  }}
                  id={`desktop-card-${card.id}`}
                  type="button"
                  className={styles.cardAction}
                  data-stage={card.stage}
                  aria-pressed={isActive}
                  aria-label={
                    isActive ? `Inspect ${card.title}` : `Center ${card.title}`
                  }
                  onClick={(event) =>
                    handleDesktopCardClick(index, isActive, event)
                  }
                  onKeyDown={(event) =>
                    handleDesktopCardKeyDown(event, index)
                  }
                >
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 1279px) 220px, 250px"
                    className={styles.cardImage}
                    style={getCropStyle(card.cropScale, card.focalPoint)}
                  />
                  <span className={styles.cardTop}>
                    <span className={styles.cardTag}>{card.pill}</span>
                    {card.stage === "silver" && (
                      <span className={styles.silverStamp}>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M12 1v22M1 12h22M4 4l16 16M20 4 4 20" />
                        </svg>
                        <span>SYS_01, anodized finish</span>
                      </span>
                    )}
                  </span>
                  <span className={styles.cardFooter}>
                    <span className={styles.cardTitle}>{card.title}</span>
                    <span className={styles.cardCaption}>{card.caption}</span>
                  </span>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      <div className={styles.mobileViewport}>
        <div
          ref={mobileTrackRef}
          className={styles.mobileTrack}
          role="group"
          aria-label="Swipe through SYS_01 finishes and details"
          tabIndex={0}
          onScroll={handleMobileScroll}
          onKeyDown={handleMobileTrackKeyDown}
        >
          {SHOWCASE_CARDS.map((card, index) => {
            const isActive = activeIndex === index;

            return (
              <article
                ref={(element) => {
                  mobileCardRefs.current[index] = element;
                }}
                id={`mobile-card-${card.id}`}
                key={card.id}
                className={styles.mobileCard}
                data-active={isActive}
              >
                <button
                  type="button"
                  className={styles.cardAction}
                  data-stage={card.stage}
                  aria-pressed={isActive}
                  aria-label={
                    isActive ? `Inspect ${card.title}` : `Center ${card.title}`
                  }
                  onClick={(event) => handleMobileCardClick(index, event)}
                  onKeyDown={(event) =>
                    handleMobileCardKeyDown(event, index)
                  }
                  onFocus={() => handleMobileCardFocus(index)}
                >
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="78vw"
                    className={styles.cardImage}
                    style={getCropStyle(card.cropScale, card.focalPoint)}
                  />
                  <span className={styles.cardTop}>
                    <span className={styles.cardTag}>{card.pill}</span>
                    {card.stage === "silver" && (
                      <span className={styles.silverStamp}>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M12 1v22M1 12h22M4 4l16 16M20 4 4 20" />
                        </svg>
                        <span>SYS_01, anodized finish</span>
                      </span>
                    )}
                  </span>
                  <span className={styles.cardFooter}>
                    <span className={styles.cardTitle}>{card.title}</span>
                    <span className={styles.cardCaption}>{card.caption}</span>
                  </span>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      <div className={`kern-container ${styles.indexRow}`}>
        <div
          className={styles.indexBar}
          role="img"
          aria-label={`${SHOWCASE_CARDS[activeIndex].title} selected`}
        >
          {SHOWCASE_CARDS.map((card, index) => (
            <span
              key={card.id}
              className={styles.indexSegment}
              data-active={index === activeIndex}
            />
          ))}
        </div>
        <button
          type="button"
          className={styles.inspectActive}
          aria-label={isInspecting ? "Close inspection" : "Inspect active card"}
          onClick={(event) => {
            if (isInspecting) {
              closeInspection();
              return;
            }
            openInspection(activeIndex, event.currentTarget);
          }}
        >
          <BlurredIconSwap
            active={isInspecting}
            activeIcon={<X width={14} height={14} strokeWidth={1.75} />}
            inactiveIcon={
              <Maximize2 width={14} height={14} strokeWidth={1.35} />
            }
            className={styles.inspectActiveIcon}
          />
          <span>{isInspecting ? "Close" : "Inspect"}</span>
        </button>
      </div>

      <dialog
        ref={dialogRef}
        className={styles.lightbox}
        aria-label={
          selectedCard ? `${selectedCard.title} image inspection` : undefined
        }
        onClose={handleDialogClose}
      >
        {selectedCard && (
          <div className={styles.lightboxContent}>
            <header className={styles.lightboxHeader}>
              <div>
                <h3>{selectedCard.title}</h3>
                <p>{selectedCard.caption}</p>
              </div>
              <button
                ref={closeRef}
                type="button"
                className={styles.lightboxButton}
                aria-label="Close image inspection"
                onClick={closeInspection}
              >
                <X width={18} height={18} strokeWidth={1.75} />
              </button>
            </header>
            <div className={styles.lightboxStage} data-stage={selectedCard.stage}>
              <Image
                src={selectedCard.image}
                alt={selectedCard.alt}
                fill
                sizes="100vw"
                className={styles.lightboxImage}
              />
            </div>
            <footer className={styles.lightboxControls}>
              <button
                type="button"
                className={styles.lightboxButton}
                aria-label="Previous card"
                onClick={() => goToRelativeCard(-1)}
              >
                <ArrowLeft width={16} height={16} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                className={styles.lightboxButton}
                aria-label="Next card"
                onClick={() => goToRelativeCard(1)}
              >
                <ArrowRight width={16} height={16} strokeWidth={1.5} />
              </button>
            </footer>
          </div>
        )}
      </dialog>
    </section>
  );
}
