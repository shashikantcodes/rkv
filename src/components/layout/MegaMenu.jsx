"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronRight, Sparkles } from "lucide-react";
import DivisionIcon from "@/components/ui/DivisionIcon";

export default function MegaMenu({
  activeGroup,
  divisionsById,
  onClose,
}) {
  const [selectedDivisionId, setSelectedDivisionId] = useState(
    activeGroup?.divisionIds?.[0] ?? null
  );

  if (!activeGroup) return null;

  const groupDivisions = activeGroup.divisionIds
    .map((id) => divisionsById[id])
    .filter(Boolean);

  const currentDivision =
    divisionsById[selectedDivisionId] || groupDivisions[0];

  const visibleServices = currentDivision?.services?.slice(0, 6) || [];

  return (
    <AnimatePresence>
      <motion.div
        key={activeGroup.id}
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-0 right-0 top-full z-50 border-b border-[var(--color-border-dark)] bg-[#080b28]/98 backdrop-blur-xl shadow-2xl"
        onMouseLeave={onClose}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-12 gap-6">
            {/* Level 2: Divisions Sidebar */}
            <div className="col-span-4 border-r border-[var(--color-border-dark)] pr-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-secondary)]">
                  {activeGroup.label}
                </span>
                <span className="text-[11px] text-[var(--color-text-muted-dark)]">
                  {groupDivisions.length} Divisions
                </span>
              </div>

              <div className="space-y-1">
                {groupDivisions.map((division) => {
                  const isActive = division.id === currentDivision?.id;
                  return (
                    <button
                      key={division.id}
                      type="button"
                      onMouseEnter={() => setSelectedDivisionId(division.id)}
                      onClick={() => setSelectedDivisionId(division.id)}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 text-left rounded-sm transition-colors cursor-pointer ${
                        isActive
                          ? "bg-white/[0.07] text-white border-l-2 border-[var(--color-secondary)]"
                          : "text-[var(--color-text-muted-dark)] hover:text-white hover:bg-white/[0.03] border-l-2 border-transparent"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <DivisionIcon
                          name={division.icon}
                          className={`w-4 h-4 shrink-0 ${
                            isActive
                              ? "text-[var(--color-secondary-light)]"
                              : "text-[var(--color-primary)]"
                          }`}
                        />
                        <span className="text-sm font-medium truncate">
                          {division.title}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {division.badge && (
                          <span className="px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-[var(--color-secondary)]/15 text-[var(--color-secondary-light)] border border-[var(--color-secondary)]/40 rounded-sm">
                            {division.badge}
                          </span>
                        )}
                        <ChevronRight
                          className={`w-3.5 h-3.5 transition-transform ${
                            isActive
                              ? "text-[var(--color-secondary)] translate-x-0.5"
                              : "opacity-40"
                          }`}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              {activeGroup.directLinks?.length > 0 && (
                <div className="mt-4 pt-3 border-t border-[var(--color-border-dark)] space-y-1.5">
                  {activeGroup.directLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={onClose}
                      className="flex items-center justify-between px-3 py-2 rounded-sm bg-[var(--color-secondary)]/10 border border-[var(--color-secondary)]/30 text-[var(--color-secondary-light)] hover:bg-[var(--color-secondary)]/20 transition-colors text-xs font-semibold"
                    >
                      <span className="flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5" />
                        {link.label}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Level 3: Services Grid */}
            <div className="col-span-5 flex flex-col justify-between">
              {currentDivision && (
                <div>
                  <div className="flex items-start justify-between gap-4 pb-4 mb-4 border-b border-[var(--color-border-dark)]">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-white">
                          {currentDivision.title}
                        </h3>
                        {currentDivision.badge && (
                          <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-[var(--color-secondary)] text-[#06081f] rounded-sm">
                            {currentDivision.badge}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-[var(--color-text-muted-dark)] line-clamp-2">
                        {currentDivision.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    {visibleServices.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${currentDivision.slug}/${service.slug}`}
                        onClick={onClose}
                        className="group p-2.5 rounded-sm border border-transparent hover:border-[var(--color-border-dark)] hover:bg-white/[0.04] transition-all"
                      >
                        <div className="text-xs font-semibold text-[var(--color-text-on-dark)] group-hover:text-[var(--color-secondary-light)] transition-colors flex items-center justify-between gap-1">
                          <span className="truncate">{service.name}</span>
                          <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 shrink-0 transition-opacity" />
                        </div>
                        <p className="mt-0.5 text-[11px] text-[var(--color-text-muted-dark)] line-clamp-1">
                          {service.shortDesc}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {currentDivision && (
                <div className="mt-5 pt-3 border-t border-[var(--color-border-dark)] flex items-center justify-between">
                  <span className="text-xs text-[var(--color-text-muted-dark)]">
                    Showing {visibleServices.length} of{" "}
                    {currentDivision.services.length} services
                  </span>
                  <Link
                    href={`/services/${currentDivision.slug}`}
                    onClick={onClose}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-secondary-light)] hover:text-white transition-colors"
                  >
                    View All in Division
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>

            {/* Featured CTA Card */}
            <div className="col-span-3">
              {activeGroup.featuredCta && (
                <div className="h-full flex flex-col justify-between p-5 rounded-sm bg-[var(--color-bg-dark-card)] border border-[var(--color-border-dark)] relative overflow-hidden">
                  <div
                    className="pointer-events-none absolute -top-12 -right-12 w-32 h-32 rounded-full bg-[var(--color-secondary)]/10 blur-2xl"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-secondary)]">
                      {activeGroup.featuredCta.eyebrow}
                    </span>
                    <h4 className="mt-2 text-base font-bold text-white leading-snug">
                      {activeGroup.featuredCta.title}
                    </h4>
                    <p className="mt-2 text-xs text-[var(--color-text-muted-dark)] leading-relaxed">
                      {activeGroup.featuredCta.description}
                    </p>
                  </div>
                  <Link
                    href={activeGroup.featuredCta.href}
                    onClick={onClose}
                    className="mt-5 inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 text-xs font-semibold bg-[var(--color-secondary)] text-[#06081f] hover:bg-[var(--color-secondary-light)] rounded-sm transition-colors"
                  >
                    {activeGroup.featuredCta.label}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

