"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Landmark, Search, ShieldAlert, X } from "lucide-react";
import mediaData from "@/data/media.json";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import {
  ParallaxBanner,
  SpotlightCard,
  TextReveal,
} from "@/components/ui/MotionPrimitives";

const SCHEME_FILTERS = [
  { id: "all", label: "All Schemes" },
  { id: "startup-funding", label: "Startup Funding" },
  { id: "msme-credit", label: "MSME & Credit" },
  { id: "subsidies", label: "Subsidies" },
  { id: "procurement", label: "Procurement / GeM" },
];

export default function SchemesHubClient({ schemes, complianceDisclaimer }) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSchemes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return schemes.filter((scheme) => {
      const matchesCat =
        activeFilter === "all" || scheme.filterCategory === activeFilter;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        scheme.title.toLowerCase().includes(q) ||
        scheme.summary.toLowerCase().includes(q) ||
        scheme.authority.toLowerCase().includes(q) ||
        scheme.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [schemes, activeFilter, searchQuery]);

  const heroBg = mediaData.schemes.heroBg;
  const thumbnails = mediaData.schemes.cardThumbnails;

  return (
    <>
      {/* Dark Hero Banner with ParallaxBanner */}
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
              { label: "Govt Schemes & Grants" },
            ]}
            theme="dark"
          />

          <div className="max-w-3xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-secondary-light)] mb-3">
              Capital, Credit &amp; Policy Facilitation
            </span>
            <TextReveal immediate>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1]">
                Government Funding Schemes,{" "}
                <span className="text-gold-gradient">
                  Subsidies &amp; Startup Grants
                </span>
              </h1>
            </TextReveal>
            <p className="mt-4 text-base sm:text-lg text-[var(--color-text-muted-dark)] leading-relaxed">
              Structured eligibility mapping, bankable DPR preparation, and
              application documentation across flagship Central &amp; State
              initiatives.
            </p>
          </div>

          {/* Search Bar */}
          <div className="mt-8 max-w-xl relative">
            <Search className="w-4 h-4 text-[var(--color-secondary)] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search schemes (e.g., Startup India, CGTMSE, PMEGP, GeM)..."
              aria-label="Search government schemes"
              className="w-full pl-11 pr-10 py-3 text-sm rounded-sm bg-[var(--color-bg-dark-card)] border border-[var(--color-border-dark)] text-white placeholder:text-[var(--color-text-muted-dark)] focus:outline-none focus:border-[var(--color-secondary)] transition-colors"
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

          {/* Category Filter Pills */}
          <div className="mt-6 flex flex-wrap gap-2">
            {SCHEME_FILTERS.map((f) => {
              const isActive = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActiveFilter(f.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-sm border transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[var(--color-secondary)] text-[#06081f] border-[var(--color-secondary)]"
                      : "bg-[var(--color-bg-dark-card)] text-[var(--color-primary-light)] border-[var(--color-border-dark)] hover:border-[var(--color-secondary)]/60 hover:text-white"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>
      </ParallaxBanner>

      {/* Schemes Grid */}
      <section className="bg-[var(--color-bg-light)] text-[var(--color-text-primary)] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filteredSchemes.length === 0 ? (
            <div className="p-12 text-center bg-white border border-[var(--color-border-light)] rounded-sm">
              <p className="text-base font-semibold">
                No schemes matched your filter or search query.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveFilter("all");
                  setSearchQuery("");
                }}
                className="mt-3 text-sm font-semibold text-[var(--color-secondary-dark)] underline underline-offset-4 cursor-pointer"
              >
                Show all schemes
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSchemes.map((scheme) => {
                const thumb =
                  thumbnails[scheme.filterCategory] ||
                  thumbnails["startup-funding"];

                return (
                  <motion.div
                    key={scheme.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45 }}
                  >
                    <SpotlightCard className="h-full rounded-sm bg-white border border-[var(--color-border-light)] hover:border-[var(--color-secondary)] hover:shadow-lg transition-all duration-200">
                      <Link
                        href={`/schemes/${scheme.slug}`}
                        className="group h-full flex flex-col justify-between"
                      >
                        <div>
                          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--color-bg-dark)]">
                            <Image
                              src={thumb.url}
                              alt={scheme.title}
                              fill
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                              className="object-cover object-center transition-transform duration-500 group-hover:scale-105 opacity-85"
                            />
                            <div
                              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06081f]/80 via-[#06081f]/25 to-transparent"
                              aria-hidden="true"
                            />
                            <span className="absolute top-3 right-3 px-2.5 py-1 text-[11px] font-bold bg-[var(--color-secondary)] text-[#06081f] rounded-sm shadow-sm">
                              {scheme.maxBenefit}
                            </span>
                          </div>

                          <div className="p-6 pb-0">
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--color-primary-dark)]">
                              <Landmark className="w-3.5 h-3.5 text-[var(--color-secondary-dark)] shrink-0" />
                              <span>{scheme.category}</span>
                            </span>

                            <h2 className="mt-3 text-lg font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-secondary-dark)] transition-colors">
                              {scheme.title}
                            </h2>

                            <p className="mt-1.5 text-xs font-medium text-[var(--color-primary)]">
                              {scheme.authority}
                            </p>

                            <p className="mt-1 text-xs font-semibold text-[var(--color-text-primary)]">
                              Target: {scheme.targetAudience}
                            </p>

                            <p className="mt-3 text-sm text-[var(--color-text-secondary)] leading-relaxed line-clamp-3">
                              {scheme.summary}
                            </p>
                          </div>
                        </div>

                        <div className="m-6 mt-5 pt-4 border-t border-[var(--color-border-light)] flex items-center justify-between">
                          <div className="flex flex-wrap gap-1.5">
                            {scheme.tags.slice(0, 2).map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-0.5 text-[10px] font-medium bg-[var(--color-bg-light)] border border-[var(--color-border-light)] text-[var(--color-text-secondary)] rounded-sm"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-secondary-dark)]">
                            View Eligibility &amp; Apply
                            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                          </span>
                        </div>
                      </Link>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Compliance Disclaimer Strip */}
          <div className="mt-12 p-5 rounded-sm bg-white border border-[var(--color-border-light)] flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-[var(--color-secondary-dark)] shrink-0 mt-0.5" />
            <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">
              <strong className="uppercase tracking-wider text-[var(--color-text-primary)] mr-1.5">
                Facilitation Notice:
              </strong>
              {complianceDisclaimer}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

