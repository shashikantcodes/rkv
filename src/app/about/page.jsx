import Image from "next/image";
import { CheckCircle2, Compass, ShieldCheck, Target } from "lucide-react";
import aboutData from "@/data/about.json";
import company from "@/data/company.json";
import mediaData from "@/data/media.json";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import SectionHeading from "@/components/ui/SectionHeading";
import HomeCTA from "@/components/home/HomeCTA";
import {
  AnimatedCounter,
  FadeUp,
  ParallaxBanner,
  SlideInLeft,
  SlideInRight,
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
  TextReveal,
} from "@/components/ui/MotionPrimitives";

export const metadata = {
  title: "About Us",
  description: aboutData.hero.subtext,
};

export default function AboutPage() {
  const {
    hero,
    metrics,
    overview,
    leadership,
    missionVision,
    pillars,
    governanceNote,
  } = aboutData;

  const { heroBg, storyImage, directorVisual } = mediaData.about;

  return (
    <>
      {/* Dark Architectural Hero with ParallaxBanner */}
      <ParallaxBanner
        src={heroBg.url}
        alt={heroBg.alt}
        priority
        scrimClassName="bg-gradient-to-b from-[#06081f]/92 via-[#06081f]/82 to-[#06081f]/95"
        className="bg-[var(--color-bg-dark)] text-white py-16 lg:py-22 border-b border-[var(--color-border-dark)]"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-arch-grid opacity-65"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "About Us" }]}
            theme="dark"
          />

          <div className="max-w-3xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-secondary-light)] mb-3">
              {hero.eyebrow}
            </span>
            <TextReveal immediate>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1]">
                {hero.headline}
              </h1>
            </TextReveal>
            <p className="mt-5 text-base sm:text-lg text-[var(--color-text-muted-dark)] leading-relaxed">
              {hero.subtext}
            </p>
          </div>

          {/* 4-Metric Credibility Strip with AnimatedCounter */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border border-[var(--color-border-dark)] bg-[var(--color-bg-dark-card)]/85 backdrop-blur-md rounded-sm divide-y sm:divide-y-0 sm:divide-x divide-[var(--color-border-dark)]">
            {metrics.map((m) => (
              <div key={m.label} className="p-5 sm:p-6">
                <div className="text-2xl sm:text-3xl font-extrabold text-gold-gradient">
                  <AnimatedCounter value={m.value} />
                </div>
                <div className="mt-1 text-xs sm:text-sm text-[var(--color-primary-light)]">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </ParallaxBanner>

      {/* Who We Are + Strategy Visual & Leadership Spotlight */}
      <section className="bg-white text-[var(--color-text-primary)] py-16 lg:py-24 border-b border-[var(--color-border-light)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <SlideInLeft className="lg:col-span-6 space-y-5">
              <SectionHeading
                eyebrow={overview.eyebrow}
                title={overview.title}
                theme="light"
              />
              <div className="space-y-4 pt-2">
                {overview.paragraphs.map((para) => (
                  <p
                    key={para}
                    className="text-base text-[var(--color-text-secondary)] leading-relaxed"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </SlideInLeft>

            <SlideInRight className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[var(--color-border-light)] bg-[var(--color-bg-dark)] shadow-lg group">
                <Image
                  src={storyImage.url}
                  alt={storyImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06081f]/70 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--color-secondary-light)]">
                    21 Specialized Divisions
                  </span>
                  <p className="text-sm font-semibold">
                    Consultancy, MCA Compliance, Funding &amp; Cyber Resilience
                  </p>
                </div>
              </div>
            </SlideInRight>
          </div>

          {/* Director Executive Card */}
          <FadeUp>
            <SpotlightCard className="rounded-sm bg-[var(--color-bg-dark)] text-white border border-[var(--color-secondary)]/55 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="relative lg:col-span-4 min-h-[220px] bg-[#080c26] border-b lg:border-b-0 lg:border-r border-[var(--color-border-dark)] overflow-hidden">
                  <Image
                    src={directorVisual.url}
                    alt={directorVisual.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover object-center opacity-35"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06081f] via-[#06081f]/60 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="relative z-10 h-full p-7 flex flex-col justify-between">
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-secondary-light)]">
                      {leadership.eyebrow}
                    </span>
                    <div className="mt-6 flex items-center gap-4">
                      <div className="h-16 w-16 rounded-sm bg-gradient-to-br from-[var(--color-secondary-light)] via-[var(--color-secondary)] to-[var(--color-secondary-dark)] flex items-center justify-center text-[#06081f] font-extrabold text-xl shrink-0 shadow-[0_0_24px_var(--color-gold-glow)]">
                        {leadership.initials}
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-white">
                          {leadership.name}
                        </h2>
                        <p className="text-xs font-medium text-[var(--color-primary-light)] mt-0.5">
                          {leadership.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-8 p-7 sm:p-9 flex flex-col justify-between">
                  <blockquote className="text-base sm:text-lg text-[var(--color-text-on-dark)] leading-relaxed italic">
                    &ldquo;{leadership.statement}&rdquo;
                  </blockquote>

                  <div className="mt-6 pt-5 border-t border-[var(--color-border-dark)] flex flex-wrap gap-4">
                    {leadership.focusAreas.map((area) => (
                      <div
                        key={area}
                        className="flex items-center gap-2 text-xs font-medium text-[var(--color-primary-light)]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[var(--color-secondary)] shrink-0" />
                        <span>{area}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </FadeUp>
        </div>
      </section>

      {/* Mission, Vision & 4 Core Pillars */}
      <section className="bg-[var(--color-bg-light)] text-[var(--color-text-primary)] py-16 lg:py-24 border-b border-[var(--color-border-light)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FadeUp>
              <SpotlightCard className="h-full rounded-sm bg-white border border-[var(--color-border-light)] hover:border-[var(--color-secondary)]">
                <div className="p-7">
                  <div className="p-2.5 w-fit rounded-sm bg-[var(--color-bg-light)] border border-[var(--color-border-light)] text-[var(--color-secondary-dark)]">
                    <Target className="w-5 h-5" />
                  </div>
                  <h2 className="mt-4 text-xl font-bold">
                    {missionVision.mission.title}
                  </h2>
                  <p className="mt-2.5 text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed">
                    {missionVision.mission.description}
                  </p>
                </div>
              </SpotlightCard>
            </FadeUp>

            <FadeUp delay={0.08}>
              <SpotlightCard className="h-full rounded-sm bg-white border border-[var(--color-border-light)] hover:border-[var(--color-secondary)]">
                <div className="p-7">
                  <div className="p-2.5 w-fit rounded-sm bg-[var(--color-bg-light)] border border-[var(--color-border-light)] text-[var(--color-secondary-dark)]">
                    <Compass className="w-5 h-5" />
                  </div>
                  <h2 className="mt-4 text-xl font-bold">
                    {missionVision.vision.title}
                  </h2>
                  <p className="mt-2.5 text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed">
                    {missionVision.vision.description}
                  </p>
                </div>
              </SpotlightCard>
            </FadeUp>
          </div>

          <div>
            <SectionHeading
              eyebrow="Core Operating Principles"
              title="4 Pillars of RK VNEXA Execution"
              theme="light"
            />

            <StaggerContainer className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {pillars.map((pillar) => (
                <StaggerItem key={pillar.code}>
                  <SpotlightCard className="h-full rounded-sm bg-white border border-[var(--color-border-light)] hover:border-[var(--color-secondary)] transition-colors">
                    <div className="p-6">
                      <span className="text-2xl font-extrabold font-mono text-gold-gradient">
                        {pillar.code}
                      </span>
                      <h3 className="mt-4 text-base font-bold">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm text-[var(--color-text-secondary)] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </SpotlightCard>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          {/* Compliance & Governance Framework */}
          <FadeUp>
            <div className="p-6 sm:p-7 rounded-sm bg-white border border-[var(--color-border-light)] flex items-start gap-4">
              <ShieldCheck className="w-6 h-6 text-[var(--color-secondary-dark)] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-base font-bold text-[var(--color-text-primary)]">
                  {governanceNote.title}
                </h3>
                <p className="mt-1.5 text-sm text-[var(--color-text-secondary)] leading-relaxed">
                  {governanceNote.description}
                </p>
                <p className="mt-2 text-xs text-[var(--color-primary)]">
                  Official Entity: {company.name}
                </p>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      <HomeCTA />
    </>
  );
}
