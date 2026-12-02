"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Accordion({ items = [], theme = "light" }) {
  const [openIndex, setOpenIndex] = useState(0);
  const isDark = theme === "dark";

  if (!items.length) return null;

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.q}
            className={`rounded-sm border transition-colors ${
              isDark
                ? "bg-[var(--color-bg-dark-card)] border-[var(--color-border-dark)]"
                : "bg-white border-[var(--color-border-light)]"
            } ${isOpen ? "border-[var(--color-secondary)]/70" : ""}`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
            >
              <span
                className={`text-sm sm:text-base font-semibold ${
                  isDark ? "text-white" : "text-[var(--color-text-primary)]"
                }`}
              >
                {item.q}
              </span>
              <ChevronDown
                className={`w-4 h-4 shrink-0 text-[var(--color-secondary)] transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div
                    className={`px-5 pb-4 pt-1 text-sm leading-relaxed border-t ${
                      isDark
                        ? "border-[var(--color-border-dark)] text-[var(--color-text-muted-dark)]"
                        : "border-[var(--color-border-light)] text-[var(--color-text-secondary)]"
                    }`}
                  >
                    {item.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

