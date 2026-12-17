import crypto from "crypto";
import fs from "fs";
import path from "path";
import Script from "next/script";
import Image from "next/image";
import { Phone, MessageCircle, ArrowRight } from "lucide-react";

import HeroVerificationCard from "../components/HeroVerificationCard";
import Team from "@/components/team";
import LoanTypes from "@/components/LoanTypes";
import OurOfferings from "@/components/OurOfferings";
import Reveal from "@/components/Reveal";
import Eyebrow from "@/components/Eyebrow";
import EmiCalculator from "@/components/loan/LoanEmiCalculator";
import Faq from "@/components/Faq";
import GoogleReviews from "@/components/GoogleReviews";
import VideoReviews from "@/components/VideoReviews";
import CompanyAchievements, {
  type AchievementImage,
} from "@/components/CompanyAchievements";
import WhyChooseUs from "@/components/Experience";
import LuxuryHero from "@/components/LuxuryHero";
import { WHY, BANKS, FAQS } from "@/components/content";
import DiwaliPopup from "@/components/DiwaliPopup";

import "./main.css";


import EligibilityChecker from "@/components/EligibilityChecker";


const IMAGE_EXT_REGEX = /\.(jpe?g|png|webp|avif)$/i;

// Agar koi photo ulta/tedha save hua hai toh uska exact filename aur angle (90 | 180 | 270) yahan likhein
const FILENAME_ROTATIONS: Record<string, 90 | 180 | 270> = {
  // "example-upside-down.jpg": 180,
};

function getExtPriority(ext: string): number {
  const lower = ext.toLowerCase();
  if (lower === ".avif") return 4;
  if (lower === ".webp") return 3;
  if (lower === ".png") return 2;
  return 1;
}

function scanPublicImages(folderName: string): AchievementImage[] {
  const publicDir = path.join(process.cwd(), "public");
  const baseDir = path.join(publicDir, folderName);
  if (!fs.existsSync(baseDir)) return [];

  const filePaths: string[] = [];

  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith(".") || entry.name === "__MACOSX") continue;
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (entry.isFile() && IMAGE_EXT_REGEX.test(entry.name)) {
        filePaths.push(fullPath);
      }
    }
  };

  try {
    walk(baseDir);
  } catch {
    return [];
  }

  filePaths.sort((a, b) =>
    a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" })
  );

  // Deduplicate by exact file content (SHA-256) and same-stem format duplicates (.jpg + .webp)
  const seenHashes = new Set<string>();
  const byStem = new Map<string, { fullPath: string; ext: string }>();

  for (const fullPath of filePaths) {
    try {
      const hash = crypto
        .createHash("sha256")
        .update(fs.readFileSync(fullPath))
        .digest("hex");
      if (seenHashes.has(hash)) continue;
      seenHashes.add(hash);

      const ext = path.extname(fullPath);
      const stemKey = path
        .join(path.dirname(fullPath), path.basename(fullPath, ext))
        .toLowerCase();
      const existing = byStem.get(stemKey);

      if (!existing || getExtPriority(ext) > getExtPriority(existing.ext)) {
        byStem.set(stemKey, { fullPath, ext });
      }
    } catch {
      continue;
    }
  }

  return Array.from(byStem.values()).map(({ fullPath }, index) => {
    const rel = path.relative(publicDir, fullPath);
    const fileName = path.basename(fullPath);
    return {
      id: `achievement-${index + 1}`,
      image: "/" + rel.replace(/\\/g, "/"),
      rotation: FILENAME_ROTATIONS[fileName],
    };
  });
}

function getAchievementImages(): AchievementImage[] {
  const fromAchievements = scanPublicImages("achievements");
  if (fromAchievements.length > 0) return fromAchievements;
  return scanPublicImages("loansaarthi-photos");
}

/**
 * LoanSaarthi Home Page
 * Central portal featuring luxury hero, lender network, loan comparison engine,
 * interactive EMI calculator, customer testimonials, and verified loan application flow.
 */
