"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ImageIcon, Maximize2, X } from "lucide-react";
import styles from "./CompanyAchievements.module.css";

export interface AchievementImage {
  id: string;
  image: string; // public/achievements/ folder me photo daal kar yahan path likhein
  title?: string;
  subtitle?: string;
  rotation?: 90 | 180 | 270;
}

const DEFAULT_ACHIEVEMENT_IMAGES: AchievementImage[] = [
  {
    id: "1",
    image: "/achievements/achievement-1.jpg",
    title: "Award & Recognition",
    subtitle: "LoanSaarthi Milestone",
  },
  {
    id: "2",
    image: "/achievements/achievement-2.jpg",
    title: "Banking Partner Summit",
    subtitle: "42+ Lender Network",
  },
  {
    id: "3",
    image: "/achievements/achievement-3.jpg",
    title: "Excellence Certificate",
    subtitle: "Customer Trust & Service",
  },
  {
    id: "4",
    image: "/achievements/achievement-4.jpg",
    title: "Team & Leadership Event",
    subtitle: "LoanSaarthi Highlights",
  },
];

function getRotationClass(rotation?: 90 | 180 | 270): string {
  if (rotation === 90) return styles.rotate90;
  if (rotation === 180) return styles.rotate180;
  if (rotation === 270) return styles.rotate270;
  return "";
}

function getVisibleCount(width: number): number {
  if (width < 768) return 1;
  if (width < 1024) return 2;
  return 3;
}

interface CompanyAchievementsProps {
  images?: AchievementImage[];
}

export default function CompanyAchievements({ images }: CompanyAchievementsProps) {
  const items = images && images.length > 0 ? images : DEFAULT_ACHIEVEMENT_IMAGES;
  const [startIndex, setStartIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const [isPaused, setIsPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const updateCount = () => {
      setVisibleCount(getVisibleCount(window.innerWidth));
    };

    updateCount();
    window.addEventListener("resize", updateCount, { passive: true });
    return () => window.removeEventListener("resize", updateCount);
  }, []);

  const total = items.length;
  const count = Math.min(visibleCount, total);

  const handlePrev = useCallback(() => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    setStartIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused || activeIndex !== null || total <= count) return;

    const timer = window.setInterval(() => {
      handleNext();
    }, 4000);

    return () => window.clearInterval(timer);
  }, [isPaused, activeIndex, total, count, handleNext]);

  useEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleModalKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev === null ? null : (prev - 1 + total) % total));
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % total));
      }
    };

    window.addEventListener("keydown", handleModalKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleModalKey);
    };
  }, [activeIndex, total]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current !== null && total > count) {
      const diff = touchStartX.current - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) handleNext();
        else handlePrev();
      }
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  const visibleItems = Array.from({ length: count }, (_, idx) => {
    const itemIndex = (startIndex + idx) % total;
    return { item: items[itemIndex], itemIndex };
  });

  const showControls = total > count;
  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section
      id="achievements"
      className={styles.section}
      aria-labelledby="company-achievements-heading"
    >
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>OUR ACHIEVEMENTS &amp; GALLERY</span>
          <h2 id="company-achievements-heading" className={styles.heading}>
            Awards, Milestones &amp; Recognitions
          </h2>
          <p className={styles.subheading}>
            Moments of trust, industry honours, and recognitions earned along our journey.
          </p>
        </div>

        <div
          className={styles.carouselWrapper}
          role="region"
          aria-roledescription="carousel"
          aria-label="Company achievement images"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {showControls && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous achievement image"
              className={`${styles.navBtnDesktop} ${styles.navBtnPrev}`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          <div className={styles.grid}>
            {visibleItems.map(({ item, itemIndex }) => {
              const hasFailed = Boolean(failedImages[item.id]);

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => !hasFailed && setActiveIndex(itemIndex)}
                  className={styles.card}
                  aria-label={item.title || `View achievement ${itemIndex + 1}`}
                >
                  <div className={styles.imageFrame}>
                    {!hasFailed ? (
                      <>
                        <div className={`${styles.imageInner} ${getRotationClass(item.rotation)}`}>
                          <Image
                            src={item.image}
                            alt={item.title || `LoanSaarthi achievement ${itemIndex + 1}`}
                            fill
                            sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                            loading="lazy"
                            className={styles.image}
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                            }
                          />
                        </div>
                        <span className={styles.zoomHint} aria-hidden="true">
                          <Maximize2 className="w-4 h-4" />
                        </span>
                      </>
                    ) : (
                      <div className={styles.fallbackBox}>
                        <ImageIcon className="w-8 h-8" aria-hidden="true" />
                        <span>Add image at public{item.image}</span>
                      </div>
                    )}
                  </div>

                  {(item.title || item.subtitle) && (
                    <div className={styles.cardBody}>
                      {item.title && <h3 className={styles.title}>{item.title}</h3>}
                      {item.subtitle && <p className={styles.subtitle}>{item.subtitle}</p>}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {showControls && (
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next achievement image"
              className={`${styles.navBtnDesktop} ${styles.navBtnNext}`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>

        {showControls && (
          <div className={styles.controlsBottom}>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous achievement image"
              className={styles.navBtnMobile}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className={styles.dots} role="tablist" aria-label="Achievement image slides">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === startIndex}
                  aria-label={`Show slide ${idx + 1}`}
                  onClick={() => setStartIndex(idx)}
                  className={`${styles.dot} ${idx === startIndex ? styles.dotActive : ""}`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next achievement image"
              className={styles.navBtnMobile}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {activeItem && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title || "Achievement photo preview"}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className={styles.closeBtn}
            >
              Close <X className="w-5 h-5" />
            </button>
            <div className={styles.modalImageWrap}>
              <div className={`${styles.imageInner} ${getRotationClass(activeItem.rotation)}`}>
                <Image
                  src={activeItem.image}
                  alt={activeItem.title || "LoanSaarthi achievement"}
                  fill
                  sizes="(max-width: 768px) 95vw, 832px"
                  className={styles.modalImage}
                />
              </div>
            </div>
            {(activeItem.title || activeItem.subtitle) && (
              <div className={styles.modalCaption}>
                {activeItem.title && <h3 className={styles.title}>{activeItem.title}</h3>}
                {activeItem.subtitle && <p className={styles.subtitle}>{activeItem.subtitle}</p>}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
