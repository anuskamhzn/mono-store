"use client";

import { useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";
import { products } from "@/data/products";

export function SearchPanel({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const results = term
    ? products.filter((p) => p.name.toLowerCase().includes(term))
    : [];

  return (
    <div
      className="absolute inset-x-0 top-full border-b border-neutral-200 bg-white py-4"
      onKeyDown={(e) => e.key === "Escape" && onClose()}
    >
      <Container>
        <Input
          type="search"
          placeholder="Search products"
          aria-label="Search products"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {term && (
          <ul className="mt-3 max-h-72 overflow-y-auto">
            {results.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/product/${p.slug}`}
                  onClick={onClose}
                  className="flex justify-between py-3 text-sm hover:underline"
                >
                  <span>{p.name}</span>
                  <span className="text-neutral-500">${p.price.toFixed(2)}</span>
                </Link>
              </li>
            ))}
            {results.length === 0 && (
              <li className="py-3 text-sm text-neutral-500">No products found.</li>
            )}
          </ul>
        )}
      </Container>
    </div>
  );
}