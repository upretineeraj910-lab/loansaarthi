// "use client";

// import React, { useState, useEffect } from "react";
// import styles from "./CreditCardModal.module.css";

// /**
//  * CreditCardConsolidationModal Component
//  * Promotional popup informing high-interest card/personal loan borrowers
//  * about debt consolidation with reduced rates and single EMI structuring.
//  */
// export default function CreditCardConsolidationModal() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [showTooltip, setShowTooltip] = useState(false);

//   useEffect(() => {
//     // Timed modal popup activation
//     const timer = setTimeout(() => {
//       setIsOpen(true);
//     }, 2000);

//     return () => clearTimeout(timer);
//   }, []);

//   const handleClose = () => {
//     setIsOpen(false);
//   };

//   const handleApplyNow = () => {
//     setIsOpen(false);
//     // Smoothly scroll down to the inquiry application form on the page
//     const formElement = document.querySelector("form");
//     if (formElement) {
//       formElement.scrollIntoView({ behavior: "smooth", block: "center" });
//     }
//   };

//   if (!isOpen) return null;

//   return (
//     <div className={styles.backdrop}>
//       <div className={styles.modalCard}>
//         {/* Close Icon Button */}
//         <button onClick={handleClose} className={styles.closeBtn} aria-label="Close modal">
//           <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
//           </svg>
//         </button>

//         {/* Eyebrow Tag */}
//         <div className={styles.badge}>
//           <span className={styles.badgeDot} />
//           Limited Period Benefit
//         </div>

//         {/* Title */}
//         <h3 className={styles.title}>
//           Trap of Multiple Credit Cards?
//         </h3>

//         {/* Subtitle */}
//         <p className={styles.subtitle}>
//           Consolidate all card, app &amp; personal loans{" "}
//           <strong className={styles.highlightRate}>up to ₹75 Lakh</strong> into a single
//           affordable EMI starting at{" "}
//           <strong className={styles.highlightRate}>
//             10.25
//             <sup className={styles.rateAsterisk}>*</sup>
//             {" "}reducing rate
//           </strong>.
//         </p>

//         {/* 2 Clean Stat Boxes */}
//         <div className={styles.metricsGrid}>
//           {/* Box 1: Lower Monthly EMI */}
//           <div className={styles.metricItem}>
//             <span className={styles.metricLabel}>Save your Monthly EMI</span>
//             <span className={styles.metricValueGreen}>Up to 45%</span>
//           </div>

//           <div className={styles.divider} />

//           {/* Box 2: Reducing Rate */}
//           <div className={styles.metricItem}>
//             <span className={styles.metricLabel}>Reducing Rate</span>
//             <span className={styles.metricValueDark}>
//               10.25%
//               {/* Tooltip trigger wrapper */}
//               <span
//                 className={styles.tooltipTrigger}
//                 onMouseEnter={() => setShowTooltip(true)}
//                 onMouseLeave={() => setShowTooltip(false)}
//                 onClick={() => setShowTooltip(!showTooltip)}
//               >
//                 <span className={styles.tooltipAsterisk}>
//                   *
//                 </span>

//                 {/* Floating Conditions Box */}
//                 {showTooltip && (
//                   <div className={styles.tooltipPopup}>
//                     <div className={styles.tooltipHeader}>
//                       *Eligibility &amp; Terms:
//                     </div>
//                     <div>• Salary: <strong>₹50,000+ / month</strong></div>
//                     <div>• CIBIL Score: <strong>750+</strong></div>
//                     <div>• Loan Amount: <strong>₹15 Lakh+ (up to ₹75L)</strong></div>
//                     <div>• Depending on partner bank conditions &amp; prevailing interest rates.</div>
//                   </div>
//                 )}
//               </span>
//             </span>
//           </div>
//         </div>

//         {/* CTA Button */}
//         <button onClick={handleApplyNow} className={styles.ctaBtn}>
//           <span>Calculate &amp; Reduce My EMI</span>
//           <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
//           </svg>
//         </button>

//         {/* Bottom micro disclaimer */}
//         <p className={styles.microDisclaimer}>
//           *10.25% rate valid on CIBIL 750+, salary ₹50k+ &amp; loans ₹15L–₹75L. Subject to bank policies.
//         </p>
//       </div>
//     </div>
//   );
// }






"use client";

import React, { useState, useEffect } from "react";
import styles from "./WeddingLoanModal.module.css";

/**
 * WeddingLoanModal Component
 * Shaadi Season Special promotional popup for LoanSaarthi
 * featuring Varmala, Shehnai visuals, and 9.99%* reducing interest rate.
 */
