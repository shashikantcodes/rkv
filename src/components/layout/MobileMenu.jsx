"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronDown, ArrowRight } from "lucide-react";
import DivisionIcon from "@/components/ui/DivisionIcon";

export default function MobileMenu({
  isOpen,
  onClose,
  navigation,
  divisionsById,
}) {
  const [openGroupId, setOpenGroupId] = useState(null);
  const [openDivisionId, setOpenDivisionId] = useState(null);

  const toggleGroup = (id) => {
    setOpenGroupId((prev) => (prev === id ? null : id));
    setOpenDivisionId(null);
  };

  const toggleDivision = (id) => {
    setOpenDivisionId((prev) => (prev === id ? null : id));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm lg:hidden"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-sm bg-[var(--color-bg-dark)] border-l border-[var(--color-border-dark)] flex flex-col lg:hidden overflow-hidden"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--color-border-dark)]">
              <div className="flex flex-col">
                <span className="text-base font-bold tracking-tight">
                  <span className="text-silver-gradient">RK </span>
                  <span className="text-gold-gradient">VNEXA</span>
                </span>
                <span className="text-[10px] uppercase tracking-[0.14em] text-[var(--color-text-muted-dark)]">
                  Navigation Menu
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="p-2 rounded-sm text-[var(--color-primary-light)] hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable 3-Level Accordion */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-2">
              {navigation.megaMenuGroups.map((group) => {
                const isGroupOpen = openGroupId === group.id;
                const groupDivisions = group.divisionIds
                  .map((id) => divisionsById[id])
                  .filter(Boolean);

                return (
                  <div
                    key={group.id}
                    className="border border-[var(--color-border-dark)] rounded-sm bg-[var(--color-bg-dark-card)]/60 overflow-hidden"
                  >
                    {/* Level 1 */}
                    <button
                      type="button"
                      onClick={() => toggleGroup(group.id)}
                      className="w-full flex items-center justify-between px-4 py-3 text-left text-sm font-semibold text-white cursor-pointer"
                    >
                      <span>{group.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[var(--color-secondary)] transition-transform duration-200 ${
                          isGroupOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {/* Level 2 */}
                    <AnimatePresence initial={false}>
                      {isGroupOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden border-t border-[var(--color-border-dark)] bg-[#06081f]/60"
                        >
                          <div className="p-2 space-y-1">
                            {groupDivisions.map((division) => {
                              const isDivOpen = openDivisionId === division.id;
                              return (
                                <div key={division.id} className="rounded-sm">
                                  <button
                                    type="button"
                                    onClick={() => toggleDivision(division.id)}
                                    className="w-full flex items-center justify-between gap-2 px-3 py-2 text-left text-xs font-medium text-[var(--color-text-on-dark)] hover:bg-white/5 rounded-sm cursor-pointer"
                                  >
                                    <span className="flex items-center gap-2 min-w-0">
                                      <DivisionIcon
                                        name={division.icon}
                                        className="w-3.5 h-3.5 text-[var(--color-secondary)] shrink-0"
                                      />
                                      <span className="truncate">
                                        {division.title}
                                      </span>
                                    </span>
                                    <ChevronDown
                                      className={`w-3.5 h-3.5 shrink-0 text-[var(--color-primary-light)] transition-transform duration-200 ${
                                        isDivOpen ? "rotate-180" : ""
                                      }`}
                                    />
                                  </button>

                                  {/* Level 3 */}
                                  <AnimatePresence initial={false}>
                                    {isDivOpen && (
                                      <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.18 }}
                                        className="overflow-hidden pl-6 pr-2 py-1.5 space-y-1"
                                      >
                                        {division.services
                                          .slice(0, 6)
                                          .map((service) => (
                                            <Link
                                              key={service.slug}
                                              href={`/services/${division.slug}/${service.slug}`}
                                              onClick={onClose}
                                              className="block py-1.5 text-xs text-[var(--color-text-muted-dark)] hover:text-[var(--color-secondary-light)] transition-colors"
                                            >
                                              {service.name}
                                            </Link>
                                          ))}
                                        <Link
                                          href={`/services/${division.slug}`}
                                          onClick={onClose}
                                          className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-[var(--color-secondary-light)]"
                                        >
                                          View All ({division.services.length})
                                          <ArrowRight className="w-3 h-3" />
                                        </Link>
                                      </motion.div>
                                    )}
                                  </AnimatePresence>
                                </div>
                              );
                            })}

                            {group.directLinks?.map((link) => (
                              <Link
                                key={link.href}
                                href={link.href}
                                onClick={onClose}
                                className="flex items-center justify-between px-3 py-2 text-xs font-semibold text-[var(--color-secondary-light)] bg-[var(--color-secondary)]/10 rounded-sm"
                              >
                                <span>{link.label}</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              {/* Top Links */}
              <div className="pt-2 space-y-1">
                {navigation.topLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={onClose}
                    className="block px-4 py-3 text-sm font-medium text-[var(--color-text-on-dark)] hover:text-[var(--color-secondary-light)] border border-[var(--color-border-dark)] rounded-sm bg-[var(--color-bg-dark-card)]/40"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="p-4 border-t border-[var(--color-border-dark)] bg-[#06081f]">
              <Link
                href={navigation.ctaButton.href}
                onClick={onClose}
                className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-sm bg-[var(--color-secondary)] text-[#06081f] font-semibold text-sm hover:bg-[var(--color-secondary-light)] transition-colors"
              >
                {navigation.ctaButton.label}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

