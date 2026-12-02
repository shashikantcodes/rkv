"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import services from "@/data/services.json";
import homeData from "@/data/home.json";
import SectionHeading from "@/components/ui/SectionHeading";
import DivisionIcon from "@/components/ui/DivisionIcon";
import { SpotlightCard } from "@/components/ui/MotionPrimitives";

export default function ServiceDivisions() {
  const { serviceDivisionsSection } = homeData;
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredDivisions = useMemo(() => {
    if (activeCategory === "all") return services;
    return services.filter((div) => div.navGroup === activeCategory);
  }, [activeCategory]);

  return (
    <section className="bg-[var(--color-bg-light)] text-[var(--color-text-primary)] py-20 lg:py-24 border-b border-[var(--color-border-light)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <SectionHeading
            eyebrow={serviceDivisionsSection.eyebrow}
            title={serviceDivisionsSection.title}
            subtitle={serviceDivisionsSection.subtitle}
            theme="light"
          />

          <div className="text-sm font-semibold text-[var(--color-text-secondary)] shrink-0">
            Showing{" "}
            <span className="text-[var(--color-text-primary)]">
              {filteredDivisions.length}
            </span>{" "}
            of {services.length} Divisions
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex items-center gap-2 overflow-x-auto pb-2 border-b border-[var(--color-border-light)]">
          {serviceDivisionsSection.categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`relative px-4 py-2.5 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? "text-[var(--color-text-primary)]"
                    : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                }`}
              >
                {cat.label}
                {isActive && (
                  <motion.div
                    layoutId="activeDivisionTab"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute left-0 right-0 -bottom-[9px] h-[2px] bg-[var(--color-secondary)]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Divisions Grid with AnimatePresence & SpotlightCard */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredDivisions.map((division) => {
              const isCyber = division.id === 21;
              return (
                <motion.div
                  key={division.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SpotlightCard
                    className={`h-full rounded-sm border transition-colors duration-200 ${
                      isCyber
                        ? "bg-[var(--color-bg-dark)] text-white border-[var(--color-secondary)]/50 hover:border-[var(--color-secondary)] shadow-md"
                        : "bg-white text-[var(--color-text-primary)] border-[var(--color-border-light)] hover:border-[var(--color-secondary)] hover:shadow-lg"
                    }`}
                  >
                    <Link
                      href={`/services/${division.slug}`}
                      className="group h-full flex flex-col justify-between p-6"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div
                            className={`p-2.5 rounded-sm border ${
                              isCyber
                                ? "bg-[var(--color-secondary)]/15 border-[var(--color-secondary)]/40 text-[var(--color-secondary-light)]"
                                : "bg-[var(--color-bg-light)] border-[var(--color-border-light)] text-[var(--color-primary-dark)] group-hover:border-[var(--color-secondary)]/50 group-hover:text-[var(--color-secondary-dark)]"
                            } transition-colors`}
                          >
                            <DivisionIcon
                              name={division.icon}
                              className="w-5 h-5"
                            />
                          </div>

                          <div className="flex items-center gap-2">
                            {division.badge && (
                              <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-[var(--color-secondary)] text-[#06081f] rounded-sm">
                                {division.badge}
                              </span>
                            )}
                            <span
                              className={`text-xs font-mono font-semibold ${
                                isCyber
                                  ? "text-[var(--color-secondary-light)]"
                                  : "text-[var(--color-primary)]"
                              }`}
                            >
                              {String(division.id).padStart(2, "0")}
                            </span>
                          </div>
                        </div>

                        <h3
                          className={`mt-5 text-lg font-bold tracking-tight transition-colors ${
                            isCyber
                              ? "text-white group-hover:text-[var(--color-secondary-light)]"
                              : "text-[var(--color-text-primary)] group-hover:text-[var(--color-secondary-dark)]"
                          }`}
                        >
                          {division.title}
                        </h3>

                        <p
                          className={`mt-2 text-sm leading-relaxed line-clamp-2 ${
                            isCyber
                              ? "text-[var(--color-text-muted-dark)]"
                              : "text-[var(--color-text-secondary)]"
                          }`}
                        >
                          {division.shortDescription}
                        </p>

                        {/* Top 3 Services Preview */}
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {division.services.slice(0, 3).map((srv) => (
                            <span
                              key={srv.slug}
                              className={`px-2 py-0.5 text-[11px] font-medium rounded-sm border ${
                                isCyber
                                  ? "bg-white/[0.05] border-white/10 text-[var(--color-primary-light)]"
                                  : "bg-[var(--color-bg-light)] border-[var(--color-border-light)] text-[var(--color-text-secondary)]"
                              }`}
                            >
                              {srv.name}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div
                        className={`mt-6 pt-4 border-t flex items-center justify-between text-xs font-semibold ${
                          isCyber
                            ? "border-[var(--color-border-dark)] text-[var(--color-secondary-light)]"
                            : "border-[var(--color-border-light)] text-[var(--color-text-primary)] group-hover:text-[var(--color-secondary-dark)]"
                        }`}
                      >
                        <span>{division.services.length} Specialized Services</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </Link>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
