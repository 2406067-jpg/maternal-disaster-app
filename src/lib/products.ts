/* ----------------------------- Product catalog ----------------------------- */

export type Category = "Hoodie" | "T-Shirt" | "Outerwear" | "Pants" | "Bags" | "Shoes" | "Case";

export type Product = {
  id: string;
  name: string;
  category: Category;
  /** price in IDR */
  price: number;
  /** material specification */
  material: string;
  description: string;
  sizes: string[];
  tag?: string;
  /** public image paths */
  images: string[];
};

export type CartItem = {
  /** stable key = productId + size */
  key: string;
  productId: string;
  name: string;
  price: number;
  quantity: number;
  size: string;
  image: string;
  material: string;
  category: Category;
};

export const SIZES = ["S", "M", "L", "XL"] as const;
export const SHOE_SIZES = ["39", "40", "41", "42", "43", "44"] as const;

export const PRODUCTS: Product[] = [
  {
    id: "maternal-crux-parka",
    name: "Maternal Disaster — Crux Multi-Pocket Parka",
    category: "Outerwear",
    price: 549000,
    material: "Water-Repellent Taslan Nylon 320gsm, storm flap, 4 front cargo pockets",
    description: "Jaket parka teknikal hitam pekat dengan empat saku cargo depan, tudung adjustable, dan siluet boxy.",
    sizes: [...SIZES],
    tag: "Best Seller",
    images: ["/produk/maternal1.jpeg", "/produk/maternal2.jpeg"],
  },
  {
    id: "maternal-stain-work-jacket",
    name: "Maternal Disaster — Stain Collared Work Jacket",
    category: "Outerwear",
    price: 499000,
    material: "Heavyweight Cotton Twill 360gsm, YKK metal zipper, classic collar",
    description: "Work jacket berkerah klasik dengan emblem bordir di dada kiri dan potongan bersih.",
    sizes: [...SIZES],
    images: ["/produk/maternal3.jpeg", "/produk/maternal4.jpeg"],
  },
  {
    id: "maternal-vex-windbreaker",
    name: "Maternal Disaster — Vex Shell Windbreaker",
    category: "Outerwear",
    price: 479000,
    material: "Ripstop Windproof Polyester 280gsm, seam-sealed zipper, high neck",
    description: "Jaket windbreaker ringan tahan angin dengan resleting full-zip, tudung pelindung, dan logo dada.",
    sizes: [...SIZES],
    tag: "Baru",
    images: ["/produk/maternal5.jpeg"],
  },
  {
    id: "maternal-gloom-jacket",
    name: "Maternal Disaster — Gloom Heavy Jacket",
    category: "Outerwear",
    price: 599000,
    material: "Heavyweight Canvas + Quilted Lining, YKK zipper, double-stitched",
    description: "Jaket outer berat dengan konstruksi jahitan ganda untuk ketahanan pemakaian harian.",
    sizes: [...SIZES],
    tag: "Limited",
    images: ["/produk/maternal6.jpeg", "/produk/maternal7.jpeg"],
  },
  {
    id: "maternal-ash-outer",
    name: "Maternal Disaster — Ash Heavyweight Jacket",
    category: "Outerwear",
    price: 519000,
    material: "Heavyweight Cotton Canvas 340gsm, pre-shrunk, boxy fit",
    description: "Outerwear hitam monokrom dengan potongan boxy dan detail grafis minimalis khas Maternal.",
    sizes: [...SIZES],
    images: ["/produk/maternal8.jpeg"],
  },
  {
    id: "maternal-shade-hoodie",
    name: "Maternal Disaster — Shade Zip Jacket",
    category: "Outerwear",
    price: 479000,
    material: "Fleece-back French Terry 420gsm, full zip, brushed inside",
    description: "Jaket full-zip hitam pekat tahan angin dengan detail grafis minimalis.",
    sizes: [...SIZES],
    images: ["/produk/maternal9.jpeg"],
  },
  {
    id: "maternal-veil-pullover-hoodie",
    name: "Maternal Disaster — Veil Pullover Hoodie",
    category: "Hoodie",
    price: 449000,
    material: "Heavyweight Cotton Fleece 400gsm, brushed inside, kangaroo pocket",
    description: "Hoodie pullover hitam pekat dengan potongan boxy oversized dan sablon grafis monokrom di bagian dada.",
    sizes: [...SIZES],
    tag: "Best Seller",
    images: ["/produk/maternal_hoodie1.jpg"],
  },
  {
    id: "maternal-crypt-graphic-hoodie",
    name: "Maternal Disaster — Crypt Backprint Hoodie",
    category: "Hoodie",
    price: 469000,
    material: "French Terry Cotton 420gsm, double-lined hood, ribbed cuffs",
    description: "Hoodie streetwear dengan artwork tipografi gothic di bagian punggung dan konstruksi jahitan rantai.",
    sizes: [...SIZES],
    tag: "Baru",
    images: ["/produk/maternal_hoodie2.jpg"],
  },
  {
    id: "maternal-hollow-boxy-hoodie",
    name: "Maternal Disaster — Hollow Boxy Hoodie",
    category: "Hoodie",
    price: 459000,
    material: "Heavyweight Fleece 380gsm, drop-shoulder, pre-shrunk",
    description: "Hoodie harian berpotongan drop-shoulder dengan detail bordir logo minimalis dan warna hitam pekat.",
    sizes: [...SIZES],
    images: ["/produk/maternal_hoodie3.jpg"],
  },
  {
    id: "maternal-rig-cargo-pants",
    name: "Maternal Disaster — Rig Cargo Pants",
    category: "Pants",
    price: 459000,
    material: "Ripstop Cotton Twill 380gsm, multi-pocket, gusseted crotch",
    description: "Celana cargo utilitarian hitam pekat dengan saku samping besar dan potongan relaxed.",
    sizes: [...SIZES],
    tag: "Best Seller",
    images: ["/produk/maternal_pants1.jpeg"],
  },
  {
    id: "maternal-void-work-pants",
    name: "Maternal Disaster — Void Work Pants",
    category: "Pants",
    price: 429000,
    material: "Heavyweight Cotton Twill 360gsm, straight cut, YKK zipper",
    description: "Work pants berpotongan lurus dengan konstruksi bahan tebal dan tahan lama.",
    sizes: [...SIZES],
    images: ["/produk/maternal_pants2.jpg"],
  },
  {
    id: "maternal-drift-track-pants",
    name: "Maternal Disaster — Drift Nylon Track Pants",
    category: "Pants",
    price: 439000,
    material: "Crinkle Nylon Taslan 280gsm, elastic waistband, ankle toggle",
    description: "Track pants streetwear berbahan nylon ringan dengan pinggang elastis dan adjuster bawah.",
    sizes: [...SIZES],
    tag: "Baru",
    images: ["/produk/maternal_pants3.jpeg"],
  },
  {
    id: "maternal-abyss-tee",
    name: "Maternal Disaster — Abyss Wave Graphic Tee",
    category: "T-Shirt",
    price: 199000,
    material: "Heavyweight Combed Cotton 24s (240gsm), pre-shrunk, boxy fit",
    description: "Kaos hitam pekat dengan sablon plastisol monokrom ombak dan monogram khas Maternal di bagian dada.",
    sizes: [...SIZES],
    tag: "Best Seller",
    images: ["/produk/maternal_baju1.jpg"],
  },
  {
    id: "maternal-sigil-tee",
    name: "Maternal Disaster — Sigil Emblem Tee",
    category: "T-Shirt",
    price: 199000,
    material: "Heavyweight Combed Cotton 24s (240gsm), pre-shrunk, regular boxy fit",
    description: "Kaos hitam dengan grafis logo sigil putih kontras tinggi dan konstruksi jahitan rantai.",
    sizes: [...SIZES],
    tag: "Baru",
    images: ["/produk/maternal_baju2.jpeg"],
  },
  {
    id: "maternal-demonstrand-tee",
    name: "Maternal Disaster — Demonstrand Tee",
    category: "T-Shirt",
    price: 199000,
    material: "Heavyweight Combed Cotton 24s (240gsm), pre-shrunk, regular boxy fit",
    description: "Kaos hitam oversized dengan artwork monokrom eksklusif dan konstruksi jahitan rantai.",
    sizes: [...SIZES],
    tag: "Baru",
    images: ["/produk/maternal_baju3.jpg"],
  },
  {
    id: "maternal-tactical-sling-bag",
    name: "Maternal Disaster — Tactical Sling Bag",
    category: "Bags",
    price: 279000,
    material: "Cordura Nylon 1000D, YKK waterproof zipper, adjustable strap",
    description: "Tas selempang streetwear tahan air dengan kompartemen multi-saku dan emblem bordir.",
    sizes: ["One Size"],
    tag: "Best Seller",
    images: ["/produk/maternal_bags1.jpg"],
  },
  {
    id: "maternal-utility-tote-bag",
    name: "Maternal Disaster — Utility Heavyweight Tote Bag",
    category: "Bags",
    price: 229000,
    material: "Heavyweight Cotton Canvas 16oz, reinforced webbing handles, inner pocket",
    description: "Tote bag kanvas tebal hitam pekat dengan sablon grafis monokrom dan kompartemen dalam.",
    sizes: ["One Size"],
    tag: "Baru",
    images: ["/produk/maternal_bags2.jpg"],
  },
  {
    id: "maternal-modular-backpack",
    name: "Maternal Disaster — Modular Daypack",
    category: "Bags",
    price: 449000,
    material: "Ballistic Nylon 1680D, padded laptop sleeve, water-resistant coating",
    description: "Ransel harian berkapasitas besar dengan slot laptop, tali kompresi samping, dan konstruksi kokoh.",
    sizes: ["One Size"],
    images: ["/produk/maternal_bags3.jpg"],
  },
  {
    id: "maternal-vulcan-low-canvas",
    name: "Maternal Disaster — Vulcan Low Canvas",
    category: "Shoes",
    price: 499000,
    material: "Heavyweight 12oz Canvas, vulcanized rubber foxing, waffle gum outsole",
    description: "Sneakers low-top kanvas hitam dengan kontras jahitan putih dan sol karet vulkanisir berdaya cengkeram tinggi.",
    sizes: [...SHOE_SIZES],
    tag: "Best Seller",
    images: ["/produk/maternal_shoes1.jpeg"],
  },
  {
    id: "maternal-monolith-triple-black",
    name: "Maternal Disaster — Monolith Triple Black",
    category: "Shoes",
    price: 519000,
    material: "Suede & Heavy Canvas Upper, matte black foxing tape, cushioned insole",
    description: "Sneakers skate full-black monokrom dengan kombinasi panel suede dan kanvas tebal untuk pemakaian harian.",
    sizes: [...SHOE_SIZES],
    tag: "Baru",
    images: ["/produk/maternal_shoes2.jpg"],
  },
  {
    id: "maternal-ritual-authentic-low",
    name: "Maternal Disaster — Ritual Authentic Low",
    category: "Shoes",
    price: 489000,
    material: "Heavy Cotton Canvas, padded collar, high-wall white rubber sole",
    description: "Sepatu kasual klasik berpotongan rendah dengan dinding sol karet putih tebal dan konstruksi jahitan ganda.",
    sizes: [...SHOE_SIZES],
    images: ["/produk/maternal_shoes3.jpeg"],
  },
  {
    id: "maternal-sigil-case-ip13",
    name: "Maternal Disaster — Sigil Matte Case (iPhone 13)",
    category: "Case",
    price: 129000,
    material: "Shockproof Matte Polycarbonate & TPU Bumper, raised camera lip",
    description: "Casing pelindung hitam matte dengan logo sigil putih Maternal Disaster dan proteksi sudut tahan benturan.",
    sizes: ["iPhone 13"],
    images: ["/produk/maternal_case.ip13.jpeg"],
  },
  {
    id: "maternal-sigil-case-ip14",
    name: "Maternal Disaster — Sigil Matte Case (iPhone 14)",
    category: "Case",
    price: 139000,
    material: "Shockproof Matte Polycarbonate & TPU Bumper, anti-fingerprint coating",
    description: "Casing iPhone 14 bertekstur matte anti-sidik jari dengan cetakan simbol Maternal beresolusi tinggi.",
    sizes: ["iPhone 14"],
    tag: "Baru",
    images: ["/produk/maternal_case.ip14.jpg"],
  },
  {
    id: "maternal-sigil-case-ip15-pro",
    name: "Maternal Disaster — Sigil Matte Case (iPhone 15 Pro)",
    category: "Case",
    price: 149000,
    material: "Heavy-Duty Matte Polycarbonate, tactile metal-feel buttons, camera guard",
    description: "Casing pelindung presisi untuk iPhone 15 Pro dengan finishing hitam pekat dan bingkai pelindung kamera.",
    sizes: ["iPhone 15 Pro"],
    tag: "Best Seller",
    images: ["/produk/maternal_case.ip15.pro.jpg"],
  },
];

export type Filter = "All" | Category;

export const FILTERS: Filter[] = ["All", "Hoodie", "T-Shirt", "Outerwear", "Pants", "Bags", "Shoes", "Case"];

/* ------------------------------- formatting ------------------------------- */

export function formatIDR(value: number): string {
  return `Rp ${value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
}