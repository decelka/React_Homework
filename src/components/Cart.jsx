import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Checkout from './Checkout';
import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function Cart() {
  const { products, cart, cartOpen, setCartOpen, updateQty, removeFromCart, clearCart } = useStore();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const items = cart.map((c) => {
    const product = products.find((p) => p.id === c.id);
    return { ...product, qty: c.qty };
  }).filter((i) => i.id);

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full sm:w-[420px] bg-surface border-l border-white/10 z-50 flex flex-col"
          >
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-accent" />
                <h2 className="text-xl font-bold">Кошик</h2>
                <span className="text-sm text-white/40">({items.length})</span>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="w-9 h-9 rounded-full hover:bg-white/5 flex items-center justify-center transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag className="w-12 h-12 text-white/10 mb-4" />
                  <p className="text-white/40">Кошик порожній</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="flex gap-3 p-3 bg-black/40 rounded-xl"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded-lg object-cover bg-black/40"
                          onError={(e) => { e.target.src = `https://placehold.co/100x100/141414/d4ff00?text=?`; }}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="text-xs text-white/40 mb-0.5">{item.brand}</div>
                          <div className="text-sm font-semibold truncate">{item.name}</div>
                          <div className="mt-2 flex items-center justify-between">
                            <div className="flex items-center gap-2 bg-white/5 rounded-lg">
                              <button
                                onClick={() => updateQty(item.id, item.qty - 1)}
                                className="w-7 h-7 flex items-center justify-center hover:text-accent transition"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-sm font-semibold w-5 text-center">{item.qty}</span>
                              <button
                                onClick={() => updateQty(item.id, item.qty + 1)}
                                className="w-7 h-7 flex items-center justify-center hover:text-accent transition"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <div className="text-sm font-bold">{item.price * item.qty} ₴</div>
                          </div>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-white/30 hover:text-red-400 transition self-start"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-white/5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-white/60">Всього</span>
                  <span className="text-2xl font-bold">{total} ₴</span>
                </div>
                <button
                onClick={() => setCheckoutOpen(true)}
                className="w-full py-3 bg-accent text-bg font-semibold rounded-xl hover:scale-[1.02] transition"
                >
                Оформити замовлення
                </button>

                <Checkout open={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
                <button
                  onClick={clearCart}
                  className="w-full py-2 text-xs text-white/40 hover:text-red-400 transition"
                >
                  Очистити кошик
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}