"use client";

import { useRef } from "react";
import { Mail, Phone, Building2 } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/hooks/useGSAPAnimations";
import { EnquiryForm } from "@/components/EnquiryForm";

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from(".contact-reveal", {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 lg:py-32 bg-surface border-b border-hairline"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Details */}
          <div className="lg:col-span-5">
            <div className="contact-reveal font-mono text-xs uppercase tracking-[0.2em] text-copper">
              Contact Us
            </div>
            <h2 className="contact-reveal mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.025em] leading-[1.1] text-charcoal">
              Have a foam cutting requirement?
            </h2>
            <p className="contact-reveal mt-5 text-base leading-relaxed text-muted">
              Share your design or requirement with ANSH-P INDUSTRIES. Our team
              can review the details and discuss the next steps.
            </p>

            <div className="contact-reveal mt-10 border-t border-hairline divide-y divide-hairline">
              <div className="py-5 flex items-start gap-4">
                <Mail className="h-5 w-5 text-copper shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                    Email
                  </span>
                  <a
                    href="mailto:anshpindustries@gmail.com"
                    className="mt-1 inline-block font-medium text-charcoal hover:text-copper transition-colors"
                  >
                    anshpindustries@gmail.com
                  </a>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Phone className="h-5 w-5 text-copper shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                    Phone
                  </span>
                  <div className="mt-1 font-mono text-sm text-charcoal">
                    +91 __________________
                  </div>
                  <span className="mt-0.5 block text-xs text-muted">
                    (Phone number placeholder — update when available)
                  </span>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Building2 className="h-5 w-5 text-copper shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                    Company
                  </span>
                  <div className="mt-1 font-display font-semibold text-charcoal">
                    ANSH-P INDUSTRIES
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Enquiry Form */}
          <div className="contact-reveal lg:col-span-7 bg-canvas border border-hairline p-7 sm:p-10">
            <div className="pb-6 border-b border-hairline">
              <h3 className="font-display text-2xl font-semibold text-charcoal">
                Send an Enquiry
              </h3>
              <p className="mt-1.5 text-sm text-muted">
                Provide your contact details and EPE foam cutting or packaging
                requirements below.
              </p>
            </div>

            <EnquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
