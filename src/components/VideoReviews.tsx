"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import styles from "./VideoReviews.module.css";

interface YoutubeReview {
  id: string;
  customerName: string;
  loanDetails: string;
  youtubeUrl: string;
}

function getYouTubeId(url: string): string {
  const regExp =
    /(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?|shorts)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/;
  const match = url.match(regExp);
  return match ? match[1] : "";
}

const VIDEO_REVIEWS: YoutubeReview[] = [
  {
    id: "1",
    customerName: "Customer Story #1",
    loanDetails: "LoanSaarthi Verified Review",
    youtubeUrl: "https://www.youtube.com/shorts/E1EoORcIU9I",
  },
  {
    id: "2",
    customerName: "Customer Story #2",
    loanDetails: "LoanSaarthi Verified Review",
    youtubeUrl: "https://www.youtube.com/shorts/E8ySal6RXzY",
  },
  {
    id: "3",
    customerName: "Customer Story #3",
    loanDetails: "LoanSaarthi Verified Review",
    youtubeUrl: "https://www.youtube.com/shorts/w31-Xd-Qo4g",
  },
  {
    id: "4",
    customerName: "Customer Story #4",
    loanDetails: "LoanSaarthi Verified Review",
    youtubeUrl: "https://www.youtube.com/shorts/Odp3_-yXo48",
  },
];

function getVisibleCount(width: number): number {
  if (width < 768) return 1;
  if (width < 1024) return 2;
  return 3;
}

export default function VideoReviews() {
  const [startIndex, setStartIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const updateCount = () => {
      setVisibleCount(getVisibleCount(window.innerWidth));
    };

    updateCount();
    window.addEventListener("resize", updateCount, { passive: true });
    return () => window.removeEventListener("resize", updateCount);
  }, []);

  useEffect(() => {
    if (!activeVideoId) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveVideoId(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeVideoId]);

  const total = VIDEO_REVIEWS.length;
  const count = Math.min(visibleCount, total);

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || !showControls) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  const visibleReviews = Array.from({ length: count }, (_, idx) => {
    return VIDEO_REVIEWS[(startIndex + idx) % total];
  });

  const showControls = total > count;

  return (
    <section className={styles.section} aria-labelledby="video-reviews-heading">
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 id="video-reviews-heading" className={styles.heading}>
            What Our Customers Say
          </h2>
          <p className={styles.subheading}>
            Real stories from people who achieved their financial goals with LoanSaarthi.
          </p>
        </div>

        <div
          className={styles.carouselWrapper}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {showControls && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous reviews"
              className={`${styles.navBtnDesktop} ${styles.navBtnPrev}`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          <div className={styles.grid}>
            {visibleReviews.map((review) => {
              const videoId = getYouTubeId(review.youtubeUrl);
              const thumbnailUrl = videoId
                ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
                : "";

              return (
                <button
                  key={review.id}
                  type="button"
                  onClick={() => videoId && setActiveVideoId(videoId)}
                  className={styles.card}
                  aria-label={`Play review from ${review.customerName}`}
                >
                  <div className={styles.thumbFrame}>
                    {thumbnailUrl && (
                      <img
                        src={thumbnailUrl}
                        alt={review.customerName}
                        loading="lazy"
                        className={styles.thumbImg}
                      />
                    )}
                    <div className={styles.thumbOverlay} />
                    <div className={styles.playBtnWrapper}>
                      <div className={styles.playBtn}>
                        <Play className={styles.playIcon} />
                      </div>
                    </div>
                  </div>

                  <div className={styles.cardBody}>
                    <h3 className={styles.customerName}>{review.customerName}</h3>
                    <p className={styles.loanDetails}>{review.loanDetails}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {showControls && (
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next reviews"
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
              aria-label="Previous reviews"
              className={styles.navBtnMobile}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className={styles.dots} role="tablist" aria-label="Video review slides">
              {VIDEO_REVIEWS.map((review, idx) => (
                <button
                  key={review.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === startIndex}
                  aria-label={`Show video review ${idx + 1}`}
                  onClick={() => setStartIndex(idx)}
                  className={`${styles.dot} ${idx === startIndex ? styles.dotActive : ""}`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next reviews"
              className={styles.navBtnMobile}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {activeVideoId && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Customer video review"
          onClick={() => setActiveVideoId(null)}
        >
          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveVideoId(null)}
              className={styles.closeBtn}
            >
              Close <X className="w-5 h-5" />
            </button>
            <div className={styles.videoWrapper}>
              <iframe
                src={`https://www.youtube.com/embed/${activeVideoId}?autoplay=1&rel=0`}
                title="LoanSaarthi Customer Review"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className={styles.iframe}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
