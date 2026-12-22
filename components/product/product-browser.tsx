"use client";

import { useState } from "react";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { categories, priceRanges, sortOptions } from "@/lib/constants";
import { products } from "@/data/products";

interface ProductBrowserProps {
  fixedCategory?: string;
  initialSort?: string;
}

const selectClass = "h-11 border border-neutral-300 bg-white px-3 text-sm";

export function ProductBrowser({
  fixedCategory,
  initialSort = "featured",
}: ProductBrowserProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [price, setPrice] = useState("all");
  const [sort, setSort] = useState(initialSort);

  const activeCategory = fixedCategory ?? category;
  const range = priceRanges.find((r) => r.value === price) ?? priceRanges[0];

  const results = products
    .filter(
      (p) =>
        (activeCategory === "all" || p.category === activeCategory) &&
        p.name.toLowerCase().includes(query.trim().toLowerCase()) &&
        p.price >= range.min &&
        p.price <= range.max
    )
    .sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "new") return Number(!!b.isNew) - Number(!!a.isNew);
      return Number(!!b.isFeatured) - Number(!!a.isFeatured);
    });

  const reset = () => {
    setQuery("");
    setCategory("all");
    setPrice("all");
  };

  return (
    <>
      <div className="mb-8 flex flex-col gap-3 border-y border-neutral-200 py-4 md:flex-row">
        <Input
          type="search"
          placeholder="Search products"
          aria-label="Search products"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="md:flex-1"
        />
        {!fixedCategory && (
          <select
            aria-label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={selectClass}
          >
            <option value="all">All categories</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>{c.name}</option>
            ))}
          </select>
        )}
        <select
          aria-label="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className={selectClass}
        >
          {priceRanges.map((r) => (
            <option key={r.value} value={r.value}>{r.label}</option>
          ))}
        </select>
        <select
          aria-label="Sort by"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className={selectClass}
        >
          {sortOptions.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
      </div>

      <p className="mb-6 text-sm text-neutral-500" aria-live="polite">
        {results.length} {results.length === 1 ? "product" : "products"}
      </p>

      {results.length > 0 ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
          {results.map((p) => (
            <ProductCard
              key={p.id}
              name={p.name}
              price={p.price}
              image={p.images[0]}
              href={`/product/${p.slug}`}
            />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <p className="heading-3 mb-6">Nothing matches those filters.</p>
          <Button variant="outline" onClick={reset}>Clear filters</Button>
        </div>
      )}
    </>
  );
}