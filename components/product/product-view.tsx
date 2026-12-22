"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/store/cart";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";
import { useWishlist } from "@/store/wishlist";
import { useUi } from "@/store/ui";
import { Heart, ShoppingBag } from "lucide-react";

export function ProductView({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const [size, setSize] = useState<string>();
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const addItem = useCart((s) => s.addItem);
  const saved = useWishlist((s) => s.slugs.includes(product.slug));
  const toggle = useWishlist((s) => s.toggle);
  const setCartOpen = useUi((s) => s.setCartOpen);

  // Three grey frames until you add real photos
  const gallery = product.images.length ? product.images : ["", "", ""];

  const addToCart = () => {
    if (product.sizes && !size) {
      setMessage("Choose a size first.");
      return;
    }
    addItem({ slug: product.slug, size, quantity });
    setMessage("Added to cart.");
    setCartOpen(true);
  };

  return (
    <div className="grid gap-10 md:grid-cols-2">
      <div>
        <div className="aspect-[3/4] bg-neutral-100">
          {gallery[active] && (
            <img src={gallery[active]} alt={product.name} className="h-full w-full object-cover" />
          )}
        </div>
        <div className="mt-3 grid grid-cols-4 gap-3">
          {gallery.map((src, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show image ${i + 1}`}
              aria-pressed={active === i}
              className={cn("aspect-square border bg-neutral-100", active === i ? "border-neutral-950" : "border-transparent")}
            >
              {src && <img src={src} alt="" className="h-full w-full object-cover" />}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h1 className="heading-1">{product.name}</h1>
        <p className="mt-4 text-xl">${product.price.toFixed(2)}</p>
        <p className="body mt-6 max-w-md">{product.description}</p>

        {product.sizes && (
          <div className="mt-8">
            <p className="mb-3 text-sm">Size</p>
            <div className="flex gap-2">
              {product.sizes.map((s) => (
                <Button
                  key={s}
                  variant={size === s ? "primary" : "outline"}
                  aria-pressed={size === s}
                  onClick={() => {
                    setSize(s);
                    setMessage("");
                  }}
                >
                  {s}
                </Button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 max-w-md space-y-3">
          <div className="flex gap-3">
            <div className="flex h-12 shrink-0 items-center border border-neutral-300">
              <button
                type="button"
                className="h-full w-11 hover:bg-neutral-100 disabled:opacity-30"
                aria-label="Decrease quantity"
                disabled={quantity === 1}
                onClick={() => setQuantity((q) => q - 1)}
              >
                −
              </button>
              <span className="w-8 text-center text-sm tabular-nums">{quantity}</span>
              <button
                type="button"
                className="h-full w-11 hover:bg-neutral-100"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => q + 1)}
              >
                +
              </button>
            </div>

            <Button className="h-12 flex-1 gap-2 whitespace-nowrap" onClick={addToCart}>
              <ShoppingBag className="h-4 w-4" />
              Add to cart · ${(product.price * quantity).toFixed(2)}
            </Button>
          </div>

          <Button
            variant="outline"
            className="h-12 w-full gap-2"
            aria-pressed={saved}
            onClick={() => toggle(product.slug)}
          >
            <Heart className={cn("h-4 w-4", saved && "fill-current")} />
            {saved ? "Saved to wishlist" : "Save to wishlist"}
          </Button>

          <p className="min-h-5 text-sm text-neutral-600" role="status">{message}</p>
        </div>

        <p className="mt-3 text-sm text-neutral-600" role="status">{message}</p>
      </div>
    </div>
  );
}