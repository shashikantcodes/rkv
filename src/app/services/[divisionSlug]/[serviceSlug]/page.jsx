import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  Phone,
  ShieldAlert,
  Tag,
  Users,
} from "lucide-react";
import { getAllServiceParams, getServiceDetail } from "@/lib/serviceContent";
import company from "@/data/company.json";
import mediaData from "@/data/media.json";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Accordion from "@/components/ui/Accordion";
import QuickEnquiryForm from "@/components/forms/QuickEnquiryForm";
import Button from "@/components/ui/Button";
import PageLoaderFallback from "@/components/ui/PageLoaderFallback";
import {
  FadeUp,
  ParallaxBanner,
  StaggerContainer,
  StaggerItem,
  TextReveal,
} from "@/components/ui/MotionPrimitives";

export async function generateStaticParams() {
  return getAllServiceParams();
}

export async function generateMetadata({ params }) {
  const { divisionSlug, serviceSlug } = await params;
  const detail = getServiceDetail(divisionSlug, serviceSlug);
  if (!detail) {
    return { title: `Service Not Found | ${company.name}` };
  }
  return {
    title: `${detail.service.name} | ${detail.division.title} | ${company.name}`,
    description: detail.service.shortDesc,
  };
}

async function ServiceDetailContent({ params }) {
  const { divisionSlug, serviceSlug } = await params;
  const detail = getServiceDetail(divisionSlug, serviceSlug);

  if (!detail) {
    notFound();
  }

  const {
    division,
    service,
    overview,
    benefits,
    targetAudience,
    eligibility,
    documents,
    process,
    timeline,
    pricing,
    faqs,
    relatedServices,
    complianceNote,
  } = detail;

  const heroBg =
    mediaData.servicesByGroup[division.navGroup] ||
    mediaData.servicesByGroup["business-solutions"];

  return (
    <>
      {/* 1. Hero Header with ParallaxBanner */}
      <ParallaxBanner
        src={heroBg.url}
        alt={heroBg.alt}
        priority
        scrimClassName="bg-gradient-to-b from-[#06081f]/92 via-[#06081f]/82 to-[#06081f]/95"
        className="bg-[var(--color-bg-dark)] text-white py-14 lg:py-18 border-b border-[var(--color-border-dark)]"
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
              { label: division.title, href: `/services/${division.slug}` },
              { label: service.name },
            ]}
            theme="dark"
          />

          <div className="max-w-4xl">
            <span className="inline-block px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider bg-[var(--color-secondary)]/15 text-[var(--color-secondary-light)] border border-[var(--color-secondary)]/40 rounded-sm mb-4">
              {division.title}
            </span>
            <TextReveal immediate>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12]">
                {service.name}
              </h1>
            </TextReveal>
            <p className="mt-4 text-base sm:text-lg text-[var(--color-text-muted-dark)] leading-relaxed">
              {overview}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-sm bg-[var(--color-bg-dark-card)] border border-[var(--color-border-dark)] text-xs text-[var(--color-primary-light)]">
                <Clock className="w-4 h-4 text-[var(--color-secondary)]" />
                <span>Timeline: {timeline}</span>
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-sm bg-[var(--color-bg-dark-card)] border border-[var(--color-border-dark)] text-xs text-[var(--color-secondary-light)] font-semibold">
                <Tag className="w-4 h-4 text-[var(--color-secondary)]" />
                <span>{pricing.tier} — Request Consultation</span>
              </div>
            </div>
          </div>
        </div>
      </ParallaxBanner>

      {/* Two-Column Enterprise Layout */}
      <section className="bg-white text-[var(--color-text-primary)] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Main Content (Left 8 Columns) */}
            <div className="lg:col-span-8 space-y-12">
              {/* 2. Benefits & Target Audience */}
              <FadeUp>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-6 rounded-sm bg-[var(--color-bg-light)] border border-[var(--color-border-light)]">
                    <h2 className="text-lg font-bold tracking-tight flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-[var(--color-secondary-dark)]" />
                      <span>Key Business Benefits</span>
                    </h2>
                    <ul className="mt-4 space-y-3">
                      {benefits.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[var(--color-text-secondary)] leading-relaxed"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--color-secondary-dark)] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-6 rounded-sm bg-[var(--color-bg-light)] border border-[var(--color-border-light)]">
                    <h2 className="text-lg font-bold tracking-tight flex items-center gap-2">
                      <Users className="w-5 h-5 text-[var(--color-secondary-dark)]" />
                      <span>Intended Customer Profile</span>
                    </h2>
                    <ul className="mt-4 space-y-3">
                      {targetAudience.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[var(--color-text-secondary)] leading-relaxed"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--color-primary-dark)] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeUp>

              {/* 3. Eligibility & Applicable Conditions */}
              <FadeUp>
                <div className="p-6 sm:p-7 rounded-sm border border-[var(--color-border-light)] bg-white">
                  <h2 className="text-xl font-bold tracking-tight">
                    Eligibility &amp; Applicable Conditions
                  </h2>
                  <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {eligibility.map((cond) => (
                      <li
                        key={cond}
                        className="flex items-start gap-2.5 text-sm text-[var(--color-text-secondary)]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[var(--color-secondary-dark)] shrink-0 mt-0.5" />
                        <span>{cond}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeUp>

              {/* 4. Required Documents */}
              <FadeUp>
                <div className="p-6 sm:p-7 rounded-sm border border-[var(--color-border-light)] bg-[var(--color-bg-light)]">
                  <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                    <FileText className="w-5 h-5 text-[var(--color-secondary-dark)]" />
                    <span>Required Documents Checklist</span>
                  </h2>
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {documents.map((doc) => (
                      <div
                        key={doc}
                        className="flex items-start gap-2.5 p-3.5 rounded-sm bg-white border border-[var(--color-border-light)] text-sm text-[var(--color-text-primary)]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[var(--color-secondary-dark)] shrink-0 mt-0.5" />
                        <span>{doc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeUp>

              {/* 5. Step-by-Step Process */}
              <FadeUp>
                <div>
                  <h2 className="text-xl font-bold tracking-tight mb-5">
                    Step-by-Step Execution Process
                  </h2>
                  <StaggerContainer className="space-y-3">
                    {process.map((stage) => (
                      <StaggerItem key={stage.step}>
                        <div className="flex items-start gap-4 p-5 rounded-sm border border-[var(--color-border-light)] bg-white hover:border-[var(--color-secondary)] transition-colors">
                          <span className="px-2.5 py-1 text-xs font-mono font-bold bg-[var(--color-bg-dark)] text-[var(--color-secondary-light)] rounded-sm shrink-0">
                            {stage.step}
                          </span>
                          <div>
                            <h3 className="text-base font-bold text-[var(--color-text-primary)]">
                              {stage.title}
                            </h3>
                            <p className="mt-1 text-sm text-[var(--color-text-secondary)] leading-relaxed">
                              {stage.desc}
                            </p>
                          </div>
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                </div>
              </FadeUp>

              {/* 6. Estimated Timeline & Indicative Pricing Box */}
              <FadeUp>
                <div className="p-6 sm:p-7 rounded-sm bg-[var(--color-bg-dark)] text-white border border-[var(--color-border-dark)] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="space-y-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-secondary-light)]">
                      Timeline &amp; Engagement Quote
                    </span>
                    <h2 className="text-xl font-bold">{pricing.tier}</h2>
                    <p className="text-sm text-[var(--color-text-muted-dark)] max-w-xl">
                      {pricing.note}
                    </p>
                    <p className="text-xs font-medium text-[var(--color-primary-light)] pt-1">
                      Indicative Timeline: {timeline}
                    </p>
                  </div>
                  <div className="shrink-0">
                    <Button href="#service-enquiry" variant="primary" size="md">
                      Get Custom Quote
                    </Button>
                  </div>
                </div>
              </FadeUp>

              {/* 7. Frequently Asked Questions */}
              <FadeUp>
                <div>
                  <h2 className="text-xl font-bold tracking-tight mb-5">
                    Frequently Asked Questions
                  </h2>
                  <Accordion items={faqs} theme="light" />
                </div>
              </FadeUp>

              {/* 8. Related Services */}
              {relatedServices.length > 0 && (
                <FadeUp>
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <h2 className="text-xl font-bold tracking-tight">
                        Related Services in {division.title}
                      </h2>
                      <Link
                        href={`/services/${division.slug}`}
                        className="text-xs font-semibold text-[var(--color-secondary-dark)] hover:underline"
                      >
                        View All
                      </Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                      {relatedServices.map((rel) => (
                        <Link
                          key={rel.slug}
                          href={`/services/${division.slug}/${rel.slug}`}
                          className="group p-4 rounded-sm bg-[var(--color-bg-light)] border border-[var(--color-border-light)] hover:border-[var(--color-secondary)] transition-colors"
                        >
                          <h3 className="text-sm font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-secondary-dark)]">
                            {rel.name}
                          </h3>
                          <p className="mt-1 text-xs text-[var(--color-text-secondary)] line-clamp-2">
                            {rel.shortDesc}
                          </p>
                          <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-secondary-dark)]">
                            Explore <ArrowRight className="w-3 h-3" />
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </FadeUp>
              )}

              {/* 9. Mandatory Compliance Disclaimer Banner */}
              <FadeUp>
                <div className="p-5 rounded-sm bg-[var(--color-bg-light)] border border-[var(--color-border-light)] flex items-start gap-3">
                  <ShieldAlert className="w-5 h-5 text-[var(--color-secondary-dark)] shrink-0 mt-0.5" />
                  <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">
                    <strong className="uppercase tracking-wider text-[var(--color-text-primary)] mr-1.5">
                      Compliance Disclaimer:
                    </strong>
                    {complianceNote}
                  </p>
                </div>
              </FadeUp>
            </div>

            {/* 10. Sticky Sidebar QuickEnquiryForm & Quick Contact */}
            <aside
              id="service-enquiry"
              className="lg:col-span-4 lg:sticky lg:top-24 space-y-5"
            >
              <QuickEnquiryForm
                defaultService={service.name}
                sourceType="service"
                theme="light"
                heading={`Enquire: ${service.name}`}
              />

              <div className="p-5 rounded-sm bg-[var(--color-bg-dark)] text-white border border-[var(--color-border-dark)] space-y-3">
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-secondary-light)]">
                  Direct Advisory Desk
                </div>
                <p className="text-sm text-[var(--color-text-muted-dark)]">
                  Need urgent assistance or multi-service enterprise structuring?
                </p>
                <a
                  href={`tel:${company.contact.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[var(--color-secondary-light)] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[var(--color-secondary)]" />
                  <span>{company.contact.phone}</span>
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

export default function ServiceDetailPage({ params }) {
  return (
    <Suspense fallback={<PageLoaderFallback />}>
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}

