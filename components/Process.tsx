"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/hooks/useGSAPAnimations";

interface ProcessStage {
  step: string;
  title: string;
  summary: string;
  detail: string;
  output: string;
}

const STAGES: readonly ProcessStage[] = [
  {
    step: "01",
    title: "Design Input",
    summary: "Prepare or import the required foam geometry.",
    detail:
      "Customer-provided CAD drawings, component dimensions, or layout specifications are reviewed to establish exact pocket depths, clearances, and profile contours.",
    output: "Verified Geometry",
  },
  {
    step: "02",
    title: "CNC Programming",
    summary: "Generate the program and cutting path.",
    detail:
      "Toolpaths, spindle parameters, and cutting sequences are programmed to match the required EPE foam profile and cavity tolerances.",
    output: "Toolpath Program",
  },
  {
    step: "03",
    title: "Material Setup",
    summary: "Position and secure EPE foam on the table.",
    detail:
      "Selected EPE foam sheets are aligned, referenced, and secured onto the CNC bed to prevent movement during spindle machining.",
    output: "Aligned Workpiece",
  },
  {
    step: "04",
    title: "Spindle Cutting",
    summary: "Run the programmed CNC cutting operation.",
    detail:
      "The computer-controlled spindle cutter executes the programmed path, milling clean pockets, recesses, and perimeter profiles.",
    output: "Machined Foam",
  },
  {
    step: "05",
    title: "Inspection",
    summary: "Check shape and dimensions against requirements.",
    detail:
      "Finished foam components are inspected against the approved design layout for dimensional fit, edge quality, and cleanliness before packing.",
    output: "Approved Component",
  },
];

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from(".process-head", {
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

      gsap.from(".process-step-card", {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".process-timeline",
          start: "top 80%",
          once: true,
        },
      });

      gsap.fromTo(
        ".process-progress-line",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.1,
          ease: "power2.out",
          transformOrigin: "left center",
          scrollTrigger: {
            trigger: ".process-timeline",
            start: "top 78%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  const activeStage = STAGES[activeIndex];

  return (
    <section
      id="process"
      ref={sectionRef}
      className="py-8 sm:py-16 lg:py-24 bg-canvas border-b border-hairline"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-1.5 sm:gap-6 pb-3 sm:pb-8 lg:pb-10 border-b border-hairline">
          <div>
            <div className="process-head font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] text-copper">
              Manufacturing Process
            </div>
            <h2 className="process-head mt-1 sm:mt-3 font-display text-2xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.025em] text-charcoal max-w-2xl">
              From Digital Design to Finished Component
            </h2>
          </div>
          <p className="process-head max-w-md text-xs sm:text-base text-muted leading-snug sm:leading-relaxed">
            A clear, design-led CNC workflow. Select any stage below to inspect
            how digital geometry translates into finished EPE foam protection.
          </p>
        </div>

        {/* Interactive Timeline Track */}
        <div className="process-timeline mt-3.5 sm:mt-10 lg:mt-12 relative">
          {/* Desktop progression track */}
          <div className="hidden lg:block absolute top-6 left-0 right-0 h-[1px] bg-hairline">
            <div className="process-progress-line h-[2px] w-full bg-copper/60 -top-[0.5px] relative" />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-2 sm:gap-4">
            {STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              const isLastOnMobile = idx === STAGES.length - 1;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={`process-step-card group text-left relative p-2.5 sm:p-4 lg:pt-11 lg:pb-5 lg:px-5 border transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-copper ${
                    isLastOnMobile ? "col-span-2 lg:col-span-1" : ""
                  } ${
                    isActive
                      ? "bg-charcoal text-white border-charcoal shadow-lg shadow-black/10"
                      : "bg-surface/60 text-charcoal border-hairline hover:border-copper/60 hover:bg-surface"
                  }`}
                >
                  {/* Node indicator on timeline */}
                  <span
                    className={`hidden lg:flex absolute -top-2.5 left-5 h-5 w-5 items-center justify-center border transition-colors duration-300 ${
                      isActive
                        ? "bg-copper border-copper text-white"
                        : "bg-canvas border-hairline group-hover:border-copper"
                    }`}
                    aria-hidden="true"
                  >
                    <span
                      className={`h-1.5 w-1.5 ${
                        isActive ? "bg-white" : "bg-copper"
                      }`}
                    />
                  </span>

                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[9px] sm:text-xs tracking-[0.12em] sm:tracking-[0.16em] ${
                        isActive ? "text-copper-light" : "text-copper"
                      }`}
                    >
                      STEP {stage.step}
                    </span>
                    <span
                      className={`font-mono text-[9px] sm:text-[10px] uppercase tracking-widest ${
                        isActive ? "text-neutral-400" : "text-muted"
                      }`}
                    >
                      {idx + 1} / {STAGES.length}
                    </span>
                  </div>

                  <h3 className="mt-1 sm:mt-3.5 font-display text-xs sm:text-lg font-semibold tracking-tight leading-snug">
                    {stage.title}
                  </h3>

                  <p
                    className={`mt-1 sm:mt-1.5 text-[10.5px] sm:text-sm leading-tight sm:leading-relaxed ${
                      isActive ? "text-neutral-300" : "text-muted"
                    }`}
                  >
                    {stage.summary}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Detail Panel */}
        <div className="mt-3 sm:mt-7 border border-hairline bg-surface p-3.5 sm:p-7 lg:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.16em] text-copper">
                Stage {activeStage.step} Focus
              </span>
              <span className="h-[1px] w-6 sm:w-8 bg-hairline" aria-hidden="true" />
              <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.12em] text-muted">
                {activeStage.output}
              </span>
            </div>
            <h3 className="mt-1.5 sm:mt-2 font-display text-lg sm:text-2xl font-semibold text-charcoal">
              {activeStage.title}
            </h3>
            <p className="mt-1.5 sm:mt-2 text-xs sm:text-base text-muted leading-relaxed">
              {activeStage.detail}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {STAGES.map((s, idx) => (
              <button
                key={s.step}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View stage ${s.step}: ${s.title}`}
                className={`h-2 transition-all duration-300 cursor-pointer ${
                  idx === activeIndex
                    ? "w-10 bg-copper"
                    : "w-3 bg-hairline hover:bg-muted"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
