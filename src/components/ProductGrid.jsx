import { useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PackageX } from 'lucide-react';
import { useStore } from '../store/useStore';
import ProductCard from './ProductCard';

export default function ProductGrid() {
  const { products, search, category, goal, sortBy, priceRange } = useStore();

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (search && !p.name.toLowerCase().includes(search.toLowerCase()) &&
          !p.brand.toLowerCase().includes(search.toLowerCase())) return false;
      if (category !== 'Усі' && p.category !== category) return false;
      if (goal !== 'Усі' && p.goal !== goal) return false;
      if (p.price > priceRange[1]) return false;
      return true;
    });

    if (sortBy === 'priceAsc') list.sort((a, b) => a.price - b.price);
    else if (sortBy === 'priceDesc') list.sort((a, b) => b.price - a.price);
    else list.sort((a, b) => b.rating - a.rating);

    return list;
  }, [products, search, category, goal, sortBy, priceRange]);

  return (
    <div className="flex-1">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">
          Каталог <span className="text-white/30 font-normal text-base ml-2">{filtered.length} товарів</span>
        </h2>
      </div>

      {filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-24 text-center"
        >
          <PackageX className="w-12 h-12 text-white/20 mb-4" />
          <h3 className="text-lg font-semibold mb-1">Нічого не знайдено</h3>
          <p className="text-sm text-white/40">Спробуй змінити фільтри або пошуковий запит</p>
        </motion.div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}