import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { products as defaultProducts } from '../data/products';

export const useStore = create(
  persist(
    (set, get) => ({
      // ===== Товари =====
      products: defaultProducts,

      addProduct: (product) => {
        const id = Math.max(0, ...get().products.map((p) => p.id)) + 1;
        set({ products: [...get().products, { ...product, id }] });
        return id;
      },
      updateProduct: (id, updates) => {
        set({
          products: get().products.map((p) =>
            p.id === id ? { ...p, ...updates } : p
          ),
        });
      },
      deleteProduct: (id) => {
        set({ products: get().products.filter((p) => p.id !== id) });
      },

      // ===== Фільтри =====
      search: '',
      category: 'Усі',
      goal: 'Усі',
      sortBy: 'popular',
      priceRange: [0, 3000],

      setSearch: (v) => set({ search: v }),
      setCategory: (v) => set({ category: v }),
      setGoal: (v) => set({ goal: v }),
      setSortBy: (v) => set({ sortBy: v }),
      setPriceRange: (v) => set({ priceRange: v }),
      resetFilters: () => set({
        search: '',
        category: 'Усі',
        goal: 'Усі',
        sortBy: 'popular',
        priceRange: [0, 3000],
      }),

      // ===== Кошик =====
      cart: [],
      cartOpen: false,
      setCartOpen: (v) => set({ cartOpen: v }),

      addToCart: (id) => {
        const cart = get().cart;
        const existing = cart.find((i) => i.id === id);
        if (existing) {
          set({ cart: cart.map((i) => i.id === id ? { ...i, qty: i.qty + 1 } : i) });
        } else {
          set({ cart: [...cart, { id, qty: 1 }] });
        }
      },
      removeFromCart: (id) => set({ cart: get().cart.filter((i) => i.id !== id) }),
      updateQty: (id, qty) => {
        if (qty <= 0) { get().removeFromCart(id); return; }
        set({ cart: get().cart.map((i) => i.id === id ? { ...i, qty } : i) });
      },
      clearCart: () => set({ cart: [] }),

      // ===== Модалка деталей =====
      selectedProduct: null,
      setSelectedProduct: (p) => set({ selectedProduct: p }),

      // ===== Замовлення (admin) =====
      orders: [],

      addOrder: (order) => {
        const id = Math.floor(100000 + Math.random() * 900000);
        const newOrder = {
          id,
          createdAt: new Date().toISOString(),
          status: 'new', // new | processing | done | cancelled
          ...order,
        };
        set({ orders: [newOrder, ...get().orders] });
        return id;
      },
      updateOrderStatus: (id, status) => {
        set({ orders: get().orders.map((o) => o.id === id ? { ...o, status } : o) });
      },
      deleteOrder: (id) => {
        set({ orders: get().orders.filter((o) => o.id !== id) });
      },
    }),
    {
      name: 'pump-storage',
      partialize: (state) => ({
        cart: state.cart,
        orders: state.orders,
        products: state.products,
      }),
    }
  )
);