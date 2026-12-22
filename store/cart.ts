import { create } from "zustand";

export interface CartItem {
  slug: string;
  size?: string;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  addItem: (item: CartItem) => void;
}

export const useCart = create<CartState>((set) => ({
  items: [],
  addItem: (item) =>
    set((state) => {
      const same = (i: CartItem) => i.slug === item.slug && i.size === item.size;
      return {
        items: state.items.some(same)
          ? state.items.map((i) =>
              same(i) ? { ...i, quantity: i.quantity + item.quantity } : i
            )
          : [...state.items, item],
      };
    }),
}));