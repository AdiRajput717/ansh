"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion, useScrolled } from "@/hooks/useGSAPAnimations";
import { useEnquiryModal } from "@/components/EnquiryModalContext";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  // { label: "Capabilities", href: "#capabilities" },
  { label: "Products", href: "#products" },
  { label: "Catalogue", href: "#catalogue" },
  { label: "Process", href: "#process" },
  { label: "Quality", href: "#quality" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export function Navbar() {
  const scrolled = useScrolled(32);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openModal } = useEnquiryModal();
  const headerRef = useRef<HTMLElement>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);

  // Subtle entrance animation for the navigation bar
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(".nav-animate", {
        y: -12,
        opacity: 0,
        duration: 0.6,
        stagger: 0.04,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    },
    { scope: headerRef }
  );

  // Mobile drawer open/close GSAP animation
  useGSAP(
    () => {
      const drawer = mobileDrawerRef.current;
      if (!drawer) return;

      if (prefersReducedMotion()) {
        drawer.style.display = mobileOpen ? "block" : "none";
        return;
      }

      if (mobileOpen) {
        gsap.set(drawer, { display: "block" });
        gsap.fromTo(
          drawer,
          { height: 0, opacity: 0 },
          { height: "auto", opacity: 1, duration: 0.35, ease: "power3.out" }
        );
        gsap.fromTo(
          ".mobile-nav-item",
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.3, stagger: 0.04, delay: 0.08, ease: "power2.out" }
        );
      } else {
        gsap.to(drawer, {
          height: 0,
          opacity: 0,
          duration: 0.25,
          ease: "power2.in",
          onComplete: () => {
            gsap.set(drawer, { display: "none" });
          },
        });
      }
    },
    { dependencies: [mobileOpen], scope: headerRef }
  );

  // Close mobile menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileOpen) setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "bg-charcoal/95 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/15"
          : "bg-charcoal/70 backdrop-blur-sm border-b border-white/10"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex h-20 items-center justify-between gap-6">
          {/* Brand */}
          <a
            href="#home"
            className="nav-animate flex items-center gap-3.5 group focus:outline-none"
            aria-label="ANSH-P Industries home"
          >
            <div className="relative h-11 w-16 overflow-hidden border border-white/15 bg-charcoal-elevated shrink-0">
              <Image
                src="/images/logo.jpg"
                alt="ANSH-P Industries Logo"
                fill
                sizes="64px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-sm sm:text-base font-semibold tracking-wider text-canvas leading-none">
                ANSH-P INDUSTRIES
              </span>
              <span className="mt-1 font-mono text-[10px] tracking-[0.16em] text-neutral-400 uppercase">
                CNC Foam &amp; Packaging
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-animate relative py-2 text-xs font-medium uppercase tracking-[0.12em] text-neutral-300 transition-colors hover:text-white group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-copper transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => openModal()}
              className="nav-animate hidden sm:inline-flex items-center gap-2 bg-copper px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors duration-200 hover:bg-copper-dark cursor-pointer"
            >
              Enquire Now
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center border border-white/15 text-canvas transition-colors hover:border-copper hover:text-copper-light"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-navigation"
        ref={mobileDrawerRef}
        style={{ display: "none" }}
        className="lg:hidden overflow-hidden border-t border-white/10 bg-charcoal"
      >
        <div className="mx-auto max-w-7xl px-5 py-6 flex flex-col gap-1">
          {NAV_LINKS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="mobile-nav-item flex items-center justify-between border-b border-white/10 py-3.5 text-sm font-medium uppercase tracking-[0.12em] text-neutral-200 transition-colors hover:text-copper-light"
            >
              <span>{item.label}</span>
              <span className="font-mono text-xs text-neutral-500">
                0{idx + 1}
              </span>
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openModal();
            }}
            className="mobile-nav-item mt-4 inline-flex items-center justify-center gap-2 bg-copper px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-copper-dark cursor-pointer"
          >
            Enquire Now
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
