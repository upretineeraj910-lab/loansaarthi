"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import "./Footer.css";

export default function Footer() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const router = useRouter();
  const pathname = usePathname();

  // Check login status without hitting API for public visitors without a session
  useEffect(() => {
    const hasLocalAuth =
      typeof window !== "undefined" &&
      Boolean(localStorage.getItem("token") || localStorage.getItem("user"));

    if (!hasLocalAuth) {
      setIsLoggedIn(false);
      return;
    }

    const checkAuth = async () => {
      try {
        const res = await fetch("/api/auth/me", {
          method: "GET",
          credentials: "include",
        });

        if (!res.ok) {
          setIsLoggedIn(false);
          return;
        }

        const data = await res.json();
        setIsLoggedIn(data.authenticated === true);
      } catch (error) {
        console.error("AUTH CHECK ERROR:", error);
        setIsLoggedIn(false);
      }
    };

    checkAuth();
  }, [pathname]);

  // Logout
  const handleLogout = async () => {
    try {
      const res = await fetch("/api/logout", {
        method: "POST",
        credentials: "include",
      });

      if (!res.ok) {
        console.error("Logout failed");
        return;
      }

      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      }

      // Immediately update UI
      setIsLoggedIn(false);

      // Go to login
      router.push("/login");
      router.refresh();
    } catch (error) {
      console.error("LOGOUT ERROR:", error);
    }
  };

  return (
    <footer className="ls-footer">
      <div className="ls-footer-container">

        {/* Brand */}
        <div className="ls-footer-column ls-footer-brand">
          <Link href="/" prefetch={false} className="ls-footer-logo">
            Loan<span>Saarthi</span>
          </Link>

          <p>
            LoanSaarthi helps you explore suitable loan and financial
            solutions with a simple and transparent experience.
          </p>
        </div>

        {/* Quick Links */}
        <div className="ls-footer-column">
          <h3>Quick Links</h3>

          <ul>
            <li>
              <Link href="/" prefetch={false}>Home</Link>
            </li>

            <li>
              <Link href="/check-eligibility" prefetch={false}>Check Loan Eligibility</Link>
            </li>

            <li>
              <Link href="/blog" prefetch={false}>Blogs</Link>
            </li>

            <li>
              <Link href="/contact-us" prefetch={false}>Contact Us</Link>
            </li>

            <li>
              <Link href="/Career" prefetch={false}>Career</Link>
            </li>

            {/* Auth Links */}
            {isLoggedIn ? (
              <>
                <li>
                  <Link href="/dashboard" prefetch={false}>
                    Dashboard
                  </Link>
                </li>

                <li>
                  <button
                    onClick={handleLogout}
                    type="button"
                    className="ls-footer-logout-btn"
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <li>
                <Link href="/login" prefetch={false}>
                  Login
                </Link>
              </li>
            )}
          </ul>
        </div>

        {/* Services */}
        <div className="ls-footer-column">
          <h3>Our Services</h3>

          <ul>
            <li>
              <Link href="/personal-loan" prefetch={false}>
                Personal Loan
              </Link>
            </li>

            <li>
              <Link href="/business-loan" prefetch={false}>
                Business Loan
              </Link>
            </li>

            <li>
              <Link href="/home-loan" prefetch={false}>
                Home Loan
              </Link>
            </li>

            <li>
              <Link href="/loan-against-property" prefetch={false}>
                Loan Against Property
              </Link>
            </li>

            <li>
              <Link href="/dropline-overdraft" prefetch={false}>
                Dropline Overdraft
              </Link>
            </li>

            <li>
              <Link href="/loan-balance-transfer" prefetch={false}>
                Loan Balance Transfer
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="ls-footer-column ls-footer-contact">
          <h3>Contact Us</h3>

          <div className="ls-contact-item">
            {/* <span className="ls-contact-icon">📍</span> */}

            <p>
              📍 2151/9B Goswami Girdhari Lal Marg,
              <br />
              New Patel Nagar, Shadipur,
              <br />
              Delhi - 110008
            </p>
          </div>

          <div className="ls-contact-item">
            <span className="ls-contact-icon">☎</span>
            <a href="tel:01125792874">
              011-25792874
            </a>
          </div>

          <div className="ls-contact-item">
            <span className="ls-contact-icon">📱</span>
            <a href="tel:+919891140505">
              +91-9891140505 (10AM-6:30PM)
            </a>
          </div>

          <div className="ls-contact-item">
            <span className="ls-contact-icon">✉</span>

            <a href="mailto:contactus@loansaarthi.com">
              contactus@loansaarthi.com
            </a>
          </div>
        </div>
      </div>

      {/* Google Ads Financial Products & Services Disclosures */}
      <div
        className="ls-footer-disclosure border-t border-amber-200/20"
        aria-label="Loan Terms and Regulatory Disclosures"
      >
        <div className="ls-footer-disclosure-inner text-xs leading-relaxed text-gray-300">
          <p className="ls-footer-disclosure-title text-xs font-semibold uppercase tracking-wider text-[#f5c563]">
            Important Loan &amp; APR Disclosures
          </p>

          <div className="ls-footer-disclosure-grid">
            <p>
              <strong className="text-white">Repayment Tenure:</strong> Minimum 12 months to Maximum 96 months.
            </p>
            <p>
              <strong className="text-white">Interest Rate &amp; Maximum APR:</strong> Interest rates start from 9.99% p.a. (up to 36% APR maximum, inclusive of applicable processing fees and charges, depending on partner Bank/NBFC policy and applicant credit profile).
            </p>
            <p>
              <strong className="text-white">Representative Example:</strong> For a loan/consolidation plan of ₹1,00,000 for a tenure of 12 months at an interest rate of 11% p.a. and a 1% processing fee (₹1,000 + applicable GST), the estimated monthly EMI is ₹8,838, total interest payable is ₹6,058, and the total amount payable is ₹1,07,058 (excluding GST on processing fee).
            </p>
            <p>
              <strong className="text-white">Disclaimer:</strong> LoanSaarthi is a loan facilitation and comparison platform, not a direct lender or bank. All loans and balance transfer plans are subject to credit approval by our partner RBI-registered Banks and NBFCs.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="ls-footer-bottom">
        <div className="ls-footer-bottom-container">

          <p>
            © {new Date().getFullYear()} LoanSaarthi.
            All Rights Reserved.
          </p>

          <div className="ls-footer-bottom-links">
            <Link href="/privacy-policy" prefetch={false}>
              Privacy Policy
            </Link>

            <Link href="/terms-and-conditions" prefetch={false}>
              Terms & Conditions
            </Link>
          </div>

        </div>
      </div>
    </footer>
  );
}