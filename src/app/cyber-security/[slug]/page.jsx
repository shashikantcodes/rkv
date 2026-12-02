import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import cyberData from "@/data/cyberSecurity.json";
import company from "@/data/company.json";
import mediaData from "@/data/media.json";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Accordion from "@/components/ui/Accordion";
import QuickEnquiryForm from "@/components/forms/QuickEnquiryForm";
import PageLoaderFallback from "@/components/ui/PageLoaderFallback";
import {
  FadeUp,
  ParallaxBanner,
  TextReveal,
} from "@/components/ui/MotionPrimitives";

export async function generateStaticParams() {
  return cyberData.services.map((srv) => ({
    slug: srv.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = cyberData.services.find((s) => s.slug === slug);
  if (!service) {
    return { title: `Cyber Security Service | ${company.name}` };
  }
  return {
    title: `${service.title} | Cyber Security | ${company.name}`,
    description: service.shortDesc,
  };
}

async function CyberSecurityDetailContent({ params }) {
  const { slug } = await params;
  const service = cyberData.services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const related = cyberData.services.filter((s) => s.slug !== service.slug).slice(0, 3);
  const { hubHeroBg } = mediaData.cyberSecurity;

  return (
    <div className="bg-[var(--color-bg-dark)] text-[var(--color-text-on-dark)]">
      {/* Header with ParallaxBanner */}
      <ParallaxBanner
        src={hubHeroBg.url}
        alt={hubHeroBg.alt}
        priority
        scrimClassName="bg-gradient-to-b from-[#06081f]/92 via-[#06081f]/82 to-[#06081f]/95"
        className="py-14 lg:py-18 border-b border-[var(--color-border-dark)]"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-arch-grid opacity-65"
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
              { label: "Cyber Security", href: "/cyber-security" },
              { label: service.title },
            ]}
            theme="dark"
          />

          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider bg-[var(--color-secondary)]/15 text-[var(--color-secondary-light)] border border-[var(--color-secondary)]/40 rounded-sm mb-4">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>{service.severityBadge}</span>
            </span>

            <TextReveal immediate>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12] text-white">
                {service.title}
              </h1>
            </TextReveal>
            <p className="mt-4 text-base sm:text-lg text-[var(--color-text-muted-dark)] leading-relaxed">
              {service.overview}
            </p>

            <div className="mt-6 inline-flex items-center gap-2 px-3.5 py-2 rounded-sm bg-[var(--color-bg-dark-card)] border border-[var(--color-border-dark)] text-xs text-[var(--color-primary-light)]">
              <Clock className="w-4 h-4 text-[var(--color-secondary)]" />
              <span>Indicative Turnaround: {service.timeline}</span>
            </div>
          </div>
        </div>
      </ParallaxBanner>

      {/* Two-Column Detail Content */}
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-10">
              {/* What We Test / Audit Scope */}
              <FadeUp>
                <div className="p-6 sm:p-7 rounded-sm bg-[var(--color-bg-dark-card)] border border-[var(--color-border-dark)]">
                  <h2 className="text-xl font-bold text-white">
                    Audit Scope &amp; What We Test
                  </h2>
                  <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {service.whatWeTest.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[var(--color-text-muted-dark)]"
                      >
                        <ShieldCheck className="w-4 h-4 text-[var(--color-secondary)] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeUp>

              {/* Deliverables */}
              <FadeUp>
                <div className="p-6 sm:p-7 rounded-sm bg-[var(--color-bg-dark-card)] border border-[var(--color-border-dark)]">
                  <h2 className="text-xl font-bold text-white">
                    Key Deliverables
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {service.deliverables.map((del) => (
                      <li
                        key={del}
                        className="flex items-start gap-2.5 text-sm text-[var(--color-primary-light)]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[var(--color-secondary-light)] shrink-0 mt-0.5" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeUp>

              {/* Step-by-Step Process */}
              <FadeUp>
                <div>
                  <h2 className="text-xl font-bold text-white mb-5">
                    Execution Workflow
                  </h2>
                  <div className="space-y-3">
                    {service.process.map((stage) => (
                      <div
                        key={stage.step}
                        className="flex items-start gap-4 p-5 rounded-sm bg-[var(--color-bg-dark-card)] border border-[var(--color-border-dark)]"
                      >
                        <span className="px-2.5 py-1 text-xs font-mono font-bold bg-[var(--color-secondary)] text-[#06081f] rounded-sm shrink-0">
                          {stage.step}
                        </span>
                        <div>
                          <h3 className="text-base font-bold text-white">
                            {stage.title}
                          </h3>
                          <p className="mt-1 text-sm text-[var(--color-text-muted-dark)]">
                            {stage.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeUp>

              {/* FAQs */}
              {service.faqs?.length > 0 && (
                <FadeUp>
                  <div>
                    <h2 className="text-xl font-bold text-white mb-5">
                      Frequently Asked Questions
                    </h2>
                    <Accordion items={service.faqs} theme="dark" />
                  </div>
                </FadeUp>
              )}

              {/* Related Cyber Services */}
              <FadeUp>
                <div>
                  <h2 className="text-xl font-bold text-white mb-5">
                    Other Cyber Defense Services
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {related.map((rel) => (
                      <Link
                        key={rel.slug}
                        href={`/cyber-security/${rel.slug}`}
                        className="group p-4 rounded-sm bg-[var(--color-bg-dark-card)] border border-[var(--color-border-dark)] hover:border-[var(--color-secondary)] transition-colors"
                      >
                        <h3 className="text-sm font-bold text-white group-hover:text-[var(--color-secondary-light)]">
                          {rel.title}
                        </h3>
                        <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-secondary-light)]">
                          Explore <ArrowRight className="w-3 h-3" />
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </FadeUp>
            </div>

            {/* Sticky Dark QuickEnquiryForm */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24">
              <QuickEnquiryForm
                defaultService={service.title}
                sourceType="cyber-security"
                theme="dark"
                heading="Request Security Assessment"
                subheading="Direct encrypted intake for VAPT, audits, or emergency recovery."
              />
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function CyberSecurityDetailPage({ params }) {
  return (
    <Suspense fallback={<PageLoaderFallback />}>
      <CyberSecurityDetailContent params={params} />
    </Suspense>
  );
}

