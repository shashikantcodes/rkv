import { Clock, Mail, MapPin, Phone, ShieldAlert } from "lucide-react";
import contactData from "@/data/contact.json";
import company from "@/data/company.json";
import mediaData from "@/data/media.json";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Accordion from "@/components/ui/Accordion";
import ContactFormClient from "@/components/contact/ContactFormClient";
import {
  FadeUp,
  ParallaxBanner,
  SpotlightCard,
  TextReveal,
} from "@/components/ui/MotionPrimitives";

export const metadata = {
  title: "Contact Us",
  description: contactData.hero.subtext,
};

export default function ContactPage() {
  const { hero, slaBadge, emergencyCyberNote, faqs } = contactData;
  const heroBg = mediaData.contact.heroBg;

  return (
    <>
      {/* Dark Hero with ParallaxBanner */}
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
            items={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
            theme="dark"
          />

          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] bg-[var(--color-secondary)]/15 text-[var(--color-secondary-light)] border border-[var(--color-secondary)]/40 rounded-sm mb-4">
              {slaBadge}
            </span>
            <TextReveal immediate>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1]">
                {hero.headline}
              </h1>
            </TextReveal>
            <p className="mt-4 text-base sm:text-lg text-[var(--color-text-muted-dark)] leading-relaxed">
              {hero.subtext}
            </p>
          </div>
        </div>
      </ParallaxBanner>

      {/* Two-Column Contact Layout */}
      <section className="bg-white text-[var(--color-text-primary)] py-16 lg:py-20 border-b border-[var(--color-border-light)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Info Cards */}
            <FadeUp className="lg:col-span-5 space-y-5">
              <SpotlightCard className="rounded-sm bg-[var(--color-bg-light)] border border-[var(--color-border-light)] hover:border-[var(--color-secondary)]">
                <div className="p-6 space-y-5">
                  <h2 className="text-lg font-bold">Direct Corporate Desk</h2>

                  <div className="space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                      <Mail className="w-4 h-4 text-[var(--color-secondary-dark)] shrink-0 mt-1" />
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-secondary)]">
                          Email
                        </div>
                        <a
                          href={`mailto:${company.contact.email}`}
                          className="font-semibold text-[var(--color-text-primary)] hover:text-[var(--color-secondary-dark)]"
                        >
                          {company.contact.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="w-4 h-4 text-[var(--color-secondary-dark)] shrink-0 mt-1" />
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-secondary)]">
                          Phone
                        </div>
                        <a
                          href={`tel:${company.contact.phone.replace(/\s+/g, "")}`}
                          className="font-semibold text-[var(--color-text-primary)] hover:text-[var(--color-secondary-dark)]"
                        >
                          {company.contact.phone}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-[var(--color-secondary-dark)] shrink-0 mt-1" />
                      <div className="space-y-2.5 w-full">
                        <div className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-secondary)]">
                          Offices &amp; Locations
                        </div>
                        <div className="space-y-2.5">
                          {company.contact.offices.map((office) => (
                            <div
                              key={office.city}
                              className="p-2.5 rounded-sm bg-white border border-[var(--color-border-light)]"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-bold text-[var(--color-text-primary)]">
                                  {office.city}
                                </span>
                                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-secondary-dark)]">
                                  {office.type}
                                </span>
                              </div>
                              <p className="mt-1 text-xs text-[var(--color-text-secondary)] leading-relaxed">
                                {office.address}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="w-4 h-4 text-[var(--color-secondary-dark)] shrink-0 mt-1" />
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-secondary)]">
                          Business Hours
                        </div>
                        <span className="font-medium text-[var(--color-text-primary)]">
                          {company.contact.hours}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </SpotlightCard>

              {/* Emergency Cyber Note */}
              <SpotlightCard className="rounded-sm bg-[var(--color-bg-dark)] text-white border border-[var(--color-secondary)]/50">
                <div className="p-6 space-y-2">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--color-secondary-light)]">
                    <ShieldAlert className="w-4 h-4 animate-pulse" />
                    <span>Priority Cyber Defense</span>
                  </div>
                  <h3 className="text-base font-bold">
                    {emergencyCyberNote.title}
                  </h3>
                  <p className="text-xs text-[var(--color-text-muted-dark)] leading-relaxed">
                    {emergencyCyberNote.description}
                  </p>
                </div>
              </SpotlightCard>

              {/* Compliance Disclaimer */}
              <div className="p-5 rounded-sm bg-[var(--color-bg-light)] border border-[var(--color-border-light)] text-xs text-[var(--color-text-secondary)] leading-relaxed">
                <strong className="uppercase tracking-wider text-[var(--color-text-primary)] mr-1">
                  Compliance Disclaimer:
                </strong>
                {company.complianceDisclaimer}
              </div>
            </FadeUp>

            {/* Right Dynamic Lead Form */}
            <div className="lg:col-span-7">
              <ContactFormClient />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Contact FAQs */}
      <section className="bg-[var(--color-bg-light)] text-[var(--color-text-primary)] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FadeUp className="mb-8">
            <h2 className="text-2xl font-bold tracking-tight">
              Consultation &amp; Onboarding FAQs
            </h2>
          </FadeUp>
          <Accordion items={faqs} theme="light" />
        </div>
      </section>
    </>
  );
}
