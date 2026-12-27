"use client";

import { useMemo, useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/hooks/useGSAPAnimations";
import {
  CATALOGUE_PRODUCTS,
  PRODUCT_CATEGORIES,
  type ProductCategory,
  type ProductItem,
} from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { ProductGallery } from "@/components/ProductGallery";
import { useEnquiryModal } from "@/components/EnquiryModalContext";

export function ProductCatalogue() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProductCategory
  >("All");
  const [galleryProduct, setGalleryProduct] = useState<ProductItem | null>(
    null
  );
  const { openModal } = useEnquiryModal();

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "All") {
      return CATALOGUE_PRODUCTS;
    }
    return CATALOGUE_PRODUCTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from(".cat-head", {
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
    },
    { scope: sectionRef }
  );

  const handleEnquireProduct = (product: ProductItem) => {
    openModal(
      `Product Enquiry: ${product.name} (${product.category})\nPlease share details regarding specifications and custom packaging requirements.`
    );
  };

  return (
    <section
      id="catalogue"
      ref={sectionRef}
      className="py-20 lg:py-28 bg-canvas border-b border-hairline"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-hairline">
          <div>
            <div className="cat-head font-mono text-xs uppercase tracking-[0.2em] text-copper">
              Product Catalogue
            </div>
            <h2 className="cat-head mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.025em] text-charcoal max-w-2xl">
              Precision Tools. Purpose-Built Protection.
            </h2>
          </div>
          <p className="cat-head max-w-md text-sm sm:text-base text-muted leading-relaxed">
            Explore ANSH-P INDUSTRIES&apos; range of precision tooling and
            custom protective packaging solutions.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-charcoal">
              Browse by Category
            </span>
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Product categories"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === "All"}
                onClick={() => setSelectedCategory("All")}
                className={`px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                  selectedCategory === "All"
                    ? "bg-charcoal text-white border-charcoal"
                    : "bg-surface text-charcoal border-hairline hover:border-copper"
                }`}
              >
                All
              </button>
              {PRODUCT_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                    selectedCategory === category
                      ? "bg-charcoal text-white border-charcoal"
                      : "bg-surface text-charcoal border-hairline hover:border-copper"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Catalogue Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                variant="standard"
                onOpenGallery={setGalleryProduct}
                onEnquire={handleEnquireProduct}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Lightbox Gallery */}
      <ProductGallery
        key={galleryProduct?.id ?? "closed"}
        product={galleryProduct}
        onClose={() => setGalleryProduct(null)}
        onEnquire={handleEnquireProduct}
      />
    </section>
  );
}
