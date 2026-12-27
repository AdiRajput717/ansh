"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, prefersReducedMotion } from "@/hooks/useGSAPAnimations";

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from(".about-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      gsap.from(".about-image-mask", {
        clipPath: "inset(0 0 100% 0)",
        duration: 0.95,
        ease: "power3.inOut",
        clearProps: "clipPath",
        scrollTrigger: {
          trigger: ".about-image-mask",
          start: "top 80%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 lg:py-32 bg-canvas border-b border-hairline"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6">
            <div className="about-reveal font-mono text-xs uppercase tracking-[0.2em] text-copper">
              About ANSH-P INDUSTRIES
            </div>
            <h2 className="about-reveal mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.025em] leading-[1.1] text-charcoal">
              Foam solutions shaped around your design.
            </h2>

            <p className="about-reveal mt-6 text-base sm:text-lg leading-relaxed text-muted">
              ANSH-P INDUSTRIES focuses on customized EPE foam cutting using a
              computer-controlled CNC router and spindle cutter. Customer-provided
              digital designs guide the cutting path to create foam shapes, pockets
              and profiles for industrial protection and organized storage.
            </p>

            {/* Highlighted Statement */}
            <div className="about-reveal mt-9 border-l-2 border-copper bg-surface p-6 sm:p-8 border-t border-r border-b border-hairline">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-copper-dark">
                Application Focus
              </div>
              <h3 className="mt-2 font-display text-xl font-semibold text-charcoal">
                Designed for practical applications.
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted">
                From protective inserts for precision components to custom
                compartments for tools and equipment, the process is intended to
                deliver design-based foam components with careful setup and
                inspection.
              </p>
            </div>
          </div>

          {/* Industrial Photograph Column */}
          <div className="lg:col-span-6">
            <div className="about-image-mask relative overflow-hidden border border-hairline bg-charcoal aspect-[4/3]">
              <Image
                src="/images/about-cnc-spindle.jpg"
                alt="CNC spindle cutter machining precision white EPE foam sheets"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent p-6">
                <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.16em] text-neutral-200">
                  <span>CNC Spindle Machining</span>
                  <span className="text-copper-light">EPE Foam Profiles</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
