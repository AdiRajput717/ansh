"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

interface EnquiryFormProps {
  /** Optional prefix or initial text for the requirement field */
  initialRequirement?: string;
  /** Compact spacing for modal usage */
  compact?: boolean;
}

export function EnquiryForm({
  initialRequirement = "",
  compact = false,
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [requirement, setRequirement] = useState(initialRequirement);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `EPE Foam Cutting Enquiry — ${company.trim() || name.trim()}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${name.trim()}`,
        `Company: ${company.trim() || "Not specified"}`,
        `Email: ${email.trim()}`,
        `Phone: ${phone.trim() || "Not specified"}`,
        "",
        "Project Requirements:",
        requirement.trim() || "Not specified",
      ].join("\n")
    );

    window.location.href = `mailto:anshpindustries@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={compact ? "space-y-4" : "mt-7 space-y-5"}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div>
          <label
            htmlFor={compact ? "modal-enquiry-name" : "enquiry-name"}
            className="block font-mono text-[11px] uppercase tracking-[0.14em] text-charcoal mb-1.5"
          >
            Your Name *
          </label>
          <input
            id={compact ? "modal-enquiry-name" : "enquiry-name"}
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="w-full border border-hairline bg-white px-4 py-2.5 sm:py-3 text-sm text-charcoal placeholder:text-neutral-400 focus:border-copper focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor={compact ? "modal-enquiry-company" : "enquiry-company"}
            className="block font-mono text-[11px] uppercase tracking-[0.14em] text-charcoal mb-1.5"
          >
            Company Name
          </label>
          <input
            id={compact ? "modal-enquiry-company" : "enquiry-company"}
            name="company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Organization / company"
            className="w-full border border-hairline bg-white px-4 py-2.5 sm:py-3 text-sm text-charcoal placeholder:text-neutral-400 focus:border-copper focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div>
          <label
            htmlFor={compact ? "modal-enquiry-email" : "enquiry-email"}
            className="block font-mono text-[11px] uppercase tracking-[0.14em] text-charcoal mb-1.5"
          >
            Email Address *
          </label>
          <input
            id={compact ? "modal-enquiry-email" : "enquiry-email"}
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full border border-hairline bg-white px-4 py-2.5 sm:py-3 text-sm text-charcoal placeholder:text-neutral-400 focus:border-copper focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor={compact ? "modal-enquiry-phone" : "enquiry-phone"}
            className="block font-mono text-[11px] uppercase tracking-[0.14em] text-charcoal mb-1.5"
          >
            Phone Number
          </label>
          <input
            id={compact ? "modal-enquiry-phone" : "enquiry-phone"}
            name="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91"
            className="w-full border border-hairline bg-white px-4 py-2.5 sm:py-3 text-sm text-charcoal placeholder:text-neutral-400 focus:border-copper focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor={compact ? "modal-enquiry-requirement" : "enquiry-requirement"}
          className="block font-mono text-[11px] uppercase tracking-[0.14em] text-charcoal mb-1.5"
        >
          Project Requirements *
        </label>
        <textarea
          id={compact ? "modal-enquiry-requirement" : "enquiry-requirement"}
          name="requirement"
          required
          rows={compact ? 3 : 4}
          value={requirement}
          onChange={(e) => setRequirement(e.target.value)}
          placeholder="Tell us about your EPE foam cutting requirement, dimensions, or packaging needs"
          className="w-full border border-hairline bg-white px-4 py-2.5 sm:py-3 text-sm text-charcoal placeholder:text-neutral-400 focus:border-copper focus:outline-none transition-colors resize-y"
        />
      </div>

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2.5 bg-charcoal px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:bg-copper cursor-pointer"
        >
          Send Enquiry by Email
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>

        {submitted && (
          <div className="inline-flex items-center gap-2 text-xs font-medium text-copper-dark">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Opening your email application…</span>
          </div>
        )}
      </div>

      <p className="text-xs text-muted">
        This form opens your default email application addressed to{" "}
        <a
          href="mailto:anshpindustries@gmail.com"
          className="underline hover:text-charcoal"
        >
          anshpindustries@gmail.com
        </a>
        .
      </p>
    </form>
  );
}
