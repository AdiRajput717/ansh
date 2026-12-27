"use client";

import Image from "next/image";
import { ArrowUpRight, Images } from "lucide-react";
import type { ProductItem } from "@/data/products";

interface ProductCardProps {
  product: ProductItem;
  variant?: "featured" | "standard";
  onOpenGallery: (product: ProductItem) => void;
  onEnquire: (product: ProductItem) => void;
}

export function ProductCard({
  product,
  variant = "standard",
  onOpenGallery,
  onEnquire,
}: ProductCardProps) {
  const isFeatured = variant === "featured";
  const coverImage = product.images[0];
  const photoCount = product.images.length;

  return (
    <article
      className={`cat-card group border border-hairline bg-canvas flex flex-col justify-between overflow-hidden transition-colors duration-300 hover:border-copper/60 ${
        isFeatured ? "lg:flex-row" : ""
      }`}
    >
      {/* Image Container */}
      <button
        type="button"
        onClick={() => onOpenGallery(product)}
        aria-label={`View gallery for ${product.name}`}
        className={`relative overflow-hidden bg-charcoal text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-copper ${
          isFeatured
            ? "w-full lg:w-[58%] aspect-[16/10]"
            : "w-full aspect-[16/10]"
        }`}
      >
        <Image
          src={coverImage.src}
          alt={coverImage.alt}
          fill
          sizes={
            isFeatured
              ? "(max-width: 1024px) 100vw, 48vw"
              : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          }
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />

        {/* Subtle bottom gradient for badge legibility */}
        <div
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-charcoal/75 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        {/* Photo count badge */}
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-charcoal/90 backdrop-blur-sm border border-white/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-200">
          <Images className="h-3 w-3 text-copper-light" aria-hidden="true" />
          {photoCount} {photoCount === 1 ? "Photo" : "Photos"}
        </span>

        {/* Hover View Gallery pill */}
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 bg-copper/95 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
          View Gallery
        </span>
      </button>

      {/* Content */}
      <div
        className={`flex flex-col justify-between flex-1 ${
          isFeatured ? "p-6 sm:p-8 lg:w-[42%]" : "p-5 sm:p-6"
        }`}
      >
        <div>
          <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-copper">
            {product.category}
          </div>
          <h3
            className={`mt-2 font-display font-semibold tracking-tight text-charcoal group-hover:text-copper-dark transition-colors ${
              isFeatured ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"
            }`}
          >
            {product.name}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            {product.description}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-hairline flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onOpenGallery(product)}
            className="font-mono text-xs uppercase tracking-[0.14em] text-charcoal hover:text-copper transition-colors cursor-pointer"
          >
            View Gallery
          </button>

          <button
            type="button"
            onClick={() => onEnquire(product)}
            className="inline-flex items-center gap-1.5 bg-charcoal px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-white transition-colors hover:bg-copper cursor-pointer"
          >
            Enquire Now
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
