import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function Breadcrumbs({ items = [], theme = "dark" }) {
  const isDark = theme === "dark";

  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  className={`w-3.5 h-3.5 ${
                    isDark
                      ? "text-[var(--color-text-muted-dark)]/60"
                      : "text-slate-400"
                  }`}
                  aria-hidden="true"
                />
              )}
              {isLast || !item.href ? (
                <span
                  className={
                    isDark
                      ? "text-[var(--color-secondary-light)] font-semibold"
                      : "text-[var(--color-text-primary)] font-semibold"
                  }
                  aria-current={isLast ? "page" : undefined}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={`transition-colors ${
                    isDark
                      ? "text-[var(--color-text-muted-dark)] hover:text-white"
                      : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                  }`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

