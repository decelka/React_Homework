import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Plus, Pencil, Trash2, X, Check, Image, PackageX,
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { categories, goals } from '../data/products';

const EMPTY_PRODUCT = {
  name: '', brand: '', category: 'Протеїн', goal: 'Маса',
  price: '', weight: '', rating: 4.5, image: '',
  description: '', inStock: true, isNew: false, discount: 0,
};

export default function AdminProducts() {
  const { products, addProduct, updateProduct, deleteProduct } = useStore();

  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null); // null | 'new' | product obj
  const [form, setForm] = useState(EMPTY_PRODUCT);
  const [errors, setErrors] = useState({});

  const filtered = useMemo(() => {
    if (!search) return products;
    const q = search.toLowerCase();
    return products.filter(
      (p) => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)
    );
  }, [products, search]);

  const openNew = () => {
    setForm(EMPTY_PRODUCT);
    setErrors({});
    setEditing('new');
  };

  const openEdit = (product) => {
    setForm({ ...product });
    setErrors({});
    setEditing(product);
  };

  const close = () => setEditing(null);

  const update = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: null }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = true;
    if (!form.brand.trim()) e.brand = true;
    if (!form.price || Number(form.price) <= 0) e.price = true;
    if (!form.weight.trim()) e.weight = true;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const save = () => {
    if (!validate()) return;
    const data = {
      ...form,
      price: Number(form.price),
      rating: Number(form.rating),
      discount: Number(form.discount) || 0,
    };
    if (editing === 'new') {
      addProduct(data);
    } else {
      updateProduct(editing.id, data);
    }
    close();
  };

  const handleDelete = (id) => {
    if (confirm('Видалити товар?')) deleteProduct(id);
  };

  // Categories/goals without "Усі"
  const cats = categories.filter((c) => c !== 'Усі');
  const gls = goals.filter((g) => g !== 'Усі');

  return (
    <div>
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Пошук товарів..."
            className="w-full bg-surface border border-white/5 rounded-lg pl-10 pr-4 py-2.5 text-sm placeholder:text-white/30 focus:outline-none focus:border-accent/50 transition"
          />
        </div>
        <button
          onClick={openNew}
          className="flex items-center gap-2 px-5 py-2.5 bg-accent text-bg font-semibold rounded-lg hover:scale-[1.02] transition text-sm"
        >
          <Plus className="w-4 h-4" /> Додати товар
        </button>
      </div>

      {/* Stats */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <div className="px-4 py-2 bg-surface rounded-xl border border-white/5 text-sm">
          <span className="text-white/40">Всього: </span>
          <span className="font-bold">{products.length}</span>
        </div>
        <div className="px-4 py-2 bg-surface rounded-xl border border-white/5 text-sm">
          <span className="text-white/40">В наявності: </span>
          <span className="font-bold text-green-400">{products.filter((p) => p.inStock).length}</span>
        </div>
        <div className="px-4 py-2 bg-surface rounded-xl border border-white/5 text-sm">
          <span className="text-white/40">Немає: </span>
          <span className="font-bold text-red-400">{products.filter((p) => !p.inStock).length}</span>
        </div>
      </div>

      {/* Product List */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <PackageX className="w-12 h-12 text-white/20 mb-4" />
          <h3 className="text-lg font-semibold mb-1">Товарів не знайдено</h3>
          <p className="text-sm text-white/40">Спробуйте змінити пошук або додайте новий товар</p>
        </div>
      ) : (
        <div className="space-y-2">
          <AnimatePresence>
            {filtered.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-surface rounded-xl border border-white/5 p-4 flex items-center gap-4 hover:border-white/10 transition group"
              >
                {/* Thumbnail */}
                <div className="w-14 h-14 rounded-lg overflow-hidden bg-black/40 shrink-0">
                  {p.image ? (
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover"
                      onError={(e) => { e.target.style.display = 'none'; }} />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Image className="w-5 h-5 text-white/20" />
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-semibold truncate">{p.name}</span>
                    {p.isNew && (
                      <span className="px-1.5 py-0.5 bg-accent/20 text-accent text-[10px] font-bold rounded uppercase">new</span>
                    )}
                    {!p.inStock && (
                      <span className="px-1.5 py-0.5 bg-red-500/20 text-red-400 text-[10px] font-bold rounded uppercase">немає</span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-xs text-white/40">
                    <span>{p.brand}</span>
                    <span>·</span>
                    <span>{p.category}</span>
                    <span>·</span>
                    <span>{p.weight}</span>
                  </div>
                </div>

                {/* Price */}
                <div className="text-right shrink-0">
                  <div className="font-bold text-lg">{p.price} ₴</div>
                  {p.discount > 0 && (
                    <div className="text-xs text-accent">-{p.discount}%</div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition">
                  <button
                    onClick={() => openEdit(p)}
                    className="w-8 h-8 rounded-lg bg-white/5 hover:bg-accent/20 hover:text-accent flex items-center justify-center transition"
                    title="Редагувати"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="w-8 h-8 rounded-lg bg-white/5 hover:bg-red-500/20 hover:text-red-400 flex items-center justify-center transition"
                    title="Видалити"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* ===== Modal Form ===== */}
      <AnimatePresence>
        {editing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-surface rounded-2xl border border-white/10 w-full max-w-xl max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <h2 className="text-lg font-bold">
                  {editing === 'new' ? 'Новий товар' : 'Редагування'}
                </h2>
                <button onClick={close} className="w-8 h-8 rounded-full hover:bg-white/5 flex items-center justify-center transition">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                {/* Name & Brand */}
                <div className="grid sm:grid-cols-2 gap-3">
                  <FormField label="Назва *" error={errors.name}>
                    <input value={form.name} onChange={(e) => update('name', e.target.value)}
                      className={inputClass(errors.name)} placeholder="Whey Protein..." />
                  </FormField>
                  <FormField label="Бренд *" error={errors.brand}>
                    <input value={form.brand} onChange={(e) => update('brand', e.target.value)}
                      className={inputClass(errors.brand)} placeholder="Optimum Nutrition" />
                  </FormField>
                </div>

                {/* Category & Goal */}
                <div className="grid sm:grid-cols-2 gap-3">
                  <FormField label="Категорія">
                    <select value={form.category} onChange={(e) => update('category', e.target.value)}
                      className={inputClass()}>
                      {cats.map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </FormField>
                  <FormField label="Призначення">
                    <select value={form.goal} onChange={(e) => update('goal', e.target.value)}
                      className={inputClass()}>
                      {gls.map((g) => <option key={g}>{g}</option>)}
                    </select>
                  </FormField>
                </div>

                {/* Price, Weight, Rating */}
                <div className="grid grid-cols-3 gap-3">
                  <FormField label="Ціна ₴ *" error={errors.price}>
                    <input type="number" value={form.price} onChange={(e) => update('price', e.target.value)}
                      className={inputClass(errors.price)} placeholder="1850" />
                  </FormField>
                  <FormField label="Вага *" error={errors.weight}>
                    <input value={form.weight} onChange={(e) => update('weight', e.target.value)}
                      className={inputClass(errors.weight)} placeholder="2.27 кг" />
                  </FormField>
                  <FormField label="Рейтинг">
                    <input type="number" step="0.1" min="0" max="5" value={form.rating}
                      onChange={(e) => update('rating', e.target.value)}
                      className={inputClass()} />
                  </FormField>
                </div>

                {/* Discount */}
                <FormField label="Знижка %">
                  <input type="number" min="0" max="99" value={form.discount}
                    onChange={(e) => update('discount', e.target.value)}
                    className={inputClass()} placeholder="0" />
                </FormField>

                {/* Image */}
                <FormField label="URL зображення">
                  <input value={form.image} onChange={(e) => update('image', e.target.value)}
                    className={inputClass()} placeholder="https://..." />
                </FormField>
                {form.image && (
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-black/40">
                    <img src={form.image} alt="" className="w-full h-full object-cover"
                      onError={(e) => { e.target.style.display = 'none'; }} />
                  </div>
                )}

                {/* Description */}
                <FormField label="Опис">
                  <textarea value={form.description} onChange={(e) => update('description', e.target.value)}
                    rows={3} className={inputClass() + ' resize-none'} placeholder="Опис товару..." />
                </FormField>

                {/* Toggles */}
                <div className="flex gap-6">
                  <label className="flex items-center gap-2 cursor-pointer text-sm">
                    <input type="checkbox" checked={form.inStock}
                      onChange={(e) => update('inStock', e.target.checked)}
                      className="accent-accent w-4 h-4" />
                    В наявності
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-sm">
                    <input type="checkbox" checked={form.isNew}
                      onChange={(e) => update('isNew', e.target.checked)}
                      className="accent-accent w-4 h-4" />
                    Новинка
                  </label>
                </div>
              </div>

              {/* Footer */}
              <div className="p-6 border-t border-white/5 flex justify-end gap-3">
                <button onClick={close}
                  className="px-5 py-2.5 text-sm text-white/60 hover:text-white hover:bg-white/5 rounded-lg transition">
                  Скасувати
                </button>
                <button onClick={save}
                  className="flex items-center gap-2 px-5 py-2.5 bg-accent text-bg font-semibold rounded-lg hover:scale-[1.02] transition text-sm">
                  <Check className="w-4 h-4" />
                  {editing === 'new' ? 'Додати' : 'Зберегти'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FormField({ label, error, children }) {
  return (
    <div>
      <label className="text-xs uppercase tracking-wider text-white/40 mb-1.5 block">{label}</label>
      {children}
      {error && <div className="text-[10px] text-red-400 mt-1">Обов'язкове поле</div>}
    </div>
  );
}

function inputClass(error) {
  return `w-full bg-black/40 border rounded-lg px-3 py-2.5 text-sm focus:outline-none transition ${
    error ? 'border-red-500/50' : 'border-white/5 focus:border-accent/50'
  }`;
}
