"use client";

import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Preloader } from "@/components/layout/Preloader";
import { AgeGate } from "@/components/age-gate/AgeGate";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SequenceScroll } from "@/components/scrollytelling/SequenceScroll";
import { AboutSection } from "@/components/sections/AboutSection";
import { BentoSection } from "@/components/sections/BentoSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { ProductCollection } from "@/components/sections/ProductCollection";
import { CultureSection } from "@/components/sections/CultureSection";
import { TestimonialSection } from "@/components/sections/TestimonialSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { useSequenceLoader } from "@/hooks/useSequenceLoader";

export default function Home() {
  const { progress, isReady } = useSequenceLoader();

  return (
    <SmoothScroll>
      <main className="min-h-screen bg-ink text-mist relative selection:bg-amber selection:text-ink font-sans">
        {/* Awwwards Preloader Screen */}
        <Preloader progress={progress} isReady={isReady} />

        {/* Responsible Age Verification Gate */}
        <AgeGate />

        {/* Fixed Glassmorphism Navbar with Scroll Auto-Hide */}
        <SiteHeader />

        {/* 1. Sticky Hero Canvas Scrollytelling (500vh full frame sequence) */}
        <SequenceScroll />

        {/* 2. Main Content Wrapper: Overlaps Hero with -mt-40 md:-mt-56 & Curved Gradient Mask */}
        <div className="-mt-40 md:-mt-56 relative z-20 bg-ink shadow-2xl">
          {/* Character-Reveal Scrubbed About Section with Upward Arc & Gradient Mask */}
          <AboutSection />

          {/* Bento Grid Architecture */}
          <BentoSection />

          {/* Count-Up Interactive Metrics */}
          <StatsSection />

          {/* Bottle Expressions & Tasting Profiles */}
          <ProductCollection />

          {/* Culture & Culinary Alchemy */}
          <CultureSection />

          {/* Fullscreen Perspectives Slider */}
          <TestimonialSection />

          {/* Legal Transparency & Provenance */}
          <TrustSection />

          {/* Animated Gradient CTA */}
          <CtaSection />

          {/* Site Footer */}
          <SiteFooter />
        </div>
      </main>
    </SmoothScroll>
  );
}