export default function WeddingLoanModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleApplyNow = () => {
    setIsOpen(false);
    const formElement = document.querySelector("form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.backdrop} onClick={handleClose}>
      <div
        className={styles.modalCard}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Decorative Toran / Marigold Garland Border */}
        <div className={styles.toranStrip} aria-hidden="true">
          <svg viewBox="0 0 400 28" preserveAspectRatio="none" className={styles.toranSvg}>
            <path
              d="M0,0 Q25,26 50,0 Q75,26 100,0 Q125,26 150,0 Q175,26 200,0 Q225,26 250,0 Q275,26 300,0 Q325,26 350,0 Q375,26 400,0"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="3.5"
              strokeDasharray="4 2"
            />
            {[25, 75, 125, 175, 225, 275, 325, 375].map((cx, i) => (
              <g key={i}>
                <circle cx={cx} cy="15" r="5" fill={i % 2 === 0 ? "#F97316" : "#FBBF24"} />
                <circle cx={cx} cy="22" r="2.5" fill="#991B1B" />
              </g>
            ))}
          </svg>
        </div>

        {/* Close Icon Button */}
        <button onClick={handleClose} className={styles.closeBtn} aria-label="Close modal">
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Festive Wedding Visual Header: Crossed Shehnai & Interlocking Varmala */}
        <div className={styles.festiveArtWrapper} aria-hidden="true">
          <svg width="150" height="58" viewBox="0 0 180 70" fill="none">
            {/* Left Shehnai */}
            <g transform="rotate(-24 45 35)">
              <path d="M12 33 L58 29 L58 41 L12 37 Z" fill="url(#goldGrad)" />
              <path d="M58 29 Q70 22 76 18 L76 52 Q70 48 58 41 Z" fill="#D97706" />
              <ellipse cx="76" cy="35" rx="3.5" ry="17" fill="#78350F" stroke="#FDE68A" strokeWidth="1.5" />
              <rect x="6" y="33.5" width="6" height="3" rx="1" fill="#FDE68A" />
              <circle cx="28" cy="35" r="1.4" fill="#78350F" />
              <circle cx="36" cy="35" r="1.4" fill="#78350F" />
              <circle cx="44" cy="35" r="1.4" fill="#78350F" />
            </g>

            {/* Right Shehnai */}
            <g transform="translate(180, 0) scale(-1, 1) rotate(-24 45 35)">
              <path d="M12 33 L58 29 L58 41 L12 37 Z" fill="url(#goldGrad)" />
              <path d="M58 29 Q70 22 76 18 L76 52 Q70 48 58 41 Z" fill="#D97706" />
              <ellipse cx="76" cy="35" rx="3.5" ry="17" fill="#78350F" stroke="#FDE68A" strokeWidth="1.5" />
              <rect x="6" y="33.5" width="6" height="3" rx="1" fill="#FDE68A" />
              <circle cx="28" cy="35" r="1.4" fill="#78350F" />
              <circle cx="36" cy="35" r="1.4" fill="#78350F" />
              <circle cx="44" cy="35" r="1.4" fill="#78350F" />
            </g>

            {/* Center Interlocking Varmala (Flower Garlands) */}
            <circle
              cx="80"
              cy="37"
              r="18"
              stroke="#DC2626"
              strokeWidth="4.5"
              strokeDasharray="5 3"
            />
            <circle
              cx="80"
              cy="37"
              r="18"
              stroke="#FBBF24"
              strokeWidth="2"
              strokeDasharray="2 6"
            />
            <circle
              cx="100"
              cy="37"
              r="18"
              stroke="#EA580C"
              strokeWidth="4.5"
              strokeDasharray="5 3"
            />
            <circle
              cx="100"
              cy="37"
              r="18"
              stroke="#FEF08A"
              strokeWidth="2"
              strokeDasharray="2 6"
            />

            {/* Floating Sparkles */}
            <circle cx="90" cy="10" r="2" fill="#F59E0B" />
            <circle cx="62" cy="12" r="1.5" fill="#DC2626" />
            <circle cx="118" cy="12" r="1.5" fill="#DC2626" />

            <defs>
              <linearGradient id="goldGrad" x1="12" y1="35" x2="76" y2="35" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FDE68A" />
                <stop offset="0.5" stopColor="#F59E0B" />
                <stop offset="1" stopColor="#B45309" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Eyebrow Tag */}
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          Shaadi Season Special Offer
        </div>

        {/* Title */}
        <h3 className={styles.title}>
          Khushiyon Ki Shehnai,{" "}
          <span className={styles.titleHighlight}>Bina paishu Ki Tanhai!</span>
        </h3>

        {/* Subtitle */}
        <p className={styles.subtitle}>
          Venue, jewellery ya grand celebration — paayein instant wedding personal loan{" "}
          <strong className={styles.highlightRate}>up to ₹50 Lakh</strong> starting at{" "}
          <strong className={styles.highlightRate}>
            9.99%
            <sup className={styles.rateAsterisk}>*</sup>
            {" "}reducing rate
          </strong>.
        </p>

        {/* 2 Clean Stat Boxes */}
        <div className={styles.metricsGrid}>
          {/* Box 1: Fast Disbursal */}
          <div className={styles.metricItem}>
            <span className={styles.metricLabel}>Express Disbursal</span>
            <span className={styles.metricValueGold}>In 24 Hours</span>
          </div>

          <div className={styles.divider} />

          {/* Box 2: 9.99% Reducing Rate */}
          <div className={styles.metricItem}>
            <span className={styles.metricLabel}>Starting Rate</span>
            <span className={styles.metricValueCrimson}>
              9.99%
              {/* Tooltip trigger wrapper */}
              <span
                className={styles.tooltipTrigger}
                onMouseEnter={() => setShowTooltip(true)}
                onMouseLeave={() => setShowTooltip(false)}
                onClick={() => setShowTooltip(!showTooltip)}
              >
                <span className={styles.tooltipAsterisk}>*</span>

                {/* Floating Conditions Box */}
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
        <button onClick={handleApplyNow} className={styles.ctaBtn}>
          <span>Check Wedding Loan Eligibility</span>
          <svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>

        {/* Bottom micro disclaimer */}
        <p className={styles.microDisclaimer}>
          *9.99% p.a. reducing rate applicable for CIBIL 750+ &amp; salaried applicants. T&amp;C apply.
        </p>
      </div>
    </div>
  );
}