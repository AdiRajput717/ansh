export type ProductCategory =
  | "Tool Holders"
  | "Carbide Reamers"
  | "Guide Pad Reamers"
  | "Gear Cutter Sets"
  | "End Mill Sets"
  | "Indexable Drill Sets"
  | "Precision Gauges"
  | "Custom Industrial Tool Kits";

export const PRODUCT_CATEGORIES: readonly ProductCategory[] = [
  "Tool Holders",
  "Carbide Reamers",
  "Guide Pad Reamers",
  "Gear Cutter Sets",
  "End Mill Sets",
  "Indexable Drill Sets",
  "Precision Gauges",
  "Custom Industrial Tool Kits",
];

export interface ProductItem {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  featured?: boolean;
  images: readonly {
    src: string;
    alt: string;
  }[];
}

export const CATALOGUE_PRODUCTS: readonly ProductItem[] = [
  {
    id: "bt-50-tool-holder",
    name: "BT-50 Tool Holder",
    category: "Tool Holders",
    featured: true,
    description:
      "BT-50 taper tool holder housed in an ANSH-P branded wooden presentation case with custom-milled foam pockets for spanner, locknut, and collet.",
    images: [
      {
        src: "/images/catalogue/bt50-tool-holder-01.jpg",
        alt: "ANSH-P BT-50 Tool Holder (JIS B 6339) in custom foam-lined wooden box with spanner and bolts",
      },
      {
        src: "/images/catalogue/bt50-tool-holder-02.jpg",
        alt: "ANSH-P BT-50 Tool Holder (DIN 69871 / ISO) with locknut and spanner",
      },
      {
        src: "/images/catalogue/bt50-tool-holder-03.jpg",
        alt: "ANSH-P BT-50 Tool Holder with collet and spanner in protective foam insert",
      },
      {
        src: "/images/catalogue/bt50-tool-holder-04.jpg",
        alt: "ANSH-P BT-50 Tool Holder (DIN / ISO Standard) in wooden case",
      },
    ],
  },
  {
    id: "carbide-reamer-sets",
    name: "Carbide Reamer Sets",
    category: "Carbide Reamers",
    featured: true,
    description:
      "Straight-flute and helical-flute carbide reamers arranged in individual CNC-cut foam channels inside branded wooden storage cases.",
    images: [
      {
        src: "/images/catalogue/carbide-reamer-01.jpg",
        alt: "3-piece straight-flute Carbide Reamer set in ANSH-P branded wooden box",
      },
      {
        src: "/images/catalogue/carbide-reamer-02.jpg",
        alt: "3-piece helical-flute Carbide Reamer set in custom foam insert",
      },
      {
        src: "/images/catalogue/carbide-reamer-03.jpg",
        alt: "3-piece straight-flute Carbide Reamer set with protective foam channels",
      },
      {
        src: "/images/catalogue/carbide-reamer-04.jpg",
        alt: "3-piece helical-flute Carbide Reamer set with ANSH-P specification plate",
      },
      {
        src: "/images/catalogue/carbide-reamer-05.jpg",
        alt: "Single heavy-duty straight-flute Carbide Reamer in wooden case",
      },
    ],
  },
  {
    id: "guide-pad-reamers",
    name: "Guide Pad Reamers",
    category: "Guide Pad Reamers",
    featured: true,
    description:
      "Precision guide pad reamers with dedicated foam compartments for spare replaceable guide pads, fasteners, and hex wrenches.",
    images: [
      {
        src: "/images/catalogue/guide-pad-reamer-01.jpg",
        alt: "Taper-shank Guide Pad Reamer with spare guide pads and yellow T-handle wrench",
      },
      {
        src: "/images/catalogue/guide-pad-reamer-02.jpg",
        alt: "Straight-shank Guide Pad Reamer with spare guide pads, bolts, and hex key",
      },
      {
        src: "/images/catalogue/guide-pad-reamer-03.jpg",
        alt: "Cylindrical-shank Guide Pad Reamer with 8 spare guide pads and blue T-handle wrench",
      },
    ],
  },
  {
    id: "precision-gauges-set",
    name: "Precision Gauges Set",
    category: "Precision Gauges",
    featured: true,
    description:
      "Complete inspection gauge kit featuring GO/NOGO ring gauges, plug gauges, gauge blocks, and dial indicators seated in contoured foam.",
    images: [
      {
        src: "/images/catalogue/precision-gauges-01.jpg",
        alt: "ANSH-P Precision Gauges Set with GO/NOGO ring gauges, plug gauges, gauge blocks, and dial indicators",
      },
    ],
  },
  {
    id: "hska100-bt50-dual-sets",
    name: "HSK-A100 & BT-50 Tool Holder Sets",
    category: "Tool Holders",
    description:
      "Matched HSK-A100 and BT-50 spindle tool holders in dedicated foam-lined wooden cases with pull studs, rings, and wrenches.",
    images: [
      {
        src: "/images/catalogue/hska100-bt50-set-01.jpg",
        alt: "HSKA-100 and BT-50 Tool Holders in side-by-side ANSH-P wooden cases",
      },
      {
        src: "/images/catalogue/hska100-bt50-set-02.jpg",
        alt: "HSKA-100 and BT-50 Tool Holders with spanners and pull stud",
      },
      {
        src: "/images/catalogue/hska100-bt50-set-03.jpg",
        alt: "HSKA-100 and BT-50 Tool Holders with T-wrench and spanner",
      },
      {
        src: "/images/catalogue/hska100-bt50-set-04.jpg",
        alt: "HSKA-100 and BT-50 Tool Holders with collet, locknut, and wrenches",
      },
    ],
  },
  {
    id: "hsk-bt-series-lineup",
    name: "HSK-A & BT Series Tool Holders",
    category: "Tool Holders",
    description:
      "Full range of HSK-A100, HSK-A63, HSK-A50, and BT-50, BT-40, BT-30 tool holders packaged in individual foam-fitted wooden boxes.",
    images: [
      {
        src: "/images/catalogue/tool-holder-series-01.jpg",
        alt: "HSK-A100, HSK-A63, and HSK-A50 DIN 69893 Tool Holders in wooden cases",
      },
      {
        src: "/images/catalogue/tool-holder-series-02.jpg",
        alt: "BT-50, BT-40, BT-30 and HSK-A100, HSK-A63, HSK-A50 Tool Holder lineup",
      },
    ],
  },
  {
    id: "gear-cutter-hob-sets",
    name: "Gear Cutter Hob Sets",
    category: "Gear Cutter Sets",
    description:
      "Multi-piece uncoated and TiN-coated gear cutter hob sets organized in individual CNC-cut foam slots for safe storage and transport.",
    images: [
      {
        src: "/images/catalogue/gear-cutter-set-01.jpg",
        alt: "6-piece Gear Cutter Set with uncoated and TiN-coated hobs in wooden box",
      },
      {
        src: "/images/catalogue/gear-cutter-set-02.jpg",
        alt: "5-piece vertical Gear Cutter Set in custom foam-lined wooden box",
      },
    ],
  },
  {
    id: "end-mill-set",
    name: "End Mill Set",
    category: "End Mill Sets",
    description:
      "4-piece graduated end mill set seated in stepped CNC-cut foam pockets inside an ANSH-P branded wooden case.",
    images: [
      {
        src: "/images/catalogue/end-mill-set-01.jpg",
        alt: "4-piece End Mill Set in ANSH-P branded wooden box with foam insert",
      },
    ],
  },
  {
    id: "milling-cutter-set",
    name: "Milling Cutter Set",
    category: "End Mill Sets",
    description:
      "Indexable face milling cutters, shell milling cutters, end mill, and hex key arranged in a custom-contoured foam insert.",
    images: [
      {
        src: "/images/catalogue/milling-cutter-set-01.jpg",
        alt: "ANSH-P Milling Cutter Set with face mills, end mill, and hex key",
      },
    ],
  },
  {
    id: "indexable-drill-set",
    name: "Indexable Drill Set",
    category: "Indexable Drill Sets",
    description:
      "4-piece indexable drill set complete with dedicated foam pockets for spare carbide inserts and hex wrench.",
    images: [
      {
        src: "/images/catalogue/indexable-drill-set-01.jpg",
        alt: "4-piece Indexable Drill Set with spare inserts and hex key in wooden case",
      },
    ],
  },
  {
    id: "vsvg-machining-tool",
    name: "VSVG Tool (Valve Seat & Valve Guide)",
    category: "Custom Industrial Tool Kits",
    description:
      "Custom VSVG valve seat and valve guide machining tool packaged with spare inserts and springs in a tailored foam-lined wooden case.",
    images: [
      {
        src: "/images/catalogue/vsvg-tool-01.jpg",
        alt: "ANSH-P VSVG Valve Seat & Valve Guide Machining Tool with spare inserts and springs",
      },
    ],
  },
  {
    id: "custom-reaming-vsvg-kits",
    name: "Custom Reaming & VSVG Tooling Kits",
    category: "Custom Industrial Tool Kits",
    description:
      "Matched multi-tool industrial sets combining Carbide Reamers, Guide Pad Reamers, and VSVG Special Tools in custom protective boxes.",
    images: [
      {
        src: "/images/catalogue/custom-tooling-kit-01.jpg",
        alt: "Carbide Reamer, Guide Pad Reamer, and VSVG Tool multi-kit showcase",
      },
      {
        src: "/images/catalogue/custom-tooling-kit-02.jpg",
        alt: "5-piece Carbide Reamer, Guide Pad Reamer, and VSVG Tool custom cases",
      },
      {
        src: "/images/catalogue/custom-tooling-kit-03.jpg",
        alt: "5-piece Carbide Reamer, Guide Pad Reamer, and VSVG Special Tool dark-lid cases",
      },
    ],
  },
  {
    id: "custom-foam-packaging-kits",
    name: "Custom Tooling & Foam Packaging Solutions",
    category: "Custom Industrial Tool Kits",
    description:
      "Branded ANSH-P wooden packing crates paired with custom-cut EPE foam trays and inserts for industrial cutting tools.",
    images: [
      {
        src: "/images/catalogue/custom-packaging-overview-01.jpg",
        alt: "ANSH-P Industries branded wooden crate, custom tool kits, and CNC-cut foam packaging solutions",
      },
    ],
  },
];