export default function Home() {
  const achievementImages = getAchievementImages();
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FinancialService",
        "@id": "https://www.loansaarthi.com/#organization",
        name: "LoanSaarthi",
        url: "https://www.loansaarthi.com",
        logo: "https://www.loansaarthi.com/logo.png",
        telephone: "+91-9891140505",
        priceRange: "₹₹",
        address: {
          "@type": "PostalAddress",
          streetAddress: "2151/9B Goswami Girdhari Lal Marg, New Patel Nagar, Shadipur",
          addressLocality: "New Delhi",
          addressRegion: "Delhi",
          postalCode: "110008",
          addressCountry: "IN",
        },
        description:
          "Compare and apply for Personal, Business, and Home loans across 42+ banks and NBFCs with instant sanction and lowest interest rates.",
      },
      {
        "@type": "WebApplication",
        "@id": "https://www.loansaarthi.com/#eligibility-checker",
        name: "LoanSaarthi Loan Eligibility Checker",
        url: "https://www.loansaarthi.com/#eligibility",
        applicationCategory: "FinanceApplication",
        operatingSystem: "All",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "INR",
        },
        description:
          "Free online loan eligibility calculator to estimate maximum borrowing capacity and EMIs across 42+ partner banks.",
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.loansaarthi.com/#faq",
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a,
          },
        })),
      },
    ],
  };

  return (
    <main>
      <Script
        id="structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* ---------------- LUXURY HERO SECTION ---------------- */}
      <LuxuryHero />

      {/* ---------------- PARTNERS NETWORK ---------------- */}
      <section className="bg-ink bank-partners-section">
        <div className="container">
          <div className="bank-partners-label">Who we work with</div>
          <div className="bank-tags flex flex-wrap items-center justify-center gap-6">
            {BANKS.map((b) => (
              <div
                key={b.name}
                className="bank-logo-wrapper relative h-12 w-32 flex items-center justify-center p-2 bg-white/5 rounded-lg"
              >
                <Image
                  src={b.logo}
                  alt={b.name}
                  width={120}
                  height={40}
                  className="object-contain max-h-8 w-auto filter brightness-90 hover:brightness-100 transition-all"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- CUSTOMER REVIEWS & TESTIMONIALS ---------------- */}
      <div className="testimonials testimonials-container">
        <GoogleReviews />
      </div>

      {/* ---------------- VIDEO REVIEWS ---------------- */}
      <VideoReviews />

      {/* ---------------- LOAN PRODUCTS & CATEGORIES ---------------- */}
      <div id="Loan">
        <LoanTypes />
      </div>

            <DiwaliPopup />


      {/* ---------------- OUR OFFERINGS & POLICIES ---------------- */}
      <OurOfferings />

      {/* ---------------- VALUE PROPOSITIONS ---------------- */}
      <section className="bg-paper-dark section-spacing">
        <div className="container">
          <Reveal>
            <Eyebrow>Why clients sign with us</Eyebrow>
          </Reveal>
          <div className="why-grid">
            {WHY.map((w, i) => (
              <Reveal key={w.title} delay={i * 80}>
                <w.icon className="why-icon" aria-hidden="true" />
                <h3 className="why-title">{w.title}</h3>
                <p className="why-text">{w.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- VERIFICATION & INSTANT DISTRIBUTION ---------------- */}
      <section id="verification" className="container hero-section verification-section">
        <div className="hero-grid">
          <Reveal>
            <h2 className="hero-title">
              India&apos;s Most Trusted Loan Distribution Partner.<br />
              <strong style={{ fontWeight: "normal" }}>42+ Lenders, One Platform</strong>
            </h2>
            <p className="hero-text">
              We manage the entire digital distribution journey—from lender comparison and documentation to final disbursement.
            </p>
            <div className="hero-actions">
              <a href="#calculator" className="btn-primary">
                Check your EMI
              </a>
              <a href="/talk-to-expert" className="btn-secondary">
                Free Consultation
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
            <div className="hero-stats">
              <div>
                <div className="stat-number">30,000+</div>
                <div className="stat-label">loans placed</div>
              </div>
              <div>
                <div className="stat-number">1–2 days</div>
                <div className="stat-label">avg. sanction</div>
              </div>
              <div>
                <div className="stat-number">42+</div>
                <div className="stat-label">partner lenders</div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div id="HeroVerification" className="hero-card-wrapper">
              <HeroVerificationCard />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- LEADERSHIP & TEAM ---------------- */}
      <Team />

      {/* ---------------- CLIENT EXPERIENCE & TESTIMONIALS ---------------- */}
      <WhyChooseUs />

      {/* ---------------- LOAN ELIGIBILITY CHECKER ---------------- */}
      <section id="eligibility" className="container section-spacing">
        <Reveal>
          <Eyebrow>Pre-qualification</Eyebrow>
          <h2 className="section-header" style={{ maxWidth: "none" }}>
            Know your borrowing limit before you apply.
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <EligibilityChecker />
        </Reveal>
      </section>

      {/* ---------------- INTERACTIVE EMI CALCULATOR ---------------- */}
      <section id="calculator" className="container section-spacing">
        <Reveal>
          <Eyebrow>Run the numbers</Eyebrow>
          <h2 className="section-header">
            See what the monthly entry looks like.
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <EmiCalculator variant="home" />
        </Reveal>
      </section>

      {/* ---------------- COMPANY ACHIEVEMENTS & MILESTONES ---------------- */}
      <CompanyAchievements images={achievementImages} />

      {/* ---------------- FREQUENTLY ASKED QUESTIONS ---------------- */}
      <section id="faq" className="faq-section">
        <div className="faq-container">
          <Reveal>
            <Eyebrow>Before you sign</Eyebrow>
            <h2 className="section-header">Questions clients ask first.</h2>
          </Reveal>
          <Reveal delay={100}>
            <Faq />
          </Reveal>
        </div>
      </section>

      {/* ---------------- MOBILE STICKY CALL-TO-ACTION ---------------- */}
      <div className="mobile-cta">
        <a href="tel:919891140505" className="mobile-cta-call">
          <Phone size={15} aria-hidden="true" /> Call
        </a>
        <a href="https://wa.me/919891140505" className="mobile-cta-whatsapp">
          <MessageCircle size={15} aria-hidden="true" /> WhatsApp
        </a>
      </div>
    </main>
  );
}
