"use client";

import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { products } from "@/data/products";
import { useCart } from "@/store/cart";
import { useHydrated } from "@/lib/use-hydrated";

const button =
  "inline-flex h-12 items-center justify-center bg-neutral-950 px-8 text-sm text-white transition-colors hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950";
const step =
  "h-9 w-9 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950";

export default function CartPage() {
  const { items, updateQuantity, removeItem } = useCart();
  const hydrated = useHydrated(useCart);

  const lines = items.flatMap((item) => {
    const product = products.find((p) => p.slug === item.slug);
    return product ? [{ ...item, product }] : [];
  });
  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0);
  const count = lines.reduce((sum, l) => sum + l.quantity, 0);

  if (!hydrated) return <p className="body py-24 text-center text-neutral-500">Loading…</p>;

  return (
    <Section spacing="md">
      <Container>
        <header className="mb-10 flex items-baseline justify-between border-b border-neutral-950 pb-5">
          <h1 className="heading-1">Cart</h1>
          {count > 0 && (
            <p className="text-sm tabular-nums text-neutral-500">
              {count} {count === 1 ? "item" : "items"}
            </p>
          )}
        </header>

        {lines.length === 0 ? (
          <div className="flex flex-col items-center gap-6 py-24 text-center">
            <p className="text-xl">Your cart is empty.</p>
            <Link href="/shop" className={button}>Browse the shop</Link>
          </div>
        ) : (
          <div className="grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
            <ul className="divide-y divide-neutral-200">
              {lines.map((l) => (
                <li key={`${l.slug}-${l.size}`} className="flex gap-5 py-8 first:pt-0 sm:gap-8">
                  <Link href={`/product/${l.slug}`} className="shrink-0 bg-neutral-100">
                    <img src={l.product.images[0]} alt={l.product.name} className="aspect-[3/4] w-24 object-cover sm:w-36" />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">
                    <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
                      <div>
                        <Link href={`/product/${l.slug}`} className="text-base font-medium underline-offset-4 hover:underline">
                          {l.product.name}
                        </Link>
                        {l.size && <p className="mt-1 text-sm text-neutral-500">Size {l.size}</p>}
                      </div>
                      <p className="text-base tabular-nums">${(l.product.price * l.quantity).toFixed(2)}</p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
                      <div className="inline-flex items-center border border-neutral-300">
                        <button type="button" aria-label={`Decrease quantity of ${l.product.name}`} className={step} onClick={() => updateQuantity(l.slug, l.size, l.quantity - 1)}>−</button>
                        <span className="w-8 text-center tabular-nums">{l.quantity}</span>
                        <button type="button" aria-label={`Increase quantity of ${l.product.name}`} className={step} onClick={() => updateQuantity(l.slug, l.size, l.quantity + 1)}>+</button>
                      </div>
                      <button type="button" className="text-neutral-500 underline underline-offset-4 hover:text-neutral-950" onClick={() => removeItem(l.slug, l.size)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <aside className="h-fit bg-neutral-100 p-6 lg:sticky lg:top-24">
              <h2 className="text-base font-medium">Order summary</h2>
              <div className="mt-6 flex items-baseline justify-between border-t border-neutral-300 pt-5">
                <span className="text-sm">Subtotal</span>
                <span className="text-2xl tabular-nums">${subtotal.toFixed(2)}</span>
              </div>
              <Link href="/checkout" className={`${button} mt-6 w-full`}>Go to checkout</Link>
              <Link href="/shop" className="mt-4 block text-center text-sm underline underline-offset-4">
                Continue shopping
              </Link>
            </aside>
          </div>
        )}
      </Container>
    </Section>
  );
}