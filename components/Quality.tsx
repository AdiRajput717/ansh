"use client";

import { useRef } from "react";
import { CheckSquare } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/hooks/useGSAPAnimations";

interface QualityCheckpoint {
  number: string;
  title: string;
  description: string;
}

const CHECKPOINTS: readonly QualityCheckpoint[] = [
  {
    number: "01",
    title: "Design & Program Review",
    description: "Review geometry and CNC cutting path before production.",
  },
  {
    number: "02",
    title: "Material & Setup Check",
    description: "Check job material and secure positioning before cutting.",
  },
  {
    number: "03",
    title: "First-Piece Inspection",
    description: "Review shape, pocket layout and key dimensions.",
  },
  {
    number: "04",
    title: "In-Process Monitoring",
    description: "Monitor cutting condition and process consistency.",
  },
  {
    number: "05",
    title: "Final Inspection",
    description: "Check for visible damage, incomplete cuts and cleanliness.",
  },
  {
    number: "06",
    title: "Careful Packing",
    description:
      "Protect finished components during storage and transportation.",
  },
];

export function Quality() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from(".qual-head", {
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

      gsap.from(".qual-item", {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".qual-grid",
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="quality"
      ref={sectionRef}
      className="py-24 lg:py-32 bg-charcoal bg-industrial-grid-dark text-canvas border-b border-white/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-white/10">
          <div>
            <div className="qual-head font-mono text-xs uppercase tracking-[0.2em] text-copper-light">
              Quality Focus
            </div>
            <h2 className="qual-head mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.025em] text-white">
              Quality Checks at Every Key Stage
            </h2>
          </div>
          <p className="qual-head max-w-md text-sm sm:text-base text-neutral-400 leading-relaxed">
            Inspection checkpoints help verify the finished component against
            the approved customer design and agreed requirements.
          </p>
        </div>

        {/* 6 Checkpoints Grid */}
        <div className="qual-grid mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/10 bg-charcoal-elevated/60">
          {CHECKPOINTS.map((cp) => (
            <div
              key={cp.number}
              className="qual-item group border-r border-b border-white/10 p-8 sm:p-9 transition-colors duration-300 hover:bg-white/[0.03]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs tracking-[0.18em] text-copper-light">
                  STAGE {cp.number}
                </span>
                <CheckSquare
                  className="h-4 w-4 text-neutral-500 transition-colors group-hover:text-copper-light"
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold text-white">
                {cp.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-400">
                {cp.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
