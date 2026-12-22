"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";
import { Section } from "@/components/ui/section";
import { products } from "@/data/products";
import { useCart } from "@/store/cart";
import { useHydrated } from "@/lib/use-hydrated";

const contactFields = [
  { name: "name", label: "Full name", type: "text", auto: "name", wide: true },
  { name: "email", label: "Email", type: "email", auto: "email" },
  { name: "phone", label: "Phone", type: "tel", auto: "tel" },
];

const shippingFields = [
  { name: "address", label: "Address", type: "text", auto: "street-address", wide: true },
  { name: "city", label: "City", type: "text", auto: "address-level2" },
  { name: "postcode", label: "Postal code", type: "text", auto: "postal-code" },
  { name: "country", label: "Country", type: "text", auto: "country-name" },
];

const payments = ["Cash on delivery", "Card", "Digital wallet"];

function Fields({ title, fields }: { title: string; fields: { name: string; label: string; type: string; auto: string; wide?: boolean }[] }) {
  return (
    <fieldset>
      <legend className="heading-3 mb-5">{title}</legend>
      <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
        {fields.map((f) => (
          <label key={f.name} className={`block text-sm text-neutral-600 ${f.wide ? "sm:col-span-2" : ""}`}>
            {f.label}
            <Input name={f.name} type={f.type} autoComplete={f.auto} required className="mt-2 h-12 w-full text-neutral-950" />
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clearCart } = useCart();
  const [placing, setPlacing] = useState(false);
  const hydrated = useHydrated(useCart);

  const lines = items.flatMap((item) => {
    const product = products.find((p) => p.slug === item.slug);
    return product ? [{ ...item, product }] : [];
  });
  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0);
  const shipping = subtotal > 150 ? 0 : 10;

  const placeOrder = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPlacing(true);
    clearCart();
    router.push("/order-success");
  };

  if (!hydrated) return <p className="body py-24 text-center text-neutral-500">Loading…</p>;

  if (lines.length === 0) {
    return (
      <Section>
        <Container size="sm">
          <div className="flex flex-col items-center gap-6 py-24 text-center">
            <p className="text-xl">{placing ? "Placing your order…" : "Your cart is empty."}</p>
            {!placing && (
              <Link href="/shop" className="inline-flex h-12 items-center bg-neutral-950 px-8 text-sm text-white transition-colors hover:bg-neutral-700">
                Browse the shop
              </Link>
            )}
          </div>
        </Container>
      </Section>
    );
  }

  return (
    <Section spacing="md">
      <Container>
        <header className="mb-10 flex items-baseline justify-between border-b border-neutral-950 pb-5">
          <h1 className="heading-1">Checkout</h1>
          <Link href="/cart" className="text-sm underline underline-offset-4">Back to cart</Link>
        </header>

        <form onSubmit={placeOrder} className="grid gap-12 lg:grid-cols-[1fr_24rem] lg:gap-16">
          <div className="divide-y divide-neutral-200 [&>*+*]:pt-10 [&>*]:pb-10">
            <Fields title="Your details" fields={contactFields} />
            <Fields title="Shipping" fields={shippingFields} />

            <fieldset>
              <legend className="heading-3 mb-5">Payment (demo)</legend>
              <div className="space-y-3">
                {payments.map((method, i) => (
                  <label key={method} className="flex cursor-pointer items-center gap-3 border border-neutral-300 p-4 text-sm transition-colors hover:border-neutral-500 has-[:checked]:border-neutral-950 has-[:checked]:bg-neutral-100">
                    <input type="radio" name="payment" value={method} defaultChecked={i === 0} className="h-4 w-4 accent-black" />
                    {method}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          <aside className="h-fit bg-neutral-100 p-6 lg:sticky lg:top-28">
            <h2 className="heading-3 mb-6">Order summary</h2>
            <ul className="space-y-4 text-sm">
              {lines.map((l) => (
                <li key={`${l.slug}-${l.size}`} className="flex gap-4">
                  <img src={l.product.images[0]} alt="" className="h-20 w-[60px] shrink-0 bg-white object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="font-medium">{l.product.name}</p>
                    <p className="mt-1 text-neutral-500">{l.size && `Size ${l.size}, `}Qty {l.quantity}</p>
                  </div>
                  <span className="tabular-nums">${(l.product.price * l.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-6 space-y-3 border-t border-neutral-300 pt-5 text-sm tabular-nums">
              <div className="flex justify-between"><dt>Subtotal</dt><dd>${subtotal.toFixed(2)}</dd></div>
              <div className="flex justify-between"><dt>Shipping</dt><dd>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</dd></div>
              <div className="flex items-baseline justify-between border-t border-neutral-300 pt-4 text-base font-medium">
                <dt>Total</dt><dd className="text-2xl">${(subtotal + shipping).toFixed(2)}</dd>
              </div>
            </dl>
            {shipping > 0 && <p className="mt-3 text-sm text-neutral-500">Free shipping on orders over $150.</p>}
            <Button type="submit" className="mt-6 h-12 w-full">Place demo order</Button>
          </aside>
        </form>
      </Container>
    </Section>
  );
}