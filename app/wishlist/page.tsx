"use client";

import Link from "next/link";
import { ProductCard } from "@/components/product/product-card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { products } from "@/data/products";
import { useWishlist } from "@/store/wishlist";
import { useHydrated } from "@/lib/use-hydrated";

export default function WishlistPage() {
  const { slugs, toggle } = useWishlist();
  const hydrated = useHydrated(useWishlist);
  const saved = products.filter((p) => slugs.includes(p.slug));

  if (!hydrated) return <p className="body py-24 text-center text-neutral-500">Loading…</p>;

  return (
    <Section spacing="md">
      <Container>
        <header className="mb-10 flex items-baseline justify-between border-b border-neutral-950 pb-5">
          <h1 className="heading-1">Wishlist</h1>
          {saved.length > 0 && (
            <p className="text-sm tabular-nums text-neutral-500">
              {saved.length} saved
            </p>
          )}
        </header>

        {saved.length === 0 ? (
          <div className="flex flex-col items-center gap-6 py-24 text-center">
            <p className="text-xl">Nothing saved yet.</p>
            <Link
              href="/shop"
              className="inline-flex h-12 items-center bg-neutral-950 px-8 text-sm text-white transition-colors hover:bg-neutral-700"
            >
              Browse the shop
            </Link>
          </div>
        ) : (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
            {saved.map((p) => (
              <li key={p.slug} className="relative">
                <ProductCard name={p.name} price={p.price} image={p.images[0]} href={`/product/${p.slug}`} />
                <button
                  type="button"
                  aria-label={`Remove ${p.name} from wishlist`}
                  className="absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-neutral-950 transition-colors hover:bg-neutral-950 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
                  onClick={() => toggle(p.slug)}
                >
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M3 3l10 10M13 3L3 13" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </Section>
  );
}