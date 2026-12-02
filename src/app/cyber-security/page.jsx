import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Bug,
  Lock,
  Server,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import cyberData from "@/data/cyberSecurity.json";
import company from "@/data/company.json";
import mediaData from "@/data/media.json";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Button from "@/components/ui/Button";
import QuickEnquiryForm from "@/components/forms/QuickEnquiryForm";
import {
  AnimatedCounter,
  FadeUp,
  ParallaxBanner,
  SlideInLeft,
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
  TextReveal,
} from "@/components/ui/MotionPrimitives";

export const metadata = {
  title: `Cyber Security, VAPT & Hack Recovery | ${company.name}`,
  description: cyberData.hero.subtitle,
};

const SERVICE_ICONS = [ShieldAlert, Lock, Bug, AlertTriangle, Server, ShieldCheck];

export default function CyberSecurityHubPage() {
  const { hero, threatStats, emergencyBanner, methodology, services } = cyberData;
  const { hubHeroBg, auditVisual } = mediaData.cyberSecurity;

  return (
    <div className="bg-[var(--color-bg-dark)] text-[var(--color-text-on-dark)]">
      {/* Dark-Tech Hero with ParallaxBanner & Scan Line */}
      <ParallaxBanner
        src={hubHeroBg.url}
        alt={hubHeroBg.alt}
        priority
        scrimClassName="bg-gradient-to-b from-[#06081f]/90 via-[#06081f]/82 to-[#06081f]/95"
        className="py-16 lg:py-24 border-b border-[var(--color-border-dark)]"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-arch-grid opacity-70"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-[var(--color-secondary)]/12 to-transparent animate-cyber-scan"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Cyber Security & VAPT" },
            ]}
            theme="dark"
          />

          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[var(--color-bg-dark-card)] border border-[var(--color-secondary)]/40 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-secondary-light)]">
              <ShieldAlert className="w-3.5 h-3.5 text-[var(--color-secondary)]" />
              <span>{hero.eyebrow}</span>
            </span>

            <TextReveal immediate className="mt-6">
              <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight leading-[1.08] text-white">
                {hero.title}
              </h1>
            </TextReveal>
            <p className="mt-5 text-base sm:text-lg text-[var(--color-text-muted-dark)] leading-relaxed max-w-2xl">
              {hero.subtitle}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button href="#cyber-assessment" variant="primary" size="lg">
                <span>{hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                href="/cyber-security/website-hack-recovery"
                variant="outline"
                size="lg"
              >
                {hero.secondaryCta}
              </Button>
            </div>
          </div>

          {/* Stats Bar with AnimatedCounter */}
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 border border-[var(--color-border-dark)] bg-[var(--color-bg-dark-card)]/85 backdrop-blur-md rounded-sm divide-y sm:divide-y-0 sm:divide-x divide-[var(--color-border-dark)]">
            {threatStats.map((stat) => (
              <div key={stat.label} className="p-5 sm:p-6">
                <div className="text-2xl sm:text-3xl font-extrabold text-gold-gradient">
                  <AnimatedCounter value={stat.value} />
                </div>
                <div className="mt-1 text-xs sm:text-sm text-[var(--color-primary-light)]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </ParallaxBanner>

      {/* Emergency Hack Response Strip */}
      <section className="bg-[#0a0f2c] border-b border-[var(--color-secondary)]/30 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 p-6 rounded-sm bg-[var(--color-bg-dark-card)] border border-[var(--color-secondary)]/40">
            <div className="space-y-1.5 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-secondary-light)]">
                <AlertTriangle className="w-4 h-4 text-[var(--color-secondary)]" />
                <span>{emergencyBanner.eyebrow}</span>
              </div>
              <h2 className="text-xl font-bold text-white">
                {emergencyBanner.title}
              </h2>
              <p className="text-sm text-[var(--color-text-muted-dark)] leading-relaxed">
                {emergencyBanner.description}
              </p>
            </div>
            <div className="shrink-0">
              <Button
                href="/cyber-security/website-hack-recovery"
                variant="primary"
                size="md"
              >
                <span>Start Emergency Recovery</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Cyber Security Service Cards */}
      <section className="py-16 lg:py-20 border-b border-[var(--color-border-dark)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUp className="max-w-2xl mb-12">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-secondary)] mb-2">
              Specialized Defense Capabilities
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
              End-to-End Cyber Security &amp; Ethical Hacking Services
            </h2>
          </FadeUp>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((srv, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              return (
                <StaggerItem key={srv.slug}>
                  <SpotlightCard className="h-full rounded-sm bg-[var(--color-bg-dark-card)] border border-[var(--color-border-dark)] hover:border-[var(--color-secondary)] transition-colors">
                    <Link
                      href={`/cyber-security/${srv.slug}`}
                      className="group h-full flex flex-col justify-between p-6"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <div className="p-2.5 rounded-sm bg-[var(--color-secondary)]/10 border border-[var(--color-secondary)]/30 text-[var(--color-secondary-light)]">
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-[var(--color-secondary)]/15 text-[var(--color-secondary-light)] border border-[var(--color-secondary)]/40 rounded-sm">
                            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-secondary-light)] animate-pulse" />
                            <span>{srv.severityBadge}</span>
                          </span>
                        </div>

                        <h3 className="mt-5 text-lg font-bold text-white group-hover:text-[var(--color-secondary-light)] transition-colors">
                          {srv.title}
                        </h3>
                        <p className="mt-2 text-sm text-[var(--color-text-muted-dark)] leading-relaxed">
                          {srv.shortDesc}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-[var(--color-border-dark)] flex items-center justify-between text-xs font-semibold text-[var(--color-secondary-light)]">
                        <span>Timeline: {srv.timeline}</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </Link>
                  </SpotlightCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 4-Step Security Audit Methodology */}
      <section className="py-16 lg:py-20 border-b border-[var(--color-border-dark)] bg-[#080c26]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUp className="max-w-2xl mb-12">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-secondary)] mb-2">
              Audit Methodology
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              4-Stage Security &amp; Hardening Protocol
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <SlideInLeft className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[var(--color-secondary)]/40 bg-[var(--color-bg-dark)]">
                <Image
                  src={auditVisual.url}
                  alt={auditVisual.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center opacity-80"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06081f]/85 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--color-secondary-light)]">
                    OWASP &amp; CIS Aligned
                  </span>
                  <p className="text-sm font-semibold text-white">
                    Manual exploitation + automated telemetry verification
                  </p>
                </div>
              </div>
            </SlideInLeft>

            <StaggerContainer className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {methodology.map((stage) => (
                <StaggerItem key={stage.step}>
                  <SpotlightCard className="h-full rounded-sm bg-[var(--color-bg-dark-card)] border border-[var(--color-border-dark)]">
                    <div className="p-6">
                      <span className="text-2xl font-extrabold font-mono text-gold-gradient">
                        {stage.step}
                      </span>
                      <h3 className="mt-3 text-base font-bold text-white">
                        {stage.title}
                      </h3>
                      <p className="mt-2 text-sm text-[var(--color-text-muted-dark)] leading-relaxed">
                        {stage.description}
                      </p>
                    </div>
                  </SpotlightCard>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* Dark-Themed QuickEnquiryForm */}
      <section id="cyber-assessment" className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <FadeUp className="lg:col-span-6 space-y-5">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-secondary-light)]">
                Confidential Security Desk
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-white">
                Request a Free Security Assessment
              </h2>
              <p className="text-base text-[var(--color-text-muted-dark)] leading-relaxed">
                Whether you are preparing for an enterprise VAPT compliance
                audit, testing a mobile app before launch, or resolving an active
                website breach, our Cyber Defense Unit responds rapidly under
                strict NDA.
              </p>

              <div className="p-4 rounded-sm bg-[var(--color-bg-dark-card)] border border-[var(--color-border-dark)] text-xs text-[var(--color-text-muted-dark)] leading-relaxed">
                <strong className="uppercase tracking-wider text-white mr-1.5">
                  Authorization Policy:
                </strong>
                All ethical hacking, penetration testing, and server remediation
                engagements are performed strictly with written asset ownership
                authorization.
              </div>
            </FadeUp>

            <div className="lg:col-span-6">
              <QuickEnquiryForm
                defaultService="Cyber Security & VAPT Assessment"
                sourceType="cyber-security"
                theme="dark"
                heading="Request a Free Security Assessment"
                subheading="Our security engineers will respond with scope & timeline details."
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

