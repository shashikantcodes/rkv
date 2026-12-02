import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getAllDivisions, getDivisionBySlug } from "@/lib/serviceContent";
import company from "@/data/company.json";
import mediaData from "@/data/media.json";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import DivisionIcon from "@/components/ui/DivisionIcon";
import Button from "@/components/ui/Button";
import QuickEnquiryForm from "@/components/forms/QuickEnquiryForm";
import PageLoaderFallback from "@/components/ui/PageLoaderFallback";
import {
  FadeUp,
  ParallaxBanner,
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
  TextReveal,
} from "@/components/ui/MotionPrimitives";

export async function generateStaticParams() {
  const divisions = getAllDivisions();
  return divisions.map((div) => ({
    divisionSlug: div.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { divisionSlug } = await params;
  const division = getDivisionBySlug(divisionSlug);
  if (!division) {
    return { title: `Division Not Found | ${company.name}` };
  }
  return {
    title: `${division.title} | ${company.name}`,
    description: division.shortDescription,
  };
}

async function DivisionDetailContent({ params }) {
  const { divisionSlug } = await params;
  const division = getDivisionBySlug(divisionSlug);

  if (!division) {
    notFound();
  }

  const heroBg =
    mediaData.servicesByGroup[division.navGroup] ||
    mediaData.servicesByGroup["business-solutions"];

  return (
    <>
      {/* Dark Architectural Header with ParallaxBanner */}
      <ParallaxBanner
        src={heroBg.url}
        alt={heroBg.alt}
        priority
        scrimClassName="bg-gradient-to-b from-[#06081f]/92 via-[#06081f]/82 to-[#06081f]/95"
        className="bg-[var(--color-bg-dark)] text-white py-16 lg:py-20 border-b border-[var(--color-border-dark)]"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-arch-grid opacity-65"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: division.title },
            ]}
            theme="dark"
          />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-sm bg-[var(--color-secondary)]/15 border border-[var(--color-secondary)]/40 text-[var(--color-secondary-light)]">
                  <DivisionIcon name={division.icon} className="w-5 h-5" />
                </div>
                <span className="px-2.5 py-1 text-xs font-semibold uppercase tracking-wider bg-[var(--color-bg-dark-card)] border border-[var(--color-border-dark)] text-[var(--color-primary-light)] rounded-sm">
                  Division {String(division.id).padStart(2, "0")} •{" "}
                  {division.services.length} Services
                </span>
              </div>

              <TextReveal immediate>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1]">
                  {division.title}
                </h1>
              </TextReveal>
              <p className="mt-4 text-base sm:text-lg text-[var(--color-text-muted-dark)] leading-relaxed">
                {division.shortDescription}
              </p>
            </div>

            <div className="shrink-0">
              <Button href="#division-enquiry" variant="primary" size="lg">
                <span>Consult on {division.title}</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </ParallaxBanner>

      {/* Services Grid */}
      <section className="bg-[var(--color-bg-light)] text-[var(--color-text-primary)] py-16 lg:py-20 border-b border-[var(--color-border-light)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUp className="mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Specialized Services in This Division
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--color-text-secondary)]">
              Select any service below to view detailed eligibility, required
              documents, process steps, and FAQs.
            </p>
          </FadeUp>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {division.services.map((service, index) => (
              <StaggerItem key={service.slug}>
                <SpotlightCard className="h-full rounded-sm bg-white border border-[var(--color-border-light)] hover:border-[var(--color-secondary)] hover:shadow-lg transition-all duration-200">
                  <Link
                    href={`/services/${division.slug}/${service.slug}`}
                    className="group h-full flex flex-col justify-between p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs font-mono font-semibold text-[var(--color-primary)]">
                        <span>
                          {String(division.id).padStart(2, "0")}.
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <ArrowRight className="w-4 h-4 text-[var(--color-secondary-dark)] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                      </div>
                      <h3 className="mt-3 text-lg font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-secondary-dark)] transition-colors">
                        {service.name}
                      </h3>
                      <p className="mt-2 text-sm text-[var(--color-text-secondary)] leading-relaxed">
                        {service.shortDesc}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-[var(--color-border-light)] text-xs font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-secondary-dark)] flex items-center gap-1.5">
                      <span>View Full Service Guide</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Bottom Split Section: Why RK VNEXA + QuickEnquiryForm */}
      <section
        id="division-enquiry"
        className="bg-white text-[var(--color-text-primary)] py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <FadeUp className="lg:col-span-7 space-y-6">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-secondary-dark)]">
                Why RK VNEXA
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Structured Execution for {division.title}
              </h2>
              <p className="text-base text-[var(--color-text-secondary)] leading-relaxed">
                {company.positioning}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  "Dedicated division specialists & transparent timelines",
                  "Audit-ready documentation & regulatory alignment",
                  "Single-window integration across 21 business verticals",
                  "Executed with qualified CA, CS, legal & tech partners",
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-2.5 p-4 rounded-sm bg-[var(--color-bg-light)] border border-[var(--color-border-light)]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[var(--color-secondary-dark)] shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-[var(--color-text-primary)]">
                      {point}
                    </span>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-sm bg-[var(--color-bg-light)] border border-[var(--color-border-light)] text-xs text-[var(--color-text-secondary)] leading-relaxed">
                <strong className="uppercase tracking-wider text-[var(--color-text-primary)] mr-1.5">
                  Compliance Note:
                </strong>
                {company.complianceDisclaimer}
              </div>
            </FadeUp>

            <div className="lg:col-span-5">
              <QuickEnquiryForm
                defaultService={division.title}
                sourceType="service"
                theme="light"
                heading={`Enquire: ${division.title}`}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function DivisionDetailPage({ params }) {
  return (
    <Suspense fallback={<PageLoaderFallback />}>
      <DivisionDetailContent params={params} />
    </Suspense>
  );
}

