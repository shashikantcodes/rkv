import Link from "next/link";

const VARIANTS = {
  primary:
    "bg-[var(--color-secondary)] text-[#06081f] hover:bg-[var(--color-secondary-light)] border border-[var(--color-secondary)] shadow-[0_0_24px_var(--color-gold-glow)] font-semibold",
  secondary:
    "bg-[var(--color-primary-dark)] text-[var(--color-text-on-dark)] hover:bg-[var(--color-primary)] border border-[var(--color-primary)] font-medium",
  outline:
    "bg-transparent text-[var(--color-primary-light)] hover:text-white border border-[var(--color-border-dark)] hover:border-[var(--color-secondary)] hover:bg-white/5 font-medium",
  outlineLight:
    "bg-transparent text-[var(--color-text-primary)] hover:text-[var(--color-secondary-dark)] border border-[var(--color-border-light)] hover:border-[var(--color-secondary)] hover:bg-slate-50 font-medium",
};

const SIZES = {
  sm: "px-4 py-2 text-xs tracking-wide",
  md: "px-5 py-2.5 text-sm tracking-wide",
  lg: "px-7 py-3.5 text-sm sm:text-base tracking-wide",
};

export default function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  type = "button",
  ...props
}) {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-sm transition-all duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-secondary)]";
  const classes = `${baseClasses} ${VARIANTS[variant] || VARIANTS.primary} ${
    SIZES[size] || SIZES.md
  } ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...props}>
      {children}
    </button>
  );
}

