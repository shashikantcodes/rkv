"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2, Send, ShieldCheck } from "lucide-react";
import contactData from "@/data/contact.json";
import servicesData from "@/data/services.json";
import schemesData from "@/data/schemes.json";
import cyberData from "@/data/cyberSecurity.json";

export default function ContactFormClient() {
  const categories = contactData.categories;
  const [selectedCategoryId, setSelectedCategoryId] = useState(categories[0].id);

  const serviceOptions = useMemo(() => {
    const cat = categories.find((c) => c.id === selectedCategoryId);
    if (!cat) return [];

    const options = [];

    if (cat.includeCyber) {
      cyberData.services.forEach((s) => options.push(s.title));
    }

    if (cat.includeSchemes) {
      schemesData.forEach((s) => options.push(s.title));
    }

    if (cat.navGroups?.length) {
      servicesData
        .filter((div) => cat.navGroups.includes(div.navGroup))
        .forEach((div) => {
          options.push(`${div.title} (Division Overview)`);
          div.services.slice(0, 4).forEach((s) => options.push(s.name));
        });
    }

    return Array.from(new Set(options));
  }, [selectedCategoryId, categories]);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    companyName: "",
    serviceName: "",
    message: "",
    website: "",
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const activeCategory = categories.find((c) => c.id === selectedCategoryId);

  const handleCategoryChange = (newCatId) => {
    setSelectedCategoryId(newCatId);
    setFormData((prev) => ({ ...prev, serviceName: "" }));
  };

  const validate = () => {
    const next = {};
    if (!formData.fullName.trim()) next.fullName = "Full name is required.";
    if (!/^[+\d\s()-]{8,18}$/.test(formData.phone.trim())) {
      next.phone = "Enter a valid phone number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      next.email = "Enter a valid business email.";
    }
    if (!formData.message.trim()) {
      next.message = "Please describe your business requirement.";
    }
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const valErrors = validate();
    if (Object.keys(valErrors).length > 0) {
      setErrors(valErrors);
      return;
    }

    setErrors({});
    setServerError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName,
          phone: formData.phone,
          email: formData.email,
          companyName: formData.companyName,
          category: activeCategory?.label || "General Consultation",
          serviceName: formData.serviceName || serviceOptions[0] || "",
          sourceType: activeCategory?.sourceType || "contact-page",
          message: formData.message,
          website: formData.website,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setServerError(data.error || "Failed to submit. Please try again.");
        setSubmitting(false);
        return;
      }

      setSubmitting(false);
      setSubmitted(true);
    } catch {
      setServerError("Network error while sending request. Please try again.");
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full px-3.5 py-2.5 text-sm rounded-sm bg-white border border-[var(--color-border-light)] text-[var(--color-text-primary)] placeholder:text-slate-400 focus:outline-none focus:border-[var(--color-secondary)] transition-colors";
  const labelClass =
    "block text-xs font-semibold uppercase tracking-wider text-[var(--color-text-secondary)] mb-1.5";

  return (
    <div className="p-6 sm:p-8 rounded-sm bg-[var(--color-bg-light)] border border-[var(--color-border-light)]">
      <div className="mb-6 pb-4 border-b border-[var(--color-border-light)]">
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-secondary-dark)]">
          Consultation Intake Form
        </span>
        <h2 className="mt-1 text-2xl font-bold text-[var(--color-text-primary)]">
          Tell Us About Your Business Requirement
        </h2>
      </div>

      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-8 rounded-sm bg-white border border-[var(--color-secondary)]/50 text-center space-y-3"
          >
            <CheckCircle2 className="w-12 h-12 text-[var(--color-secondary)] mx-auto" />
            <h3 className="text-lg font-bold text-[var(--color-text-primary)]">
              Consultation Request Received
            </h3>
            <p className="text-sm text-[var(--color-text-secondary)] max-w-md mx-auto">
              Thank you, <strong>{formData.fullName}</strong>. Our specialist
              desk for <strong>{activeCategory?.label}</strong> will connect
              with you within 24 business hours.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setFormData({
                  fullName: "",
                  phone: "",
                  email: "",
                  companyName: "",
                  serviceName: "",
                  message: "",
                  website: "",
                });
              }}
              className="mt-2 text-xs font-semibold text-[var(--color-secondary-dark)] underline underline-offset-4 cursor-pointer"
            >
              Submit another request
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="contact-form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onSubmit={handleSubmit}
            noValidate
            className="space-y-4"
          >
            {/* Hidden Honeypot */}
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass} htmlFor="contact-fullname">
                  Full Name *
                </label>
                <input
                  id="contact-fullname"
                  type="text"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                  placeholder="Your full name"
                  className={inputClass}
                />
                {errors.fullName && (
                  <p className="mt-1 text-[11px] text-red-600">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label className={labelClass} htmlFor="contact-phone">
                  Phone Number *
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  placeholder="+91 98XXX XXXXX"
                  className={inputClass}
                />
                {errors.phone && (
                  <p className="mt-1 text-[11px] text-red-600">{errors.phone}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass} htmlFor="contact-email">
                  Business Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="you@company.com"
                  className={inputClass}
                />
                {errors.email && (
                  <p className="mt-1 text-[11px] text-red-600">{errors.email}</p>
                )}
              </div>

              <div>
                <label className={labelClass} htmlFor="contact-company">
                  Company / Startup Name
                </label>
                <input
                  id="contact-company"
                  type="text"
                  value={formData.companyName}
                  onChange={(e) =>
                    setFormData({ ...formData, companyName: e.target.value })
                  }
                  placeholder="Optional entity name"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Cascading Category -> Service/Scheme */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass} htmlFor="contact-category">
                  Inquiry Category
                </label>
                <select
                  id="contact-category"
                  value={selectedCategoryId}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                  className={inputClass}
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass} htmlFor="contact-service">
                  Specific Service / Scheme
                </label>
                <select
                  id="contact-service"
                  value={formData.serviceName}
                  onChange={(e) =>
                    setFormData({ ...formData, serviceName: e.target.value })
                  }
                  className={inputClass}
                >
                  <option value="">Select an option (or specify below)</option>
                  {serviceOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className={labelClass} htmlFor="contact-message">
                Requirement Details *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder="Share your business stage, state, target scheme, or technical scope..."
                className={inputClass}
              />
              {errors.message && (
                <p className="mt-1 text-[11px] text-red-600">{errors.message}</p>
              )}
            </div>

            {serverError && (
              <p className="text-xs font-medium text-red-600">{serverError}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-sm bg-[var(--color-secondary)] text-[#06081f] hover:bg-[var(--color-secondary-light)] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending Consultation Request...</span>
                </>
              ) : (
                <>
                  <span>Submit Consultation Request</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="flex items-center gap-2 text-[11px] text-[var(--color-text-secondary)]">
              <ShieldCheck className="w-3.5 h-3.5 text-[var(--color-secondary-dark)] shrink-0" />
              <span>
                Protected under strict confidentiality. {contactData.slaBadge}.
              </span>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

