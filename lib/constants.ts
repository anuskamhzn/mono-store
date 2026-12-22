export const categories = [
  { name: "Clothing", slug: "clothing" },
  { name: "Bags", slug: "bags" },
  { name: "Accessories", slug: "accessories" },
];

export const sortOptions = [
  { label: "Featured", value: "featured" },
  { label: "Newest", value: "new" },
  { label: "Price: low to high", value: "price-asc" },
  { label: "Price: high to low", value: "price-desc" },
];

export const priceRanges = [
  { label: "Any price", value: "all", min: 0, max: Infinity },
  { label: "Under $100", value: "under-100", min: 0, max: 99.99 },
  { label: "$100 to $200", value: "100-200", min: 100, max: 200 },
  { label: "Over $200", value: "over-200", min: 200.01, max: Infinity },
];