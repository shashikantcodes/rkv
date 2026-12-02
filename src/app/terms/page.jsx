import legalData from "@/data/legal.json";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

export const metadata = {
  title: "Terms & Compliance Disclaimer",
  description: legalData.terms.intro,
};

export default function TermsPage() {
  const { terms, lastUpdated } = legalData;

  return (
    <>
      <section className="bg-[var(--color-bg-dark)] text-white py-14 lg:py-18 border-b border-[var(--color-border-dark)]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Terms & Compliance" },
            ]}
            theme="dark"
          />
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-secondary-light)] mb-2">
            {terms.eyebrow}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {terms.title}
          </h1>
          <p className="mt-3 text-xs font-medium text-[var(--color-text-muted-dark)]">
            Last Updated: {lastUpdated}
          </p>
        </div>
      </section>

      <section className="bg-white text-[var(--color-text-primary)] py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <p className="text-base text-[var(--color-text-secondary)] leading-relaxed border-b border-[var(--color-border-light)] pb-6">
            {terms.intro}
          </p>

          <div className="space-y-6">
            {terms.sections.map((section) => (
              <div
                key={section.title}
                className="p-6 rounded-sm bg-[var(--color-bg-light)] border border-[var(--color-border-light)]"
              >
                <h2 className="text-lg font-bold text-[var(--color-text-primary)]">
                  {section.title}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed">
                  {section.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

