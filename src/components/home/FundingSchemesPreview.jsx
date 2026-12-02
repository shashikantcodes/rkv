"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Landmark } from "lucide-react";
import schemes from "@/data/schemes.json";
import homeData from "@/data/home.json";
import mediaData from "@/data/media.json";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import {
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

export default function FundingSchemesPreview() {
  const { fundingPreview } = homeData;
  const featuredSchemes = schemes.slice(0, 6);
  const thumbnails = mediaData.schemes.cardThumbnails;

  return (
    <section className="bg-white text-[var(--color-text-primary)] py-20 lg:py-24 border-b border-[var(--color-border-light)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow={fundingPreview.eyebrow}
            title={fundingPreview.title}
            subtitle={fundingPreview.subtitle}
            theme="light"
          />
          <div className="shrink-0">
            <Button href={fundingPreview.ctaHref} variant="outlineLight" size="md">
              <span>{fundingPreview.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <StaggerContainer className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredSchemes.map((scheme) => {
            const thumb =
              thumbnails[scheme.filterCategory] || thumbnails["startup-funding"];

            return (
              <StaggerItem key={scheme.slug}>
                <SpotlightCard className="h-full rounded-sm bg-[var(--color-bg-light)] border border-[var(--color-border-light)] hover:bg-white hover:border-[var(--color-secondary)] hover:shadow-lg transition-all duration-200">
                  <Link
                    href={`/schemes/${scheme.slug}`}
                    className="group h-full flex flex-col justify-between"
                  >
                    <div>
                      {/* Top Crisp Image Header */}
                      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--color-bg-dark)]">
                        <Image
                          src={thumb.url}
                          alt={scheme.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover object-center transition-transform duration-500 group-hover:scale-105 opacity-85"
                        />
                        <div
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06081f]/80 via-[#06081f]/25 to-transparent"
                          aria-hidden="true"
                        />
                        <span className="absolute top-3 right-3 px-2.5 py-1 text-[11px] font-bold bg-[var(--color-secondary)] text-[#06081f] rounded-sm shadow-sm">
                          {scheme.maxBenefit}
                        </span>
                      </div>

                      <div className="p-6 pb-0">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--color-primary-dark)]">
                          <Landmark className="w-3.5 h-3.5 text-[var(--color-secondary-dark)]" />
                          {scheme.category}
                        </span>

                        <h3 className="mt-3 text-lg font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-secondary-dark)] transition-colors">
                          {scheme.title}
                        </h3>

                        <p className="mt-1.5 text-xs font-medium text-[var(--color-primary)]">
                          Target: {scheme.targetAudience}
                        </p>

                        <p className="mt-3 text-sm text-[var(--color-text-secondary)] leading-relaxed line-clamp-3">
                          {scheme.summary}
                        </p>
                      </div>
                    </div>

                    <div className="m-6 mt-5 pt-4 border-t border-[var(--color-border-light)] flex items-center justify-between">
                      <div className="flex flex-wrap gap-1.5">
                        {scheme.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 text-[10px] font-medium bg-white border border-[var(--color-border-light)] text-[var(--color-text-secondary)] rounded-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-secondary-dark)]">
                        Details
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
