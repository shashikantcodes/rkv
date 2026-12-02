import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, Phone, MapPin, ShieldCheck } from "lucide-react";
import company from "@/data/company.json";
import navigation from "@/data/navigation.json";
import Button from "@/components/ui/Button";

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-[var(--color-bg-dark)] border-t border-[var(--color-border-dark)] text-[var(--color-text-on-dark)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand + Director + MCA Positioning */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <Image
                src="/logo.png"
                alt={company.name}
                width={220}
                height={68}
                className="h-16 sm:h-18 w-auto object-contain"
              />
            </div>

            <p className="text-sm text-[var(--color-text-muted-dark)] leading-relaxed">
              {company.positioning}
            </p>

            <div className="pt-2 inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-[var(--color-bg-dark-card)] border border-[var(--color-border-dark)] text-xs text-[var(--color-primary-light)]">
              <ShieldCheck className="w-4 h-4 text-[var(--color-secondary)] shrink-0" />
              <span>
                Director: <strong className="text-white">{company.director}</strong>
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-secondary)] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {navigation.footer.quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[var(--color-text-muted-dark)] hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Core Divisions */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-secondary)] mb-4">
              Core Divisions
            </h3>
            <ul className="space-y-2.5">
              {navigation.footer.coreDivisions.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[var(--color-text-muted-dark)] hover:text-[var(--color-secondary-light)] transition-colors inline-flex items-center gap-1"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-50" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Consultation CTA */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-secondary)]">
              Connect & Consult
            </h3>

            <div className="space-y-2.5 text-sm text-[var(--color-text-muted-dark)]">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[var(--color-secondary)] shrink-0" />
                <a
                  href={`mailto:${company.contact.email}`}
                  className="hover:text-white transition-colors"
                >
                  {company.contact.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[var(--color-secondary)] shrink-0" />
                <a
                  href={`tel:${company.contact.phone.replace(/\s+/g, "")}`}
                  className="hover:text-white transition-colors"
                >
                  {company.contact.phone}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[var(--color-secondary)] shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs leading-relaxed">
                  <span className="block font-semibold text-white">
                    Head Office (Jaipur)
                  </span>
                  <span>{company.contact.address}</span>
                  <span className="block text-[11px] text-[var(--color-primary-light)] pt-1">
                    Regional Presence: Hyderabad • Nagaon (Assam) • Mathura
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Button href="/contact" size="sm" className="w-full">
                {company.cta.primaryButton}
              </Button>
            </div>
          </div>
        </div>

        {/* Mandatory Compliance Disclaimer & Copyright */}
        <div className="mt-12 pt-8 border-t border-[var(--color-border-dark)] space-y-4">
          <div className="p-4 rounded-sm bg-[var(--color-bg-dark-card)]/70 border border-[var(--color-border-dark)]">
            <p className="text-[11px] sm:text-xs text-[var(--color-text-muted-dark)] leading-relaxed">
              <span className="font-semibold text-[var(--color-primary-light)] uppercase tracking-wider mr-1.5">
                Compliance Disclaimer:
              </span>
              {company.complianceDisclaimer}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--color-text-muted-dark)]">
            <p>
              &copy; {currentYear} {company.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <Link
                href="/privacy-policy"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <span aria-hidden="true" className="opacity-40">
                •
              </span>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms &amp; Compliance
              </Link>
            </div>
            <p className="text-[var(--color-primary-light)]">
              {company.tagline}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

