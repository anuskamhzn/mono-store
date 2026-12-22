"use client";

import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { products } from "@/data/products";
import { useCart } from "@/store/cart";

export default function CartPage() {
  const { items, updateQuantity, removeItem } = useCart();

  const lines = items.flatMap((item) => {
    const product = products.find((p) => p.slug === item.slug);
    return product ? [{ ...item, product }] : [];
  });
  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0);

  return (
    <Section spacing="md">
      <Container size="md">
        <h1 className="heading-1 mb-8">Cart</h1>

        {lines.length === 0 ? (
          <p className="body">
            Your cart is empty. <Link href="/shop" className="underline">Browse the shop</Link>
          </p>
        ) : (
          <>
            <ul className="border-t border-neutral-200">
              {lines.map((l) => (
                <li key={`${l.slug}-${l.size}`} className="flex gap-4 border-b border-neutral-200 py-6">
                  <div className="h-28 w-20 shrink-0 bg-neutral-100" />
                  <div className="flex-1">
                    <Link href={`/product/${l.slug}`} className="text-sm font-medium">{l.product.name}</Link>
                    {l.size && <p className="text-sm text-neutral-500">Size {l.size}</p>}
                    <div className="mt-3 flex items-center gap-3 text-sm">
                      <button type="button" aria-label="Decrease quantity" className="h-8 w-8 border" onClick={() => updateQuantity(l.slug, l.size, l.quantity - 1)}>−</button>
                      <span>{l.quantity}</span>
                      <button type="button" aria-label="Increase quantity" className="h-8 w-8 border" onClick={() => updateQuantity(l.slug, l.size, l.quantity + 1)}>+</button>
                      <button type="button" className="ml-3 underline" onClick={() => removeItem(l.slug, l.size)}>Remove</button>
                    </div>
                  </div>
                  <p className="text-sm">${(l.product.price * l.quantity).toFixed(2)}</p>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col items-end gap-4">
              <p className="text-lg">Subtotal: ${subtotal.toFixed(2)}</p>
              <Link href="/checkout" className="inline-flex h-11 items-center bg-neutral-950 px-8 text-sm text-white">
                Go to checkout
              </Link>
            </div>
          </>
        )}
      </Container>
    </Section>
  );
}