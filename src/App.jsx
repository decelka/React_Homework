import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Filters from './components/Filters';
import ProductGrid from './components/ProductGrid';
import ProductModal from './components/ProductModal';
import Cart from './components/Cart';
import AdminPanel from './components/AdminPanel';

function HomePage() {
  return (
    <>
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-8">
        <section className="mb-10 relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent/20 via-surface to-bg border border-white/5 p-8 md:p-12">
          <div className="relative z-10 max-w-xl">
            <div className="inline-block px-3 py-1 bg-accent text-bg text-xs font-bold uppercase tracking-wider rounded-full mb-4">
              Новинки 2026
            </div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-3">
              Тренуйся<br />
              <span className="text-accent">на повну.</span>
            </h1>
            <p className="text-white/60 max-w-md">
              Каталог перевіреного спортивного харчування — від протеїнів до передтренів. Все що треба для прогресу.
            </p>
          </div>
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
        </section>

        <div className="flex flex-col lg:flex-row gap-8">
          <Filters />
          <ProductGrid />
        </div>
      </main>

      <ProductModal />
      <Cart />

      <footer className="mt-20 py-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 text-center text-xs text-white/30">
          PUMP. · Демо-каталог · 2026
        </div>
      </footer>
    </>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-bg text-white">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/admin" element={<AdminPanel />} />
      </Routes>
    </div>
  );
}

export default App;