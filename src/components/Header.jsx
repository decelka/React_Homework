import { ShoppingCart, Search, Dumbbell } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function Header() {
  const { search, setSearch, cart, setCartOpen } = useStore();
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <header className="sticky top-0 z-40 backdrop-blur-lg bg-bg/80 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center">
            <Dumbbell className="w-5 h-5 text-bg" strokeWidth={2.5} />
          </div>
          <span className="text-xl font-bold tracking-tight">PUMP<span className="text-accent">.</span></span>
        </div>

        <div className="flex-1 max-w-md relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Пошук продуктів..."
            className="w-full bg-surface border border-white/5 rounded-lg pl-10 pr-4 py-2.5 text-sm placeholder:text-white/30 focus:outline-none focus:border-accent/50 transition"
          />
        </div>

        <button
          onClick={() => setCartOpen(true)}
          className="relative p-2.5 rounded-lg bg-surface border border-white/5 hover:border-accent/50 transition"
        >
          <ShoppingCart className="w-5 h-5" />
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-accent text-bg text-xs font-bold rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}