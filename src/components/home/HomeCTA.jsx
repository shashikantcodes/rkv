"use client";

import { ArrowRight } from "lucide-react";
import company from "@/data/company.json";
import mediaData from "@/data/media.json";
import Button from "@/components/ui/Button";
import { FadeUp, ParallaxBanner } from "@/components/ui/MotionPrimitives";

export default function HomeCTA() {
  const ctaBg = mediaData.home.ctaBg;

  return (
    <ParallaxBanner
      src={ctaBg.url}
      alt={ctaBg.alt}
      scrimClassName="bg-gradient-to-b from-[#06081f]/90 via-[#06081f]/85 to-[#06081f]/95"
      className="bg-[var(--color-bg-dark)] py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-arch-grid opacity-60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-secondary)] to-transparent opacity-60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[300px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.16)_0%,rgba(6,8,31,0)_70%)] blur-2xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <FadeUp>
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-secondary-light)] mb-3">
            {company.name}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            {company.cta.heading}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[var(--color-text-muted-dark)] max-w-2xl mx-auto leading-relaxed">
            {company.cta.subtext}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/contact" variant="primary" size="lg">
              <span>{company.cta.primaryButton}</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button href="/schemes" variant="outline" size="lg">
              Explore Funding Schemes
            </Button>
          </div>
        </FadeUp>
      </div>
    </ParallaxBanner>
  );
}
