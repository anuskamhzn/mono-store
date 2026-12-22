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

const contactFields = [
  { name: "name", label: "Full name", type: "text", auto: "name" },
  { name: "email", label: "Email", type: "email", auto: "email" },
  { name: "phone", label: "Phone", type: "tel", auto: "tel" },
];

const shippingFields = [
  { name: "address", label: "Address", type: "text", auto: "street-address" },
  { name: "city", label: "City", type: "text", auto: "address-level2" },
  { name: "postcode", label: "Postal code", type: "text", auto: "postal-code" },
  { name: "country", label: "Country", type: "text", auto: "country-name" },
];

const payments = ["Cash on delivery", "Card", "Digital wallet"];

function Fields({ title, fields }: { title: string; fields: typeof contactFields }) {
  return (
    <fieldset className="space-y-4">
      <legend className="heading-3 mb-4">{title}</legend>
      {fields.map((f) => (
        <label key={f.name} className="block text-sm">
          {f.label}
          <Input name={f.name} type={f.type} autoComplete={f.auto} required className="mt-1" />
        </label>
      ))}
    </fieldset>
  );
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clearCart } = useCart();
  const [placing, setPlacing] = useState(false);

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

  if (lines.length === 0) {
    return (
      <Section>
        <Container size="sm">
          <p className="body">
            {placing ? "Placing your order…" : <>Your cart is empty. <Link href="/shop" className="underline">Browse the shop</Link></>}
          </p>
        </Container>
      </Section>
    );
  }

  return (
    <Section spacing="md">
      <Container>
        <h1 className="heading-1 mb-10">Checkout</h1>
        <form onSubmit={placeOrder} className="grid gap-12 lg:grid-cols-[1fr_380px]">
          <div className="space-y-10">
            <Fields title="Your details" fields={contactFields} />
            <Fields title="Shipping" fields={shippingFields} />

            <fieldset className="space-y-3">
              <legend className="heading-3 mb-4">Payment (demo)</legend>
              {payments.map((method, i) => (
                <label key={method} className="flex items-center gap-3 border border-neutral-300 p-4 text-sm">
                  <input type="radio" name="payment" value={method} defaultChecked={i === 0} className="accent-black" />
                  {method}
                </label>
              ))}
            </fieldset>
          </div>

          <aside className="h-fit border border-neutral-950 p-6 lg:sticky lg:top-28">
            <h2 className="heading-3 mb-6">Order summary</h2>
            <ul className="space-y-3 text-sm">
              {lines.map((l) => (
                <li key={`${l.slug}-${l.size}`} className="flex justify-between gap-4">
                  <span>{l.product.name}{l.size && ` (${l.size})`} × {l.quantity}</span>
                  <span>${(l.product.price * l.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-6 space-y-2 border-t border-neutral-200 pt-4 text-sm">
              <div className="flex justify-between"><dt>Subtotal</dt><dd>${subtotal.toFixed(2)}</dd></div>
              <div className="flex justify-between"><dt>Shipping</dt><dd>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</dd></div>
              <div className="flex justify-between text-base font-medium"><dt>Total</dt><dd>${(subtotal + shipping).toFixed(2)}</dd></div>
            </dl>
            <Button type="submit" className="mt-6 w-full">Place demo order</Button>
          </aside>
        </form>
      </Container>
    </Section>
  );
}