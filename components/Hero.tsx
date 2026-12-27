"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/hooks/useGSAPAnimations";
import { useEnquiryModal } from "@/components/EnquiryModalContext";

const TRUST_HIGHLIGHTS = [
  "CNC Program-Based Operation",
  "Customized Foam Profiles",
  "Protective Packaging Solutions",
] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { openModal } = useEnquiryModal();

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-eyebrow", {
        y: 18,
        opacity: 0,
        duration: 0.6,
        clearProps: "transform,opacity",
      })
        .from(
          ".hero-headline-line",
          {
            y: 36,
            opacity: 0,
            duration: 0.75,
            stagger: 0.12,
            clearProps: "transform,opacity",
          },
          "-=0.35"
        )
        .from(
          ".hero-support",
          {
            y: 20,
            opacity: 0,
            duration: 0.65,
            clearProps: "transform,opacity",
          },
          "-=0.4"
        )
        .from(
          ".hero-cta",
          {
            y: 16,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
            clearProps: "transform,opacity",
          },
          "-=0.35"
        )
        .from(
          ".hero-image-reveal",
          {
            clipPath: "inset(0 100% 0 0)",
            duration: 1.0,
            ease: "power4.inOut",
            clearProps: "clipPath",
          },
          "-=0.85"
        )
        .from(
          ".hero-meta",
          {
            y: 14,
            opacity: 0,
            duration: 0.5,
            stagger: 0.08,
            clearProps: "transform,opacity",
          },
          "-=0.3"
        );

      // Subtle parallax on the hero background image
      gsap.to(".hero-parallax-img", {
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[92vh] flex flex-col justify-between bg-charcoal text-canvas pt-20 overflow-hidden"
    >
      {/* Background industrial photography with controlled overlay */}
      <div className="hero-image-reveal absolute inset-0 z-0">
        <div className="hero-parallax-img relative h-[112%] w-full -top-[6%]">
          <Image
            src="/images/hero-cnc-foam.jpg"
            alt="ANSH-P Industries CNC EPE foam cutting machine and custom protective foam inserts"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-45"
          />
        </div>
        <div
          className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/88 to-charcoal/45"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal/60"
          aria-hidden="true"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 pt-16 pb-14 lg:pt-24 lg:pb-20 flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end w-full">
          <div className="lg:col-span-8">
            <div className="hero-eyebrow inline-flex items-center gap-3 border border-white/15 bg-charcoal-elevated/80 px-3.5 py-1.5 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 bg-copper" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-300">
                Precision • Flexibility • Protection
              </span>
            </div>

            <h1 className="mt-7 font-display text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.03em] leading-[1.04] text-white max-w-4xl">
              <span className="hero-headline-line block">
                Custom EPE Foam Cutting,
              </span>
              <span className="hero-headline-line block text-copper-light">
                Made Precise.
              </span>
            </h1>

            <p className="hero-support mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-neutral-300">
              Computer-controlled CNC spindle cutting for customized foam shapes,
              profiles and protective inserts — created according to your design
              requirements.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openModal()}
                className="hero-cta inline-flex items-center gap-2.5 bg-copper px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all duration-200 hover:bg-copper-dark cursor-pointer"
              >
                Request an Enquiry
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href="#capabilities"
                className="hero-cta inline-flex items-center gap-2.5 border border-white/25 bg-charcoal/50 px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition-all duration-200 hover:border-white hover:bg-white/10"
              >
                Explore Capabilities
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Technical Spec Block */}
          <div className="lg:col-span-4 lg:pb-2">
            <div className="hero-meta border-l-2 border-copper bg-charcoal-elevated/85 backdrop-blur-md p-6 border-t border-r border-b border-white/10">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-copper-light">
                ANSH-P INDUSTRIES
              </div>
              <div className="mt-2 font-display text-lg font-medium text-white">
                Your Design. Our Precision.
              </div>
              <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-neutral-400">
                    Process
                  </span>
                  <span className="mt-1 block text-neutral-200 font-medium">
                    CNC Spindle Router
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-neutral-400">
                    Material
                  </span>
                  <span className="mt-1 block text-neutral-200 font-medium">
                    EPE Foam &amp; Packaging
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Technical Strip */}
      <div className="relative z-10 border-t border-white/10 bg-charcoal/90 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8">
            {TRUST_HIGHLIGHTS.map((item) => (
              <div
                key={item}
                className="hero-meta flex items-center gap-3 text-xs sm:text-sm font-medium text-neutral-200"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-copper/50 bg-copper/15 text-copper-light">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
