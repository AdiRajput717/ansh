"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/hooks/useGSAPAnimations";

interface Capability {
  number: string;
  category: string;
  title: string;
  description: string;
}

const CAPABILITIES: readonly Capability[] = [
  {
    number: "01",
    category: "CNC Technology",
    title: "Computer-Controlled Cutting",
    description:
      "CNC program guides the spindle cutter along the selected design path.",
  },
  {
    number: "02",
    category: "Custom Designs",
    title: "Design-Based Output",
    description:
      "Foam shapes, pockets and profiles prepared as per customer-provided designs.",
  },
  {
    number: "03",
    category: "Repeat Jobs",
    title: "Program-Based Process",
    description:
      "Supports repeatable operation when setup and material conditions are maintained.",
  },
  {
    number: "04",
    category: "Protection",
    title: "Protective Inserts",
    description:
      "Foam inserts for industrial tools, equipment and precision components.",
  },
  {
    number: "05",
    category: "Organization",
    title: "Custom Compartments",
    description:
      "Organized storage layouts and custom-shaped compartments for products.",
  },
  {
    number: "06",
    category: "Packaging",
    title: "Packaging Applications",
    description:
      "Foam profiles and cut-outs to support component handling and transit protection.",
  },
];

export function Capabilities() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from(".cap-head", {
        y: 24,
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

      gsap.from(".cap-cell", {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".cap-grid",
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      className="py-10 sm:py-20 lg:py-32 bg-surface bg-industrial-grid border-b border-hairline"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-2 sm:gap-6 pb-4 sm:pb-8 lg:pb-12 border-b border-hairline">
          <div>
            <div className="cap-head font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] text-copper">
              Capabilities
            </div>
            <h2 className="cap-head mt-1.5 sm:mt-3 font-display text-2xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.025em] text-charcoal">
              What We Focus On
            </h2>
          </div>
          <p className="cap-head max-w-md text-xs sm:text-base text-muted leading-relaxed">
            Flexible CNC cutting capabilities for customer-specific EPE foam
            requirements across industrial protection and packaging.
          </p>
        </div>

        {/* Architectural Hairline Grid */}
        <div className="cap-grid mt-5 sm:mt-10 lg:mt-12 grid grid-cols-2 lg:grid-cols-3 border-t border-l border-hairline bg-canvas">
          {CAPABILITIES.map((cap) => (
            <article
              key={cap.number}
              className="cap-cell group relative border-r border-b border-hairline p-3.5 sm:p-8 lg:p-10 transition-colors duration-300 hover:bg-surface/80"
            >
              {/* Top copper accent indicator on hover */}
              <div
                className="absolute top-0 left-0 h-[2px] w-0 bg-copper transition-all duration-300 group-hover:w-full"
                aria-hidden="true"
              />

              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-[9px] sm:text-xs font-medium tracking-[0.08em] sm:tracking-[0.16em] text-copper">
                  {cap.number} — {cap.category.toUpperCase()}
                </span>
                <ArrowUpRight
                  className="hidden sm:block h-4 w-4 shrink-0 text-muted opacity-0 -translate-x-1 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-copper"
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-2 sm:mt-7 font-display text-sm sm:text-xl lg:text-2xl font-semibold tracking-tight leading-snug text-charcoal">
                {cap.title}
              </h3>

              <p className="mt-1.5 sm:mt-3 text-[11px] sm:text-sm lg:text-base leading-snug sm:leading-relaxed text-muted">
                {cap.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
