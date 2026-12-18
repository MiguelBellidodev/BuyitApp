import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartItemType } from "@/types";
import { generateCartItemKey } from "./utils";

interface CartStore {
  items: CartItemType[];
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  addItem: (
    item: Omit<CartItemType, "itemKey">
  ) => void;
  updateQuantity: (itemKey: string, delta: number) => void;
  removeItem: (itemKey: string) => void;
  clearCart: () => void;
  getSubtotal: () => number;
  getTotalItems: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      setIsOpen: (isOpen) => set({ isOpen }),

      addItem: (item) => {
        const itemKey = generateCartItemKey(
          item.productId,
          item.selectedVariants,
          item.observations
        );

        set((state) => {
          const existingIndex = state.items.findIndex((i) => i.itemKey === itemKey);
          if (existingIndex > -1) {
            const updated = [...state.items];
            updated[existingIndex].quantity += item.quantity;
            return { items: updated, isOpen: true };
          }
          return {
            items: [...state.items, { ...item, itemKey }],
            isOpen: true,
          };
        });
      },

      updateQuantity: (itemKey, delta) => {
        set((state) => {
          const updated = state.items
            .map((item) => {
              if (item.itemKey === itemKey) {
                const newQty = item.quantity + delta;
                return newQty > 0 ? { ...item, quantity: newQty } : null;
              }
              return item;
            })
            .filter(Boolean) as CartItemType[];
          return { items: updated };
        });
      },

      removeItem: (itemKey) => {
        set((state) => ({
          items: state.items.filter((i) => i.itemKey !== itemKey),
        }));
      },

      clearCart: () => set({ items: [] }),

      getSubtotal: () => {
        return get().items.reduce((acc, item) => acc + item.price * item.quantity, 0);
      },

      getTotalItems: () => {
        return get().items.reduce((acc, item) => acc + item.quantity, 0);
      },
    }),
    {
      name: "buyit_cart_storage",
    }
  )
);
