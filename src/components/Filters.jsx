import { categories, goals } from '../data/products';
import { useStore } from '../store/useStore';
import { SlidersHorizontal, X } from 'lucide-react';

export default function Filters() {
  const {
    category, setCategory,
    goal, setGoal,
    sortBy, setSortBy,
    priceRange, setPriceRange,
    resetFilters,
  } = useStore();

  return (
    <aside className="w-full lg:w-64 shrink-0">
      <div className="lg:sticky lg:top-24 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-accent" />
            <h3 className="font-semibold">Фільтри</h3>
          </div>
          <button
            onClick={resetFilters}
            className="text-xs text-white/40 hover:text-accent flex items-center gap-1 transition"
          >
            <X className="w-3 h-3" /> скинути
          </button>
        </div>

        {/* Категорія */}
        <div>
          <label className="text-xs uppercase tracking-wider text-white/40 mb-2 block">Категорія</label>
          <div className="space-y-1">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition ${
                  category === c
                    ? 'bg-accent text-bg font-semibold'
                    : 'text-white/70 hover:bg-surface'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Призначення */}
        <div>
          <label className="text-xs uppercase tracking-wider text-white/40 mb-2 block">Призначення</label>
          <div className="flex flex-wrap gap-1.5">
            {goals.map((g) => (
              <button
                key={g}
                onClick={() => setGoal(g)}
                className={`px-3 py-1.5 rounded-full text-xs transition ${
                  goal === g
                    ? 'bg-accent text-bg font-semibold'
                    : 'bg-surface text-white/70 hover:bg-white/10'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Ціна */}
        <div>
          <label className="text-xs uppercase tracking-wider text-white/40 mb-2 block">
            Ціна: до {priceRange[1]} ₴
          </label>
          <input
            type="range"
            min="0"
            max="3000"
            step="50"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([0, Number(e.target.value)])}
            className="w-full accent-accent"
          />
        </div>

        {/* Сортування */}
        <div>
          <label className="text-xs uppercase tracking-wider text-white/40 mb-2 block">Сортування</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full bg-surface border border-white/5 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent/50"
          >
            <option value="popular">За рейтингом</option>
            <option value="priceAsc">Ціна: спочатку дешеві</option>
            <option value="priceDesc">Ціна: спочатку дорогі</option>
          </select>
        </div>
      </div>
    </aside>
  );
}