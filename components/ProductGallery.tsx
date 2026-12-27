"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/hooks/useGSAPAnimations";
import type { ProductItem } from "@/data/products";

interface ProductGalleryProps {
  product: ProductItem | null;
  onClose: () => void;
  onEnquire: (product: ProductItem) => void;
}

export function ProductGallery({
  product,
  onClose,
  onEnquire,
}: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);

  const total = product?.images.length ?? 0;

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    setZoomed(false);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    if (total <= 1) return;
    setZoomed(false);
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  // Keyboard navigation & scroll lock
  useEffect(() => {
    if (!product) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [product, onClose, goPrev, goNext]);

  // Gallery open animation
  useGSAP(
    () => {
      if (!product || prefersReducedMotion()) return;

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
          { y: 18, opacity: 0, scale: 0.985 },
          { y: 0, opacity: 1, scale: 1, duration: 0.35, ease: "power3.out" }
        );
      }
    },
    { dependencies: [product] }
  );

  // Smooth image transition when switching slides
  useGSAP(
    () => {
      if (!product || !imageWrapRef.current || prefersReducedMotion()) return;
      gsap.fromTo(
        imageWrapRef.current,
        { opacity: 0.35, scale: 0.99 },
        { opacity: 1, scale: 1, duration: 0.3, ease: "power2.out" }
      );
    },
    { dependencies: [activeIndex, product] }
  );

  if (!product) return null;

  const currentImage = product.images[activeIndex] ?? product.images[0];

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="gallery-product-title"
      onClick={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/90 backdrop-blur-md p-3 sm:p-6 overflow-y-auto"
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-5xl border border-white/15 bg-charcoal text-canvas shadow-2xl shadow-black/60 my-auto"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="min-w-0">
            <div className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.18em] text-copper-light">
              {product.category}
            </div>
            <h2
              id="gallery-product-title"
              className="mt-0.5 font-display text-lg sm:text-xl font-semibold text-white truncate"
            >
              {product.name}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? "Zoom out image" : "Zoom in image"}
              className="inline-flex h-9 items-center gap-1.5 border border-white/15 bg-charcoal-elevated px-3 font-mono text-[11px] uppercase tracking-wider text-neutral-200 transition-colors hover:border-copper hover:text-white cursor-pointer"
            >
              {zoomed ? (
                <>
                  <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Reset</span>
                </>
              ) : (
                <>
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Zoom</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close product gallery"
              className="inline-flex h-9 w-9 items-center justify-center border border-white/15 bg-charcoal-elevated text-neutral-200 transition-colors hover:border-copper hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Main Image Viewport */}
        <div className="relative bg-black/50 flex items-center justify-center overflow-hidden">
          <div
            ref={imageWrapRef}
            onClick={() => setZoomed((z) => !z)}
            className={`relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[62vh] overflow-hidden ${
              zoomed ? "cursor-zoom-out" : "cursor-zoom-in"
            }`}
          >
            <Image
              src={currentImage.src}
              alt={currentImage.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              className={`object-contain transition-transform duration-500 ease-out ${
                zoomed ? "scale-150" : "scale-100"
              }`}
              priority
            />
          </div>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photograph"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center border border-white/20 bg-charcoal/85 text-white backdrop-blur-sm transition-colors hover:border-copper hover:bg-copper cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next photograph"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center border border-white/20 bg-charcoal/85 text-white backdrop-blur-sm transition-colors hover:border-copper hover:bg-copper cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {/* Thumbnails + Footer Action Bar */}
        <div className="border-t border-white/10 bg-charcoal-elevated px-4 py-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 overflow-x-auto pb-1 sm:pb-0">
            {total > 1 && (
              <div className="flex items-center gap-2">
                {product.images.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => {
                      setZoomed(false);
                      setActiveIndex(idx);
                    }}
                    aria-label={`View photo ${idx + 1} of ${total}`}
                    className={`relative h-12 w-16 shrink-0 overflow-hidden border transition-all cursor-pointer ${
                      idx === activeIndex
                        ? "border-copper ring-1 ring-copper"
                        : "border-white/15 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
            <span className="font-mono text-xs text-neutral-400 shrink-0">
              {activeIndex + 1} / {total}
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onEnquire(product);
            }}
            className="inline-flex items-center justify-center gap-2 bg-copper px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-copper-dark cursor-pointer shrink-0"
          >
            Enquire About This Product
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
