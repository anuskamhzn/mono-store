import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  slug: string;
  size?: string;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  updateQuantity: (slug: string, size: string | undefined, quantity: number) => void;
  removeItem: (slug: string, size?: string) => void;
  clearCart: () => void;
}

const matches = (i: CartItem, slug: string, size?: string) =>
  i.slug === slug && i.size === size;

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (item) =>
        set((state) => ({
          items: state.items.some((i) => matches(i, item.slug, item.size))
            ? state.items.map((i) =>
              matches(i, item.slug, item.size)
                ? { ...i, quantity: i.quantity + item.quantity }
                : i
            )
            : [...state.items, item],
        })),
      updateQuantity: (slug, size, quantity) =>
        set((state) => ({
          items: state.items.map((i) =>
            matches(i, slug, size) ? { ...i, quantity: Math.max(1, quantity) } : i
          ),
        })),
      removeItem: (slug, size) =>
        set((state) => ({
          items: state.items.filter((i) => !matches(i, slug, size)),
        })),
      clearCart: () => set({ items: [] }),
    }),
    { name: "mono-cart", skipHydration: true }
  )
);