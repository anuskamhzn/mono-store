"use client";

import Link from "next/link";
import { ProductCard } from "@/components/product/product-card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { products } from "@/data/products";
import { useWishlist } from "@/store/wishlist";

export default function WishlistPage() {
  const { slugs, toggle } = useWishlist();
  const saved = products.filter((p) => slugs.includes(p.slug));

  return (
    <Section spacing="md">
      <Container>
        <h1 className="heading-1 mb-8">Wishlist</h1>
        {saved.length === 0 ? (
          <p className="body">
            Nothing saved yet. <Link href="/shop" className="underline">Browse the shop</Link>
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
            {saved.map((p) => (
              <div key={p.slug}>
                <ProductCard name={p.name} price={p.price} image={p.images[0]} href={`/product/${p.slug}`} />
                <button type="button" className="mt-2 text-sm underline" onClick={() => toggle(p.slug)}>Remove</button>
              </div>
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}