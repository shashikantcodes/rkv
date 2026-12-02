import { Suspense } from "react";
import { notFound } from "next/navigation";
import {
  CheckCircle2,
  FileText,
  Landmark,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import schemes from "@/data/schemes.json";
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
  return schemes.map((scheme) => ({
    slug: scheme.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const scheme = schemes.find((s) => s.slug === slug);
  if (!scheme) {
    return { title: `Scheme Not Found | ${company.name}` };
  }
  return {
    title: `${scheme.title} | Govt Schemes | ${company.name}`,
    description: scheme.summary,
  };
}

async function SchemeDetailContent({ params }) {
  const { slug } = await params;
  const scheme = schemes.find((s) => s.slug === slug);

  if (!scheme) {
    notFound();
  }

  const heroBg = mediaData.schemes.heroBg;

  return (
    <>
      {/* Dark Header with ParallaxBanner */}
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
              { label: "Govt Schemes & Grants", href: "/schemes" },
              { label: scheme.title },
            ]}
            theme="dark"
          />

          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider bg-[var(--color-bg-dark-card)] border border-[var(--color-border-dark)] text-[var(--color-primary-light)] rounded-sm">
                <Landmark className="w-3.5 h-3.5 text-[var(--color-secondary)]" />
                <span>{scheme.category}</span>
              </span>
              <span className="px-3 py-1 text-xs font-bold bg-[var(--color-secondary)] text-[#06081f] rounded-sm">
                Max Benefit: {scheme.maxBenefit}
              </span>
            </div>

            <TextReveal immediate>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12]">
                {scheme.title}
              </h1>
            </TextReveal>
            <p className="mt-3 text-sm font-medium text-[var(--color-secondary-light)]">
              Nodal Authority: {scheme.authority} • Target:{" "}
              {scheme.targetAudience}
            </p>
            <p className="mt-4 text-base sm:text-lg text-[var(--color-text-muted-dark)] leading-relaxed">
              {scheme.summary}
            </p>
          </div>
        </div>
      </ParallaxBanner>

      {/* Two-Column Content */}
      <section className="bg-white text-[var(--color-text-primary)] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-10">
              {/* Key Highlights */}
              <FadeUp>
                <div className="p-6 sm:p-7 rounded-sm bg-[var(--color-bg-light)] border border-[var(--color-border-light)]">
                  <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[var(--color-secondary-dark)]" />
                    <span>Key Scheme Highlights</span>
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {scheme.keyHighlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[var(--color-text-secondary)] leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[var(--color-secondary-dark)] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeUp>

              {/* Eligibility Criteria */}
              <FadeUp>
                <div className="p-6 sm:p-7 rounded-sm border border-[var(--color-border-light)] bg-white">
                  <h2 className="text-xl font-bold tracking-tight">
                    Eligibility Criteria
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {scheme.eligibility.map((item) => (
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
              </FadeUp>

              {/* Documents Required */}
              <FadeUp>
                <div className="p-6 sm:p-7 rounded-sm bg-[var(--color-bg-light)] border border-[var(--color-border-light)]">
                  <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                    <FileText className="w-5 h-5 text-[var(--color-secondary-dark)]" />
                    <span>Documents Required</span>
                  </h2>
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {scheme.documentsRequired.map((doc) => (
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

              {/* Step-by-Step Application Process */}
              <FadeUp>
                <div>
                  <h2 className="text-xl font-bold tracking-tight mb-5">
                    Step-by-Step Application Process
                  </h2>
                  <div className="space-y-3">
                    {scheme.applicationProcess.map((stage) => (
                      <div
                        key={stage.step}
                        className="flex items-start gap-4 p-5 rounded-sm border border-[var(--color-border-light)] bg-white"
                      >
                        <span className="px-2.5 py-1 text-xs font-mono font-bold bg-[var(--color-bg-dark)] text-[var(--color-secondary-light)] rounded-sm shrink-0">
                          {stage.step}
                        </span>
                        <div>
                          <h3 className="text-base font-bold text-[var(--color-text-primary)]">
                            {stage.title}
                          </h3>
                          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                            {stage.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeUp>

              {/* FAQs */}
              {scheme.faqs?.length > 0 && (
                <FadeUp>
                  <div>
                    <h2 className="text-xl font-bold tracking-tight mb-5">
                      Frequently Asked Questions
                    </h2>
                    <Accordion items={scheme.faqs} theme="light" />
                  </div>
                </FadeUp>
              )}

              {/* Official Compliance Note */}
              <FadeUp>
                <div className="p-5 rounded-sm bg-[var(--color-bg-light)] border border-[var(--color-border-light)] flex items-start gap-3">
                  <ShieldAlert className="w-5 h-5 text-[var(--color-secondary-dark)] shrink-0 mt-0.5" />
                  <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">
                    <strong className="uppercase tracking-wider text-[var(--color-text-primary)] mr-1.5">
                      Official Compliance Note:
                    </strong>
                    {scheme.officialNote}
                  </p>
                </div>
              </FadeUp>
            </div>

            {/* Sticky Sidebar QuickEnquiryForm */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24">
              <QuickEnquiryForm
                defaultService={scheme.title}
                sourceType="scheme"
                theme="light"
                heading="Check Eligibility & Apply"
                subheading="Request a scheme eligibility review and DPR documentation quote."
              />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

export default function SchemeDetailPage({ params }) {
  return (
    <Suspense fallback={<PageLoaderFallback />}>
      <SchemeDetailContent params={params} />
    </Suspense>
  );
}

