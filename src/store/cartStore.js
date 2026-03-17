import { create } from 'zustand';

export const useCartStore = create((set, get) => ({
  items: [],
  isCartOpen: false,

  addItem: (product, size, customization = null) => {
    const items = get().items;
    const existingIndex = items.findIndex(
      (item) => item.id === product.id && item.size === size
    );
    if (existingIndex >= 0) {
      const updated = [...items];
      updated[existingIndex].quantity += 1;
      set({ items: updated });
    } else {
      set({
        items: [
          ...items,
          { ...product, size, quantity: 1, customization },
        ],
      });
    }
  },

  removeItem: (id, size) => {
    set({ items: get().items.filter((i) => !(i.id === id && i.size === size)) });
  },

  updateQuantity: (id, size, quantity) => {
    if (quantity <= 0) {
      get().removeItem(id, size);
      return;
    }
    set({
      items: get().items.map((i) =>
        i.id === id && i.size === size ? { ...i, quantity } : i
      ),
    });
  },

  clearCart: () => set({ items: [] }),

  toggleCart: () => set({ isCartOpen: !get().isCartOpen }),

  getTotalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),

  getTotalPrice: () =>
    get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
}));
