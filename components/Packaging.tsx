"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, prefersReducedMotion } from "@/hooks/useGSAPAnimations";

interface PackagingSolution {
  code: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

const PACKAGING_SOLUTIONS: readonly PackagingSolution[] = [
  {
    code: "PKG-01",
    title: "ANSH-P Branded Wooden Box",
    description:
      "Wooden packing with ANSH-P branding for a professional presentation and protected transport.",
    image: "/images/packaging-wooden-box.jpg",
    alt: "ANSH-P branded wooden packing crate",
  },
  {
    code: "PKG-02",
    title: "Wooden Box with Foam Insert",
    description:
      "Custom internal foam compartments help keep tools and accessories organized and protected.",
    image: "/images/packaging-wooden-foam.png",
    alt: "Open wooden protective case with custom foam compartments",
  },
  {
    code: "PKG-03",
    title: "Hard Plastic Carry Case",
    description:
      "Reusable hard-shell plastic case with dedicated spaces for tools, accessories and components.",
    image: "/images/packaging-plastic-case.jpg",
    alt: "Black hard plastic carry case with molded internal compartments",
  },
];

export function Packaging() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from(".pkg-head", {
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

      gsap.from(".pkg-item", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".pkg-grid",
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="packaging"
      ref={sectionRef}
      className="py-24 lg:py-32 bg-canvas border-b border-hairline"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-hairline">
          <div>
            <div className="pkg-head font-mono text-xs uppercase tracking-[0.2em] text-copper">
              Protective Packaging
            </div>
            <h2 className="pkg-head mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.025em] text-charcoal">
              Packaging Built Around Protection.
            </h2>
          </div>
          <p className="pkg-head max-w-md text-sm sm:text-base text-muted leading-relaxed">
            Wooden box and hard plastic carry case solutions for safe storage,
            organized handling and transportation of tools and components.
          </p>
        </div>

        {/* Showcase Grid */}
        <div className="pkg-grid mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
          {PACKAGING_SOLUTIONS.map((item) => (
            <article
              key={item.code}
              className="pkg-item group border border-hairline bg-surface flex flex-col overflow-hidden"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute bottom-3 left-3 bg-charcoal/90 px-2.5 py-1 border border-white/15">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-copper-light">
                    {item.code}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl font-semibold text-charcoal">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Configuration Note */}
        <div className="mt-10 border-l-2 border-copper bg-surface px-6 py-4 border-t border-r border-b border-hairline">
          <p className="text-sm text-muted">
            Packaging style and internal layout can be selected according to
            product size, protection needs and customer requirements.
          </p>
        </div>
      </div>
    </section>
  );
}
