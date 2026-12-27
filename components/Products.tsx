"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/hooks/useGSAPAnimations";
import { useEnquiryModal } from "@/components/EnquiryModalContext";

interface ProductCategory {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
}

const PRODUCT_CATEGORIES: readonly ProductCategory[] = [
  {
    number: "01",
    title: "Tool & Equipment Inserts",
    subtitle: "Organized Workshop & Field Storage",
    description:
      "Custom foam layouts for organized tool storage, keeping instruments, gauges, and service equipment seated securely in dedicated pockets.",
    image: "/images/products-foam-inserts.jpg",
    imageAlt: "Precision CNC-cut EPE foam inserts for tools and industrial components",
  },
  {
    number: "02",
    title: "Precision Component Protection",
    subtitle: "Contoured Cushioning",
    description:
      "Protective packaging inserts for delicate components, milled to match part geometry and minimize surface contact or movement.",
    image: "/images/hero-cnc-foam.jpg",
    imageAlt: "CNC-milled white EPE foam protective insert on manufacturing table",
  },
  {
    number: "03",
    title: "Industrial Product Compartments",
    subtitle: "Multi-Cavity Layouts",
    description:
      "Custom-shaped pockets and compartments engineered for multi-part kits, assemblies, and structured industrial kitting.",
    image: "/images/packaging-wooden-foam.png",
    imageAlt: "Custom multi-cavity black foam compartments inside protective case",
  },
  {
    number: "04",
    title: "Storage & Transit Protection",
    subtitle: "Handling & Dispatch Readiness",
    description:
      "Foam profiles designed for handling and transport, helping safeguard components throughout warehouse storage and transit.",
    image: "/images/packaging-plastic-case.jpg",
    imageAlt: "Hard plastic carry case fitted with custom foam compartments for transit",
  },
];

export function Products() {
  const sectionRef = useRef<HTMLElement>(null);
  const { openModal } = useEnquiryModal();

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from(".prod-head", {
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

      gsap.utils.toArray<HTMLElement>(".prod-card").forEach((card, i) => {
        gsap.from(card, {
          y: 30,
          opacity: 0,
          duration: 0.75,
          delay: (i % 2) * 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="products"
      ref={sectionRef}
      className="py-8 sm:py-16 lg:py-20 bg-surface border-b border-hairline"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-1.5 sm:gap-6 pb-4 sm:pb-8 border-b border-hairline">
          <div>
            <div className="prod-head font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] text-copper">
              Our Products &amp; Solutions
            </div>
            <h2 className="prod-head mt-1 sm:mt-2.5 font-display text-2xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.025em] text-charcoal max-w-2xl">
              Foam Products for Protection &amp; Packaging
            </h2>
          </div>
          <p className="prod-head max-w-md text-xs sm:text-base text-muted leading-snug sm:leading-relaxed">
            Custom EPE foam components for a range of industrial packaging,
            kitting, and storage requirements.
          </p>
        </div>

        {/* Uniform Single-Screen Grid */}
        <div className="mt-4 sm:mt-8 lg:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5 lg:gap-6">
          {PRODUCT_CATEGORIES.map((item) => (
            <article
              key={item.number}
              className="prod-card group border border-hairline bg-canvas flex flex-col justify-between overflow-hidden h-full"
            >
              <div className="relative w-full overflow-hidden bg-charcoal aspect-[16/10] sm:aspect-[4/3]">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-charcoal/90 backdrop-blur-sm px-2 py-0.5 sm:px-2.5 sm:py-1 border border-white/15">
                  <span className="font-mono text-[9px] sm:text-xs tracking-[0.14em] text-copper-light">
                    {item.number}
                  </span>
                </div>
              </div>

              <div className="p-2.5 sm:p-5 flex flex-col justify-between flex-1">
                <div>
                  <div className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.15em] text-muted truncate">
                    {item.subtitle}
                  </div>
                  <h3 className="mt-1 sm:mt-1.5 font-display text-xs sm:text-lg font-semibold tracking-tight leading-snug text-charcoal group-hover:text-copper-dark transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1 sm:mt-2 text-[10.5px] sm:text-sm leading-tight sm:leading-relaxed text-muted line-clamp-3 sm:line-clamp-none">
                    {item.description}
                  </p>
                </div>

                <div className="mt-2.5 sm:mt-4 pt-2 sm:pt-3.5 border-t border-hairline flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => openModal(`Interested in ${item.title}: `)}
                    className="inline-flex items-center gap-1 sm:gap-1.5 font-mono text-[9.5px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.14em] text-charcoal hover:text-copper transition-colors cursor-pointer"
                  >
                    Discuss Spec
                    <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
