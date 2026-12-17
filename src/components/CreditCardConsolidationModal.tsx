"use client";

import React, { useEffect, useState } from "react";
import styles from "./ChristmasModal.module.css";

/**
 * ChristmasLoanModal Component
 * Festive Christmas & Year-End Special promotional popup for LoanSaarthi
 * featuring holiday lights, Christmas tree & gift artwork, and 9.99%* reducing rate.
 */
export default function ChristmasLoanModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleApplyNow = () => {
    setIsOpen(false);
    const target =
      document.querySelector("#HeroVerification") ||
      document.querySelector("form");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      window.location.href = "/#HeroVerification";
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className={styles.backdrop}
      onClick={handleClose}
      role="presentation"
    >
      <div
        className={styles.modalCard}
        role="dialog"
        aria-modal="true"
        aria-labelledby="christmas-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Christmas Fairy Lights */}
        <div className={styles.lightsStrip} aria-hidden="true">
          <svg
            viewBox="0 0 400 28"
            preserveAspectRatio="none"
            className={styles.lightsSvg}
          >
            <path
              d="M0,2 Q33,18 66,4 Q100,18 133,4 Q166,18 200,4 Q233,18 266,4 Q300,18 333,4 Q366,18 400,2"
              fill="none"
              stroke="#14532d"
              strokeWidth="2.5"
            />
            {[33, 83, 133, 183, 233, 283, 333, 375].map((cx, i) => {
              const colors = ["#ef4444", "#fbbf24", "#22c55e", "#f8fafc"];
              const color = colors[i % colors.length];
              return (
                <g key={cx}>
                  <rect x={cx - 2} y="7" width="4" height="3" rx="1" fill="#f59e0b" />
                  <circle
                    cx={cx}
                    cy="14"
                    r="4.5"
                    fill={color}
                    className={i % 2 === 0 ? styles.bulbGlow : styles.bulbGlowAlt}
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Subtle Snow Accent */}
        <div className={styles.snowLayer} aria-hidden="true">
          <span className={`${styles.snowflake} ${styles.snow1}`} />
          <span className={`${styles.snowflake} ${styles.snow2}`} />
          <span className={`${styles.snowflake} ${styles.snow3}`} />
          <span className={`${styles.snowflake} ${styles.snow4}`} />
        </div>

        {/* Close Icon Button */}
        <button
          type="button"
          onClick={handleClose}
          className={styles.closeBtn}
          aria-label="Close modal"
        >
          <svg
            width="18"
            height="18"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Christmas Tree & Gift Illustration */}
        <div className={styles.festiveArtWrapper} aria-hidden="true">
          <svg width="110" height="72" viewBox="0 0 120 80" fill="none">
            {/* Star on top */}
            <path
              d="M52 4 L54.5 9.5 L60.5 10.2 L56 14.3 L57.2 20.2 L52 17.2 L46.8 20.2 L48 14.3 L43.5 10.2 L49.5 9.5 Z"
              fill="#fbbf24"
            />
            {/* Tree Layers */}
            <path d="M52 16 L32 38 L72 38 Z" fill="#16a34a" />
            <path d="M52 28 L26 53 L78 53 Z" fill="#15803d" />
            <path d="M52 40 L20 67 L84 67 Z" fill="#166534" />
            {/* Trunk */}
            <rect x="47" y="67" width="10" height="8" rx="1.5" fill="#78350f" />
            {/* Tree Ornaments */}
            <circle cx="46" cy="34" r="2.4" fill="#ef4444" />
            <circle cx="58" cy="35" r="2.2" fill="#fde047" />
            <circle cx="40" cy="48" r="2.6" fill="#fde047" />
            <circle cx="62" cy="49" r="2.5" fill="#ef4444" />
            <circle cx="34" cy="61" r="2.7" fill="#ef4444" />
            <circle cx="52" cy="59" r="2.6" fill="#f8fafc" />
            <circle cx="68" cy="62" r="2.6" fill="#fde047" />
            {/* Gift Box beside Tree */}
            <rect x="82" y="55" width="22" height="19" rx="2.5" fill="#dc2626" />
            <rect x="91" y="55" width="4" height="19" fill="#fbbf24" />
            <rect x="82" y="62.5" width="22" height="4" fill="#fbbf24" />
            <path
              d="M93 55 C89 50 86 53 91 55 M93 55 C97 50 100 53 95 55"
              stroke="#fde68a"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Eyebrow Tag */}
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          Christmas &amp; New Year Special
        </div>

        {/* Title */}
        <h3 id="christmas-modal-title" className={styles.title}>
          Celebrate a Joyful Christmas,{" "}
          <span className={styles.titleHighlight}>Zero Financial Stress!</span>
        </h3>

        {/* Subtitle */}
        <p className={styles.subtitle}>
          Holiday travel, gifts ya home upgrade — paayein instant festive
          personal loan{" "}
          <strong className={styles.highlightRate}>up to ₹50 Lakh</strong>{" "}
          starting at{" "}
          <strong className={styles.highlightRate}>
            9.99%
            <sup className={styles.rateAsterisk}>*</sup> reducing rate
          </strong>
          .
        </p>

        {/* 2 Clean Stat Boxes */}
        <div className={styles.metricsGrid}>
          <div className={styles.metricItem}>
            <span className={styles.metricLabel}>Express Disbursal</span>
            <span className={styles.metricValueGold}>In 24 Hours</span>
          </div>

          <div className={styles.divider} />

          <div className={styles.metricItem}>
            <span className={styles.metricLabel}>Starting Rate</span>
            <span className={styles.metricValueCrimson}>
              9.99%
              <span
                className={styles.tooltipTrigger}
                onMouseEnter={() => setShowTooltip(true)}
                onMouseLeave={() => setShowTooltip(false)}
                onClick={() => setShowTooltip(!showTooltip)}
              >
                <span className={styles.tooltipAsterisk}>*</span>

                {showTooltip && (
                  <div className={styles.tooltipPopup}>
                    <div className={styles.tooltipHeader}>
                      *Eligibility &amp; Terms:
                    </div>
                    <div>• Salary: <strong>₹50,000+ / month</strong></div>
                    <div>• CIBIL Score: <strong>750+</strong></div>
                    <div>• Loan Amount: <strong>₹5 Lakh – ₹50 Lakh</strong></div>
                    <div>• Zero collateral &amp; flexible tenure up to 60 months.</div>
                  </div>
                )}
              </span>
            </span>
          </div>
        </div>

        {/* CTA Button */}
        <button
          type="button"
          onClick={handleApplyNow}
          className={styles.ctaBtn}
        >
          <span>Claim Christmas Loan Offer</span>
          <svg
            width="17"
            height="17"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              d="M14 5l7 7m0 0l-7 7m7-7H3"
            />
          </svg>
        </button>

        {/* Bottom micro disclaimer */}
        <p className={styles.microDisclaimer}>
          *9.99% p.a. reducing rate applicable for CIBIL 750+ &amp; salaried
          applicants. T&amp;C apply.
        </p>
      </div>
    </div>
  );
}
