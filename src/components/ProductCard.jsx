import { motion } from 'framer-motion';
import { Plus, Star } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function ProductCard({ product }) {
  const { addToCart, setSelectedProduct } = useStore();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -4 }}
      onClick={() => setSelectedProduct(product)}
      className="group relative bg-surface rounded-2xl overflow-hidden border border-white/5 hover:border-accent/30 cursor-pointer transition-colors"
    >
      {/* Бейдж out of stock */}
      {!product.inStock && (
        <div className="absolute top-3 left-3 z-10 px-2 py-1 bg-red-500/90 text-white text-[10px] font-bold uppercase tracking-wider rounded">
          Немає
        </div>
      )}

      {/* Картинка */}
      <div className="aspect-square overflow-hidden bg-black/40">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => { e.target.src = `https://placehold.co/600x600/141414/d4ff00?text=${encodeURIComponent(product.name)}`; }}
        />
      </div>

      {/* Інфо */}
      <div className="p-4 space-y-2">
        <div className="flex items-center justify-between text-xs text-white/40">
          <span>{product.brand}</span>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 fill-accent text-accent" />
            <span>{product.rating}</span>
          </div>
        </div>

        <h3 className="font-semibold leading-tight group-hover:text-accent transition-colors">
          {product.name}
        </h3>

        <div className="flex items-center gap-2 text-xs">
          <span className="px-2 py-0.5 bg-white/5 rounded text-white/60">{product.category}</span>
          <span className="text-white/40">{product.weight}</span>
        </div>

        <div className="flex items-end justify-between pt-2">
          <div>
            <div className="text-xs text-white/40">Ціна</div>
            <div className="text-xl font-bold">{product.price} ₴</div>
          </div>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              if (product.inStock) addToCart(product.id);
            }}
            disabled={!product.inStock}
            className="w-10 h-10 rounded-full bg-accent text-bg flex items-center justify-center hover:scale-110 transition disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            <Plus className="w-5 h-5" strokeWidth={2.5} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}