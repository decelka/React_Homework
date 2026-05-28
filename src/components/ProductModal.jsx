import { AnimatePresence, motion } from 'framer-motion';
import { X, Star, ShoppingCart, Check } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function ProductModal() {
  const { selectedProduct, setSelectedProduct, addToCart } = useStore();

  return (
    <AnimatePresence>
      {selectedProduct && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedProduct(null)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-surface rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-white/10 relative"
          >
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 backdrop-blur flex items-center justify-center hover:bg-black/80 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="aspect-square md:aspect-auto bg-black/40 overflow-hidden">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = `https://placehold.co/600x600/141414/d4ff00?text=${encodeURIComponent(selectedProduct.name)}`; }}
                />
              </div>

              <div className="p-6 md:p-8 space-y-5">
                <div>
                  <div className="text-xs uppercase tracking-wider text-accent mb-2">{selectedProduct.brand}</div>
                  <h2 className="text-3xl font-bold leading-tight mb-3">{selectedProduct.name}</h2>
                  <div className="flex items-center gap-3 text-sm">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-accent text-accent" />
                      <span className="font-semibold">{selectedProduct.rating}</span>
                    </div>
                    <span className="text-white/30">•</span>
                    <span className="text-white/60">{selectedProduct.weight}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-white/5 rounded-full text-xs">{selectedProduct.category}</span>
                  <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-semibold">{selectedProduct.goal}</span>
                </div>

                <p className="text-sm text-white/70 leading-relaxed">{selectedProduct.description}</p>

                <div className="flex items-center gap-2 text-sm">
                  {selectedProduct.inStock ? (
                    <>
                      <Check className="w-4 h-4 text-green-400" />
                      <span className="text-green-400">В наявності</span>
                    </>
                  ) : (
                    <span className="text-red-400">Немає в наявності</span>
                  )}
                </div>

                <div className="pt-4 border-t border-white/5 flex items-end justify-between gap-4">
                  <div>
                    <div className="text-xs text-white/40 mb-1">Ціна</div>
                    <div className="text-3xl font-bold">{selectedProduct.price} ₴</div>
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    disabled={!selectedProduct.inStock}
                    onClick={() => {
                      addToCart(selectedProduct.id);
                      setSelectedProduct(null);
                    }}
                    className="flex items-center gap-2 px-6 py-3 bg-accent text-bg font-semibold rounded-xl hover:scale-105 transition disabled:opacity-30 disabled:hover:scale-100 disabled:cursor-not-allowed"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    У кошик
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}