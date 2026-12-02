import { FadeUp } from "./MotionPrimitives";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  theme = "light",
  className = "",
}) {
  const isDark = theme === "dark";
  const alignClasses =
    align === "center" ? "text-center mx-auto max-w-3xl" : "text-left max-w-3xl";

  return (
    <FadeUp className={`${alignClasses} ${className}`}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 mb-3 text-xs font-semibold uppercase tracking-[0.18em] ${
            isDark ? "text-[var(--color-secondary-light)]" : "text-[var(--color-secondary-dark)]"
          }`}
        >
          <span className="h-[1px] w-5 bg-[var(--color-secondary)]" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2
        className={`text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight leading-[1.15] ${
          isDark ? "text-[var(--color-text-on-dark)]" : "text-[var(--color-text-primary)]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            isDark ? "text-[var(--color-text-muted-dark)]" : "text-[var(--color-text-secondary)]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </FadeUp>
  );
}

