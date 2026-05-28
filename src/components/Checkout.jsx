import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Check, Loader2, User, Phone, MapPin, Package } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function Checkout({ open, onClose }) {
  const { products, cart, clearCart, setCartOpen, addOrder } = useStore();

  const [form, setForm] = useState({
    name: '',
    phone: '',
    city: '',
    branch: '',
    comment: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [orderId, setOrderId] = useState(null);

  const items = cart.map((c) => {
    const product = products.find((p) => p.id === c.id);
    const price = product.discount > 0
      ? Math.round(product.price * (1 - product.discount / 100))
      : product.price;
    return {
      id: product.id,
      name: product.name,
      brand: product.brand,
      qty: c.qty,
      price,
    };
  });
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  const update = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: null }));
  };

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = 'Введіть ім\'я';
    if (!/^\+?\d{9,15}$/.test(form.phone.replace(/[\s()-]/g, ''))) e.phone = 'Невірний телефон';
    if (form.city.trim().length < 2) e.city = 'Введіть місто';
    if (form.branch.trim().length < 1) e.branch = 'Введіть № відділення';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async () => {
    if (!validate()) return;
    setStatus('loading');
    await new Promise((r) => setTimeout(r, 1000));

    // Зберігаємо замовлення в адмінку
    const id = addOrder({
      customer: {
        name: form.name.trim(),
        phone: form.phone.trim(),
        city: form.city.trim(),
        branch: form.branch.trim(),
        comment: form.comment.trim(),
      },
      items,
      total,
    });

    setOrderId(id);
    setStatus('success');
    clearCart();

    setTimeout(() => {
      onClose();
      setCartOpen(false);
      setTimeout(() => {
        setStatus('idle');
        setForm({ name: '', phone: '', city: '', branch: '', comment: '' });
      }, 400);
    }, 4000);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={status === 'idle' ? onClose : undefined}
          className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-surface rounded-3xl max-w-lg w-full border border-white/10 relative overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            {status === 'idle' && (
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 flex items-center justify-center transition"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            {status === 'idle' && (
              <div className="p-7 space-y-5">
                <div>
                  <h2 className="text-2xl font-bold mb-1">Оформлення</h2>
                  <p className="text-sm text-white/40">Залиш контакти — менеджер зв'яжеться з тобою</p>
                </div>

                <div className="space-y-3">
                  <Field
                    icon={<User className="w-4 h-4" />}
                    placeholder="Ім'я та прізвище"
                    value={form.name}
                    onChange={(v) => update('name', v)}
                    error={errors.name}
                  />
                  <Field
                    icon={<Phone className="w-4 h-4" />}
                    placeholder="+380 ..."
                    value={form.phone}
                    onChange={(v) => update('phone', v)}
                    error={errors.phone}
                  />
                  <Field
                    icon={<MapPin className="w-4 h-4" />}
                    placeholder="Місто"
                    value={form.city}
                    onChange={(v) => update('city', v)}
                    error={errors.city}
                  />
                  <Field
                    icon={<Package className="w-4 h-4" />}
                    placeholder="№ відділення Нової Пошти"
                    value={form.branch}
                    onChange={(v) => update('branch', v)}
                    error={errors.branch}
                  />
                  <textarea
                    value={form.comment}
                    onChange={(e) => update('comment', e.target.value)}
                    placeholder="Коментар до замовлення (необов'язково)"
                    rows={2}
                    className="w-full bg-black/40 border border-white/5 rounded-xl px-4 py-3 text-sm placeholder:text-white/30 focus:outline-none focus:border-accent/50 transition resize-none"
                  />
                </div>

                <div className="pt-4 border-t border-white/5 space-y-2">
                  <div className="flex justify-between text-sm text-white/60">
                    <span>Товарів</span>
                    <span>{items.reduce((s, i) => s + i.qty, 0)} шт</span>
                  </div>
                  <div className="flex justify-between text-sm text-white/60">
                    <span>Доставка</span>
                    <span className="text-accent">за тарифами НП</span>
                  </div>
                  <div className="flex justify-between items-end pt-2">
                    <span className="text-white/60">Сума</span>
                    <span className="text-2xl font-bold">{total} ₴</span>
                  </div>
                </div>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={submit}
                  className="w-full py-3.5 bg-accent text-bg font-bold rounded-xl hover:scale-[1.02] transition"
                >
                  Підтвердити замовлення
                </motion.button>

                <p className="text-xs text-white/40 text-center">
                  Оплата при отриманні або за реквізитами після підтвердження
                </p>
              </div>
            )}

            {status === 'loading' && (
              <div className="p-16 flex flex-col items-center justify-center">
                <Loader2 className="w-12 h-12 text-accent animate-spin mb-4" />
                <p className="text-white/60">Відправляємо замовлення...</p>
              </div>
            )}

            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-10 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', damping: 12, delay: 0.1 }}
                  className="w-20 h-20 mx-auto rounded-full bg-accent flex items-center justify-center mb-6"
                >
                  <Check className="w-10 h-10 text-bg" strokeWidth={3} />
                </motion.div>
                <h3 className="text-2xl font-bold mb-2">Дякуємо за замовлення!</h3>
                <p className="text-white/60 text-sm mb-1 max-w-sm mx-auto">
                  Менеджер зв'яжеться з вами найближчим часом для підтвердження
                </p>
                <p className="text-white/40 text-xs mb-5">
                  Зазвичай це триває до 30 хвилин у робочий час
                </p>
                <div className="inline-block px-4 py-2 bg-black/40 rounded-lg">
                  <span className="text-xs text-white/40">№ замовлення</span>
                  <div className="text-xl font-bold text-accent">#{orderId}</div>
                </div>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({ icon, placeholder, value, onChange, error }) {
  return (
    <div>
      <div className={`flex items-center gap-3 bg-black/40 border rounded-xl px-4 py-3 transition ${
        error ? 'border-red-500/50' : 'border-white/5 focus-within:border-accent/50'
      }`}>
        <span className="text-white/40">{icon}</span>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 bg-transparent text-sm focus:outline-none placeholder:text-white/30"
        />
      </div>
      {error && <div className="text-xs text-red-400 mt-1 ml-1">{error}</div>}
    </div>
  );
}