import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, CartStore } from '../types/cart.types';

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      restaurantId: null,
      restaurantName: null,

      addItem: (newItemData) => {
        const { items, restaurantId } = get();

        // If items from another restaurant exist, ask or reset
        if (restaurantId && restaurantId !== newItemData.restaurantId && items.length > 0) {
          const confirmClear = typeof window !== 'undefined'
            ? window.confirm("Adding items from a new restaurant will clear your existing cart. Continue?")
            : true;
          if (!confirmClear) return;
          
          const newId = `${newItemData.menuItemId}-${Date.now()}`;
          set({
            items: [{ ...newItemData, id: newId }],
            restaurantId: newItemData.restaurantId,
            restaurantName: newItemData.restaurantName,
          });
          return;
        }

        const existingIndex = items.findIndex(
          (i) => i.menuItemId === newItemData.menuItemId && 
            JSON.stringify(i.selectedOptions || []) === JSON.stringify(newItemData.selectedOptions || [])
        );

        if (existingIndex > -1) {
          const updated = [...items];
          updated[existingIndex].quantity += newItemData.quantity;
          set({ items: updated });
        } else {
          const newId = `${newItemData.menuItemId}-${Date.now()}`;
          set({
            items: [...items, { ...newItemData, id: newId }],
            restaurantId: newItemData.restaurantId,
            restaurantName: newItemData.restaurantName,
          });
        }
      },

      removeItem: (id) => {
        const updated = get().items.filter((item) => item.id !== id);
        set({
          items: updated,
          restaurantId: updated.length === 0 ? null : get().restaurantId,
          restaurantName: updated.length === 0 ? null : get().restaurantName,
        });
      },

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }
        const updated = get().items.map((item) =>
          item.id === id ? { ...item, quantity } : item
        );
        set({ items: updated });
      },

      clearCart: () => {
        set({ items: [], restaurantId: null, restaurantName: null });
      },

      getSubtotal: () => {
        return get().items.reduce((sum, item) => {
          const optionsPrice = (item.selectedOptions || []).reduce((optSum, opt) => optSum + opt.price, 0);
          return sum + (item.price + optionsPrice) * item.quantity;
        }, 0);
      },

      getDeliveryFee: () => {
        const subtotal = get().getSubtotal();
        if (subtotal === 0) return 0;
        return subtotal > 35 ? 0 : 2.99;
      },

      getTax: () => {
        return Math.round(get().getSubtotal() * 0.08 * 100) / 100;
      },

      getTotal: () => {
        const subtotal = get().getSubtotal();
        if (subtotal === 0) return 0;
        return Math.round((subtotal + get().getDeliveryFee() + get().getTax()) * 100) / 100;
      },

      getItemCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0);
      },
    }),
    {
      name: 'smart-eats-cart',
    }
  )
);
