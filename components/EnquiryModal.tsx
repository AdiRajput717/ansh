"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/hooks/useGSAPAnimations";
import { useEnquiryModal } from "@/components/EnquiryModalContext";
import { EnquiryForm } from "@/components/EnquiryForm";

export function EnquiryModal() {
  const { isOpen, initialRequirement, closeModal } = useEnquiryModal();
  const overlayRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Lock body scroll and close on Escape when modal is open
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeModal]);

  // Entrance animation
  useGSAP(
    () => {
      if (!isOpen || prefersReducedMotion()) return;

      if (overlayRef.current) {
        gsap.fromTo(
          overlayRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.25, ease: "power2.out" }
        );
      }

      if (dialogRef.current) {
        gsap.fromTo(
          dialogRef.current,
          { y: 20, opacity: 0, scale: 0.98 },
          { y: 0, opacity: 1, scale: 1, duration: 0.35, ease: "power3.out" }
        );
      }
    },
    { dependencies: [isOpen] }
  );

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      onClick={(e) => {
        if (e.target === overlayRef.current) closeModal();
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/80 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-2xl border border-hairline bg-canvas shadow-2xl shadow-black/40 my-auto"
      >
        {/* Top Copper Accent */}
        <div className="h-[3px] w-full bg-copper" aria-hidden="true" />

        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-hairline bg-surface px-5 py-4 sm:px-8 sm:py-5">
          <div>
            <div className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] text-copper">
              ANSH-P INDUSTRIES
            </div>
            <h2
              id="enquiry-modal-title"
              className="mt-1 font-display text-xl sm:text-2xl font-semibold tracking-tight text-charcoal"
            >
              Request an Enquiry
            </h2>
          </div>

          <button
            type="button"
            onClick={closeModal}
            aria-label="Close enquiry form"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-hairline bg-canvas text-charcoal transition-colors hover:border-copper hover:text-copper cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-5 sm:p-8 max-h-[80vh] overflow-y-auto">
          <EnquiryForm
            key={initialRequirement}
            initialRequirement={initialRequirement}
            compact
          />
        </div>
      </div>
    </div>
  );
}
