"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import homeData from "@/data/home.json";
import mediaData from "@/data/media.json";
import Button from "@/components/ui/Button";
import {
  AnimatedCounter,
  ParallaxBanner,
  TextReveal,
} from "@/components/ui/MotionPrimitives";

export default function HeroSection() {
  const { hero } = homeData;
  const heroBg = mediaData.home.heroBg;

  return (
    <ParallaxBanner
      src={heroBg.url}
      alt={heroBg.alt}
      priority
      scrimClassName="bg-gradient-to-b from-[#06081f]/90 via-[#06081f]/82 to-[#06081f]/95"
      className="bg-[var(--color-bg-dark)] pt-16 pb-16 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24 border-b border-[var(--color-border-dark)]"
    >
      {/* Subtle Architectural Grid & Gold Radial Glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-arch-grid opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.18)_0%,rgba(6,8,31,0)_70%)] blur-2xl"
        aria-hidden="true"
      />

      {/* Subtle SVG Cyber/Architectural Accent Lines */}
      <svg
        className="pointer-events-none absolute right-0 top-12 hidden lg:block w-[420px] h-[420px] opacity-25"
        viewBox="0 0 400 400"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="200"
          cy="200"
          r="150"
          stroke="url(#heroGoldGrad)"
          strokeWidth="0.75"
          strokeDasharray="6 6"
        />
        <circle
          cx="200"
          cy="200"
          r="105"
          stroke="#cbd5e1"
          strokeWidth="0.5"
          strokeOpacity="0.4"
        />
        <path
          d="M200 20V380M20 200H380"
          stroke="#cbd5e1"
          strokeWidth="0.5"
          strokeOpacity="0.25"
        />
        <defs>
          <linearGradient id="heroGoldGrad" x1="50" y1="50" x2="350" y2="350">
            <stop stopColor="#f2c94c" />
            <stop offset="1" stopColor="#a67c00" stopOpacity="0.1" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-sm bg-[var(--color-bg-dark-card)]/90 border border-[var(--color-border-dark)] text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-secondary-light)]"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[var(--color-secondary)]" />
            <span>{hero.eyebrow}</span>
          </motion.div>

          {/* Masked Headline Reveal */}
          <TextReveal immediate delay={0.08} className="mt-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-white">
              {hero.headline.split("&")[0]}
              <span className="text-gold-gradient">
                &amp; {hero.headline.split("&")[1]}
              </span>
            </h1>
          </TextReveal>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-6 text-base sm:text-lg lg:text-xl text-[var(--color-text-muted-dark)] leading-relaxed max-w-2xl"
          >
            {hero.subheadline}
          </motion.p>

          {/* Dual CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <Button
              href={hero.primaryCta.href}
              variant="primary"
              size="lg"
              className="group relative overflow-hidden"
            >
              <span>{hero.primaryCta.label}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button href={hero.secondaryCta.href} variant="outline" size="lg">
              {hero.secondaryCta.label}
            </Button>
          </motion.div>
        </div>

        {/* Bottom 4-Stat Glass/Border Bar with AnimatedCounter */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.65,
            delay: 0.36,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-14 lg:mt-18 grid grid-cols-2 lg:grid-cols-4 border border-[var(--color-border-dark)] bg-[var(--color-bg-dark-card)]/80 backdrop-blur-md rounded-sm divide-y sm:divide-y-0 sm:divide-x divide-[var(--color-border-dark)]"
        >
          {hero.stats.map((stat) => (
            <div key={stat.label} className="p-5 sm:p-6">
              <div className="text-2xl sm:text-3xl font-extrabold text-gold-gradient tracking-tight">
                <AnimatedCounter value={stat.value} />
              </div>
              <div className="mt-1 text-xs sm:text-sm font-medium text-[var(--color-primary-light)]">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </ParallaxBanner>
  );
}
