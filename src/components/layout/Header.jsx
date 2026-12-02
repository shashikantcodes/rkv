"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Menu } from "lucide-react";
import navigation from "@/data/navigation.json";
import services from "@/data/services.json";
import company from "@/data/company.json";
import Button from "@/components/ui/Button";
import MegaMenu from "./MegaMenu";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeGroupId, setActiveGroupId] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const divisionsById = useMemo(() => {
    const map = {};
    for (const div of services) {
      map[div.id] = div;
    }
    return map;
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const activeGroup = useMemo(
    () =>
      navigation.megaMenuGroups.find((g) => g.id === activeGroupId) || null,
    [activeGroupId]
  );

  return (
    <>
      <header
        onMouseLeave={() => setActiveGroupId(null)}
        className={`sticky top-0 z-40 w-full transition-all duration-300 border-b ${
          scrolled
            ? "bg-[var(--color-bg-dark)]/92 backdrop-blur-md border-[var(--color-border-dark)] shadow-lg"
            : "bg-[var(--color-bg-dark)] border-[var(--color-border-dark)]"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-[74px] lg:h-[84px] items-center justify-between gap-4">
            {/* Brand Logo */}
            <Link
              href="/"
              className="flex items-center gap-3 shrink-0 group focus-visible:outline-2 focus-visible:outline-[var(--color-secondary)]"
            >
              {!logoError ? (
                <Image
                  src="/logo.png"
                  alt={company.name}
                  width={210}
                  height={60}
                  priority
                  onError={() => setLogoError(true)}
                  className="h-13 sm:h-14 lg:h-16 w-auto object-contain"
                />
              ) : (
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-sm bg-gradient-to-br from-[var(--color-secondary-light)] via-[var(--color-secondary)] to-[var(--color-secondary-dark)] flex items-center justify-center text-[#06081f] font-extrabold text-sm tracking-tighter shadow-[0_0_16px_var(--color-gold-glow)]">
                    RK
                  </div>
                  <div className="flex flex-col leading-none">
                    <span className="text-base sm:text-lg font-extrabold tracking-tight">
                      <span className="text-silver-gradient">RK </span>
                      <span className="text-gold-gradient">VNEXA</span>
                    </span>
                    <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-[var(--color-text-muted-dark)] mt-0.5">
                      Private Limited
                    </span>
                  </div>
                </div>
              )}
            </Link>

            {/* Desktop Navigation */}
            <nav
              aria-label="Main Navigation"
              className="hidden lg:flex items-center gap-1"
            >
              {navigation.megaMenuGroups.map((group) => {
                const isOpen = activeGroupId === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onMouseEnter={() => setActiveGroupId(group.id)}
                    onClick={() =>
                      setActiveGroupId((prev) =>
                        prev === group.id ? null : group.id
                      )
                    }
                    className={`inline-flex items-center gap-1 px-2.5 py-2 text-[13px] font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                      isOpen
                        ? "text-[var(--color-secondary-light)] bg-white/[0.06]"
                        : "text-[var(--color-text-on-dark)] hover:text-[var(--color-secondary-light)]"
                    }`}
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[var(--color-secondary)]" : "opacity-60"
                      }`}
                    />
                  </button>
                );
              })}

              {navigation.topLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => setActiveGroupId(null)}
                  className="px-2.5 py-2 text-[13px] font-medium text-[var(--color-text-on-dark)] hover:text-[var(--color-secondary-light)] transition-colors whitespace-nowrap"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Desktop CTA & Mobile Hamburger */}
            <div className="flex items-center gap-3">
              <div className="hidden lg:block">
                <Button href={navigation.ctaButton.href} size="sm">
                  {navigation.ctaButton.label}
                </Button>
              </div>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                className="lg:hidden p-2 rounded-sm border border-[var(--color-border-dark)] text-[var(--color-text-on-dark)] hover:border-[var(--color-secondary)] hover:text-[var(--color-secondary-light)] transition-colors cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop 3-Level Mega Menu */}
        {activeGroup && (
          <MegaMenu
            key={activeGroup.id}
            activeGroup={activeGroup}
            divisionsById={divisionsById}
            onClose={() => setActiveGroupId(null)}
          />
        )}
      </header>

      {/* Mobile Drawer */}
      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navigation={navigation}
        divisionsById={divisionsById}
      />
    </>
  );
}

