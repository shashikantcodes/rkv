"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ShieldAlert, Lock, Bug, Server, ArrowRight } from "lucide-react";
import homeData from "@/data/home.json";
import mediaData from "@/data/media.json";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import {
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

const HIGHLIGHT_ICONS = [ShieldAlert, Lock, Bug, Server];

export default function CyberSecuritySpotlight() {
  const { cyberSpotlight } = homeData;
  const bgImage = mediaData.cyberSecurity.spotlightBg;

  return (
    <section className="relative overflow-hidden bg-[var(--color-bg-dark)] text-[var(--color-text-on-dark)] py-20 lg:py-24 border-b border-[var(--color-border-dark)]">
      {/* Background Cyber Image + Deep Scrim */}
      <Image
        src={bgImage.url}
        alt={bgImage.alt}
        fill
        sizes="100vw"
        className="pointer-events-none object-cover object-center opacity-20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#06081f]/95 via-[#06081f]/88 to-[#06081f]/80"
        aria-hidden="true"
      />

      {/* Background Grid & Subtle Gold Glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-arch-grid opacity-55"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.14)_0%,rgba(6,8,31,0)_70%)] blur-2xl"
        aria-hidden="true"
      />

      {/* Pure-CSS Animated Vertical Cyber Scan Line */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-[var(--color-secondary)]/12 to-transparent animate-cyber-scan"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Content + Animated Radar/Shield Visual */}
          <div className="lg:col-span-5 space-y-6">
            <SectionHeading
              eyebrow={cyberSpotlight.eyebrow}
              title={cyberSpotlight.title}
              subtitle={cyberSpotlight.subtitle}
              theme="dark"
            />

            {/* Lightweight Animated Cyber Radar/Shield SVG */}
            <div className="relative w-full max-w-[340px] h-[180px] rounded-sm border border-[var(--color-border-dark)] bg-[var(--color-bg-dark-card)]/90 p-5 flex items-center justify-between overflow-hidden">
              <div className="relative flex items-center justify-center w-24 h-24 shrink-0">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border border-dashed border-[var(--color-secondary)]/55"
                />
                <motion.div
                  animate={{ scale: [1, 1.16, 1], opacity: [0.35, 0.85, 0.35] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-3 rounded-full border border-[var(--color-secondary)]/50"
                />
                <ShieldAlert className="w-8 h-8 text-[var(--color-secondary-light)] relative z-10" />
              </div>

              <div className="pl-4 space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-secondary)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-secondary-light)] animate-pulse" />
                  <span>Active Defense</span>
                </div>
                <div className="text-sm font-bold text-white">
                  24/7 Incident &amp; VAPT Desk
                </div>
                <div className="text-xs text-[var(--color-text-muted-dark)]">
                  Hack Recovery • OWASP Audits • Server Hardening
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button href={cyberSpotlight.ctaHref} variant="primary" size="md">
                <span>{cyberSpotlight.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                href={cyberSpotlight.secondaryCtaHref}
                variant="outline"
                size="md"
              >
                {cyberSpotlight.secondaryCtaLabel}
              </Button>
            </div>
          </div>

          {/* Right 2x2 SpotlightCard Highlights */}
          <StaggerContainer className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {cyberSpotlight.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              return (
                <StaggerItem key={item.title}>
                  <SpotlightCard className="h-full rounded-sm bg-[var(--color-bg-dark-card)]/95 border border-[var(--color-border-dark)] hover:border-[var(--color-secondary)]/60 transition-colors">
                    <div className="p-6">
                      <div className="flex items-center justify-between gap-2">
                        <div className="p-2.5 rounded-sm bg-[var(--color-secondary)]/10 border border-[var(--color-secondary)]/30 text-[var(--color-secondary-light)]">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-white/[0.06] text-[var(--color-primary-light)] border border-[var(--color-border-dark)] rounded-sm">
                          {item.badge}
                        </span>
                      </div>

                      <h3 className="mt-5 text-base font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm text-[var(--color-text-muted-dark)] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </SpotlightCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
