"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2, Send, ShieldCheck } from "lucide-react";

export default function QuickEnquiryForm({
  defaultService = "",
  sourceType = "service",
  theme = "light",
  heading = "Request Consultation",
  subheading = "Share your requirement and our specialists will connect with you.",
}) {
  const isDark = theme === "dark";

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    companyName: "",
    selectedItem: defaultService,
    requirement: "",
    website: "",
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) {
      nextErrors.fullName = "Full name is required.";
    }
    if (!/^[+\d\s()-]{8,16}$/.test(formData.phone.trim())) {
      nextErrors.phone = "Enter a valid phone number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = "Enter a valid business email.";
    }
    if (!formData.requirement.trim()) {
      nextErrors.requirement = "Please briefly describe your requirement.";
    }
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setServerError("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName,
          phone: formData.phone,
          email: formData.email,
          companyName: formData.companyName,
          category: sourceType,
          serviceName: formData.selectedItem,
          sourceType,
          message: formData.requirement,
          website: formData.website,
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        setServerError(
          result.error || "Unable to submit enquiry. Please try again."
        );
        setSubmitting(false);
        return;
      }

      setSubmitting(false);
      setSubmitted(true);
    } catch {
      setServerError("Network error while submitting. Please try again.");
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setServerError("");
    setFormData({
      fullName: "",
      phone: "",
      email: "",
      companyName: "",
      selectedItem: defaultService,
      requirement: "",
      website: "",
    });
  };

  const inputBase = isDark
    ? "w-full px-3.5 py-2.5 text-sm rounded-sm bg-[#06081f] border border-[var(--color-border-dark)] text-white placeholder:text-[var(--color-text-muted-dark)]/70 focus:outline-none focus:border-[var(--color-secondary)] transition-colors"
    : "w-full px-3.5 py-2.5 text-sm rounded-sm bg-white border border-[var(--color-border-light)] text-[var(--color-text-primary)] placeholder:text-slate-400 focus:outline-none focus:border-[var(--color-secondary)] transition-colors";

  const labelBase = isDark
    ? "block text-xs font-semibold uppercase tracking-wider text-[var(--color-primary-light)] mb-1.5"
    : "block text-xs font-semibold uppercase tracking-wider text-[var(--color-text-secondary)] mb-1.5";

  return (
    <div
      className={`p-6 rounded-sm border ${
        isDark
          ? "bg-[var(--color-bg-dark-card)] border-[var(--color-border-dark)] text-white"
          : "bg-[var(--color-bg-light)] border-[var(--color-border-light)] text-[var(--color-text-primary)]"
      }`}
    >
      <div className="mb-5 pb-4 border-b border-current/10">
        <span
          className={`inline-block text-[10px] font-semibold uppercase tracking-[0.16em] ${
            isDark
              ? "text-[var(--color-secondary-light)]"
              : "text-[var(--color-secondary-dark)]"
          }`}
        >
          {sourceType === "cyber-security"
            ? "Security Assessment Desk"
            : sourceType === "scheme"
            ? "Scheme Facilitation Desk"
            : "Business Advisory Desk"}
        </span>
        <h3 className="mt-1 text-lg font-bold tracking-tight">{heading}</h3>
        <p
          className={`mt-1 text-xs leading-relaxed ${
            isDark
              ? "text-[var(--color-text-muted-dark)]"
              : "text-[var(--color-text-secondary)]"
          }`}
        >
          {subheading}
        </p>
      </div>

      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="confirmation"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className={`p-5 rounded-sm border text-center space-y-3 ${
              isDark
                ? "bg-[#06081f] border-[var(--color-secondary)]/40"
                : "bg-white border-[var(--color-secondary)]/50"
            }`}
          >
            <CheckCircle2 className="w-10 h-10 text-[var(--color-secondary)] mx-auto" />
            <h4 className="text-base font-bold">
              Enquiry Received — Our team will contact you shortly
            </h4>
            <p
              className={`text-xs leading-relaxed ${
                isDark
                  ? "text-[var(--color-text-muted-dark)]"
                  : "text-[var(--color-text-secondary)]"
              }`}
            >
              Thank you, <span className="font-semibold">{formData.fullName}</span>.
              Your request regarding{" "}
              <span className="font-semibold">
                {formData.selectedItem || "Business Consultation"}
              </span>{" "}
              has been logged.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className={`mt-2 text-xs font-semibold underline underline-offset-4 cursor-pointer ${
                isDark
                  ? "text-[var(--color-secondary-light)]"
                  : "text-[var(--color-secondary-dark)]"
              }`}
            >
              Submit another enquiry
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            noValidate
            className="space-y-4"
          >
            {/* Hidden Honeypot Field */}
            <input
              type="text"
              name="website"
              value={formData.website}
              onChange={(e) =>
                setFormData({ ...formData, website: e.target.value })
              }
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <div>
              <label className={labelBase} htmlFor={`name-${sourceType}`}>
                Full Name *
              </label>
              <input
                id={`name-${sourceType}`}
                type="text"
                value={formData.fullName}
                onChange={(e) =>
                  setFormData({ ...formData, fullName: e.target.value })
                }
                placeholder="Enter your full name"
                className={inputBase}
              />
              {errors.fullName && (
                <p className="mt-1 text-[11px] text-red-400">{errors.fullName}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3">
              <div>
                <label className={labelBase} htmlFor={`phone-${sourceType}`}>
                  Phone Number *
                </label>
                <input
                  id={`phone-${sourceType}`}
                  type="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  placeholder="+91 98XXX XXXXX"
                  className={inputBase}
                />
                {errors.phone && (
                  <p className="mt-1 text-[11px] text-red-400">{errors.phone}</p>
                )}
              </div>

              <div>
                <label className={labelBase} htmlFor={`email-${sourceType}`}>
                  Business Email *
                </label>
                <input
                  id={`email-${sourceType}`}
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="you@company.com"
                  className={inputBase}
                />
                {errors.email && (
                  <p className="mt-1 text-[11px] text-red-400">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label className={labelBase} htmlFor={`company-${sourceType}`}>
                Company / Startup Name (Optional)
              </label>
              <input
                id={`company-${sourceType}`}
                type="text"
                value={formData.companyName}
                onChange={(e) =>
                  setFormData({ ...formData, companyName: e.target.value })
                }
                placeholder="Your entity or venture name"
                className={inputBase}
              />
            </div>

            <div>
              <label className={labelBase} htmlFor={`service-${sourceType}`}>
                Selected Service / Scheme
              </label>
              <input
                id={`service-${sourceType}`}
                type="text"
                value={formData.selectedItem}
                onChange={(e) =>
                  setFormData({ ...formData, selectedItem: e.target.value })
                }
                placeholder="Specify service or scheme"
                className={`${inputBase} ${
                  defaultService ? "font-medium" : ""
                }`}
              />
            </div>

            <div>
              <label className={labelBase} htmlFor={`req-${sourceType}`}>
                Brief Requirement *
              </label>
              <textarea
                id={`req-${sourceType}`}
                rows={3}
                value={formData.requirement}
                onChange={(e) =>
                  setFormData({ ...formData, requirement: e.target.value })
                }
                placeholder="Tell us about your timeline, stage, or specific goals..."
                className={inputBase}
              />
              {errors.requirement && (
                <p className="mt-1 text-[11px] text-red-400">
                  {errors.requirement}
                </p>
              )}
            </div>

            {serverError && (
              <p className="text-xs text-red-400 font-medium">{serverError}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-sm bg-[var(--color-secondary)] text-[#06081f] hover:bg-[var(--color-secondary-light)] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <span>Submit Enquiry</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>

            <div
              className={`flex items-center gap-2 pt-1 text-[11px] ${
                isDark
                  ? "text-[var(--color-text-muted-dark)]"
                  : "text-[var(--color-text-secondary)]"
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[var(--color-secondary)] shrink-0" />
              <span>100% confidential consultation. Zero spam.</span>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
