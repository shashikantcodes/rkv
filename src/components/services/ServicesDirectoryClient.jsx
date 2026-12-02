"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Search, X } from "lucide-react";
import mediaData from "@/data/media.json";
import DivisionIcon from "@/components/ui/DivisionIcon";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import {
  ParallaxBanner,
  SpotlightCard,
  TextReveal,
} from "@/components/ui/MotionPrimitives";

const NAV_FILTERS = [
  { id: "all", label: "All Divisions" },
  { id: "business-solutions", label: "Business Solutions" },
  { id: "legal-certifications", label: "Legal & Certifications" },
  { id: "finance-funding", label: "Finance & Funding" },
  { id: "technology-cyber", label: "Technology & Cyber" },
  { id: "growth-operations", label: "Growth & Operations" },
];

export default function ServicesDirectoryClient({ divisions }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeGroup, setActiveGroup] = useState("all");

  const filteredResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return divisions
      .filter((div) => activeGroup === "all" || div.navGroup === activeGroup)
      .map((div) => {
        if (!q) {
          return { division: div, matchingServices: [] };
        }
        const divMatches =
          div.title.toLowerCase().includes(q) ||
          div.shortDescription.toLowerCase().includes(q);

        const matchingServices = div.services.filter(
          (s) =>
            s.name.toLowerCase().includes(q) ||
            s.shortDesc.toLowerCase().includes(q)
        );

        if (divMatches || matchingServices.length > 0) {
          return { division: div, matchingServices };
        }
        return null;
      })
      .filter(Boolean);
  }, [divisions, searchQuery, activeGroup]);

  const heroBg = mediaData.servicesByGroup["business-solutions"];

  return (
    <>
      {/* Dark Hero Banner with ParallaxBanner & Instant Search */}
      <ParallaxBanner
        src={heroBg.url}
        alt={heroBg.alt}
        priority
        scrimClassName="bg-gradient-to-b from-[#06081f]/92 via-[#06081f]/84 to-[#06081f]/95"
        className="bg-[var(--color-bg-dark)] text-white py-16 lg:py-20 border-b border-[var(--color-border-dark)]"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-arch-grid opacity-65"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Services" }]}
            theme="dark"
          />

          <div className="max-w-3xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-secondary-light)] mb-3">
              21 Divisions • 150+ Specialized Solutions
            </span>
            <TextReveal immediate>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1]">
                Enterprise Services &amp;{" "}
                <span className="text-gold-gradient">Solutions Directory</span>
              </h1>
            </TextReveal>
            <p className="mt-4 text-base sm:text-lg text-[var(--color-text-muted-dark)] leading-relaxed">
              Search across company incorporation, taxation, funding facilitation,
              AI &amp; software engineering, cyber security, and operational growth.
            </p>
          </div>

          {/* Search Input */}
          <div className="mt-8 max-w-2xl relative">
            <Search className="w-4 h-4 text-[var(--color-secondary)] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search any service or division (e.g., GST, VAPT, Startup India, ERP, ISO)..."
              aria-label="Search services and divisions"
              className="w-full pl-11 pr-10 py-3.5 text-sm rounded-sm bg-[var(--color-bg-dark-card)] border border-[var(--color-border-dark)] text-white placeholder:text-[var(--color-text-muted-dark)] focus:outline-none focus:border-[var(--color-secondary)] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[var(--color-text-muted-dark)] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Navigation Group Filter Pills */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {NAV_FILTERS.map((filter) => {
              const isActive = activeGroup === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveGroup(filter.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-sm border transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[var(--color-secondary)] text-[#06081f] border-[var(--color-secondary)]"
                      : "bg-[var(--color-bg-dark-card)] text-[var(--color-primary-light)] border-[var(--color-border-dark)] hover:border-[var(--color-secondary)]/60 hover:text-white"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>
      </ParallaxBanner>

      {/* Divisions Grid */}
      <section className="bg-[var(--color-bg-light)] text-[var(--color-text-primary)] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center justify-between text-xs sm:text-sm font-medium text-[var(--color-text-secondary)]">
            <span>
              Showing{" "}
              <strong className="text-[var(--color-text-primary)]">
                {filteredResults.length}
              </strong>{" "}
              divisions
            </span>
            {searchQuery && (
              <span>
                Filtered by &ldquo;
                <strong className="text-[var(--color-text-primary)]">
                  {searchQuery}
                </strong>
                &rdquo;
              </span>
            )}
          </div>

          {filteredResults.length === 0 ? (
            <div className="p-12 text-center bg-white border border-[var(--color-border-light)] rounded-sm">
              <p className="text-base font-semibold text-[var(--color-text-primary)]">
                No divisions or services matched your search.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveGroup("all");
                }}
                className="mt-3 text-sm font-semibold text-[var(--color-secondary-dark)] underline underline-offset-4 cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResults.map(({ division, matchingServices }) => {
                const isCyber = division.id === 21;
                const displayTags =
                  matchingServices.length > 0
                    ? matchingServices.slice(0, 4)
                    : division.services.slice(0, 4);

                return (
                  <motion.div
                    key={division.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45 }}
                  >
                    <SpotlightCard
                      className={`h-full rounded-sm border transition-all duration-200 ${
                        isCyber
                          ? "bg-[var(--color-bg-dark)] text-white border-[var(--color-secondary)]/50 hover:border-[var(--color-secondary)]"
                          : "bg-white text-[var(--color-text-primary)] border-[var(--color-border-light)] hover:border-[var(--color-secondary)] hover:shadow-lg"
                      }`}
                    >
                      <div className="h-full flex flex-col justify-between p-6">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div
                          className={`p-2.5 rounded-sm border ${
                            isCyber
                              ? "bg-[var(--color-secondary)]/15 border-[var(--color-secondary)]/40 text-[var(--color-secondary-light)]"
                              : "bg-[var(--color-bg-light)] border-[var(--color-border-light)] text-[var(--color-primary-dark)]"
                          }`}
                        >
                          <DivisionIcon name={division.icon} className="w-5 h-5" />
                        </div>
                        <span
                          className={`text-xs font-mono font-semibold ${
                            isCyber
                              ? "text-[var(--color-secondary-light)]"
                              : "text-[var(--color-primary)]"
                          }`}
                        >
                          DIV {String(division.id).padStart(2, "0")}
                        </span>
                      </div>

                      <h2 className="mt-5 text-lg font-bold tracking-tight">
                        {division.title}
                      </h2>
                      <p
                        className={`mt-2 text-sm leading-relaxed line-clamp-2 ${
                          isCyber
                            ? "text-[var(--color-text-muted-dark)]"
                            : "text-[var(--color-text-secondary)]"
                        }`}
                      >
                        {division.shortDescription}
                      </p>

                      {/* Top 4 / Matching Service Links */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {displayTags.map((srv) => (
                          <Link
                            key={srv.slug}
                            href={`/services/${division.slug}/${srv.slug}`}
                            className={`px-2 py-0.5 text-[11px] font-medium rounded-sm border transition-colors ${
                              isCyber
                                ? "bg-white/[0.05] border-white/10 text-[var(--color-primary-light)] hover:border-[var(--color-secondary)]"
                                : "bg-[var(--color-bg-light)] border-[var(--color-border-light)] text-[var(--color-text-secondary)] hover:border-[var(--color-secondary)] hover:text-[var(--color-text-primary)]"
                            }`}
                          >
                            {srv.name}
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div
                      className={`mt-6 pt-4 border-t flex items-center justify-between text-xs font-semibold ${
                        isCyber
                          ? "border-[var(--color-border-dark)]"
                          : "border-[var(--color-border-light)]"
                      }`}
                    >
                      <span
                        className={
                          isCyber
                            ? "text-[var(--color-text-muted-dark)]"
                            : "text-[var(--color-text-secondary)]"
                        }
                      >
                        {division.services.length} Services
                      </span>
                      <Link
                        href={`/services/${division.slug}`}
                        className={`inline-flex items-center gap-1.5 ${
                          isCyber
                            ? "text-[var(--color-secondary-light)] hover:text-white"
                            : "text-[var(--color-secondary-dark)] hover:text-[var(--color-text-primary)]"
                        }`}
                      >
                        <span>Explore Division</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

