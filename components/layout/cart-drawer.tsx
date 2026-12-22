"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { products } from "@/data/products";
import { useCart } from "@/store/cart";
import { useUi } from "@/store/ui";

export function CartDrawer() {
  const { cartOpen, setCartOpen } = useUi();
  const items = useCart((s) => s.items);
  const close = () => setCartOpen(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setCartOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setCartOpen]);

  const lines = items.flatMap((item) => {
    const product = products.find((p) => p.slug === item.slug);
    return product ? [{ ...item, product }] : [];
  });
  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0);

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            key="overlay"
            className="fixed inset-0 z-[60] bg-black/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
          <motion.aside
            key="panel"
            role="dialog"
            aria-label="Cart"
            className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-sm flex-col bg-white p-6"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <div className="flex items-center justify-between">
              <h2 className="heading-3">Cart</h2>
              <button type="button" onClick={close} aria-label="Close cart" autoFocus>
                <X className="h-5 w-5" />
              </button>
            </div>

            <ul className="mt-6 flex-1 space-y-4 overflow-y-auto text-sm">
              {lines.length === 0 && <li className="text-neutral-500">Your cart is empty.</li>}
              {lines.map((l) => (
                <li key={`${l.slug}-${l.size}`} className="flex justify-between gap-4">
                  <span>{l.product.name}{l.size && ` (${l.size})`} × {l.quantity}</span>
                  <span>${(l.product.price * l.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>

            <div className="space-y-3 border-t border-neutral-200 pt-4">
              <p className="flex justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></p>
              <Link href="/cart" onClick={close} className="block bg-neutral-950 py-3 text-center text-sm text-white">
                View cart
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}