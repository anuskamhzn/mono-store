import type { Product } from "@/types";

const make = (
  id: string,
  name: string,
  slug: string,
  price: number,
  category: string,
  flags: Partial<Product> = {}
): Product => ({
  id, name, slug, price, category,
  description: "",
  images: [`/products/${slug}.jpeg`],
  ...flags,
});

export const products: Product[] = [
  make("1", "Linen Shirt", "linen-shirt", 89, "clothing", { isFeatured: true }),
  make("2", "Wool Coat", "wool-coat", 240, "clothing", { isFeatured: true }),
  make("3", "Leather Satchel", "leather-satchel", 180, "bags", { isFeatured: true }),
  make("4", "Silk Scarf", "silk-scarf", 65, "accessories", { isFeatured: true }),
  make("5", "Canvas Tote", "canvas-tote", 55, "bags", { isNew: true }),
  make("6", "Pleated Trousers", "pleated-trousers", 120, "clothing", { isNew: true }),
  make("7", "Round Frames", "round-frames", 95, "accessories", { isNew: true }),
  make("8", "Ribbed Knit", "ribbed-knit", 110, "clothing", { isNew: true }),
];