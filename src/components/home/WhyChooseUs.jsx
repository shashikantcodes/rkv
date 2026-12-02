"use client";

import Image from "next/image";
import homeData from "@/data/home.json";
import mediaData from "@/data/media.json";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  SlideInLeft,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

export default function WhyChooseUs() {
  const { whyChooseUs } = homeData;
  const visual = mediaData.home.whyChooseUs;

  return (
    <section className="bg-[var(--color-bg-light)] bg-arch-grid-light text-[var(--color-text-primary)] py-20 lg:py-24 border-b border-[var(--color-border-light)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={whyChooseUs.eyebrow}
          title={whyChooseUs.title}
          subtitle={whyChooseUs.subtitle}
          theme="light"
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Split Executive Visual Frame */}
          <SlideInLeft className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[var(--color-secondary)]/60 bg-[var(--color-bg-dark)] shadow-lg group">
              <Image
                src={visual.url}
                alt={visual.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105 opacity-90"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06081f]/85 via-[#06081f]/20 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--color-secondary-light)]">
                  Audit-Ready Delivery
                </span>
                <p className="mt-1 text-sm font-semibold text-white/95">
                  Single-window governance from MCA setup to scale.
                </p>
              </div>
            </div>
          </SlideInLeft>

          {/* 4-Step Workflow with Animated Vertical Gold Line */}
          <div className="lg:col-span-7 relative pl-6 sm:pl-8">
            <div
              className="pointer-events-none absolute left-2 top-3 bottom-3 w-[2px] bg-gradient-to-b from-[var(--color-secondary)] via-[var(--color-secondary)]/50 to-transparent"
              aria-hidden="true"
            />

            <StaggerContainer className="space-y-4">
              {whyChooseUs.steps.map((item) => (
                <StaggerItem key={item.step}>
                  <div className="relative p-5 sm:p-6 rounded-sm bg-white border border-[var(--color-border-light)] hover:border-[var(--color-secondary)] transition-colors">
                    <span
                      className="absolute -left-[25px] sm:-left-[33px] top-6 h-3 w-3 rounded-full bg-[var(--color-secondary)] ring-4 ring-[var(--color-bg-light)]"
                      aria-hidden="true"
                    />
                    <div className="flex items-center gap-3">
                      <span className="text-xl font-extrabold font-mono text-gold-gradient">
                        {item.step}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-[var(--color-text-primary)]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm text-[var(--color-text-secondary)] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
