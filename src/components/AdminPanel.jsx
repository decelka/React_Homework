import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Lock, LogOut, Search, Package, Phone, MapPin, MessageSquare,
  Trash2, Clock, CheckCircle2, Loader2, XCircle, ArrowLeft, Inbox,
  ShoppingBag, Box
} from 'lucide-react';
import { useStore } from '../store/useStore';
import AdminProducts from './AdminProducts';

const ADMIN_PASSWORD = 'admin123';

const STATUS_CONFIG = {
  new: { label: 'Нове', color: 'text-blue-400 bg-blue-400/10', icon: Clock },
  processing: { label: 'В обробці', color: 'text-yellow-400 bg-yellow-400/10', icon: Loader2 },
  done: { label: 'Виконано', color: 'text-green-400 bg-green-400/10', icon: CheckCircle2 },
  cancelled: { label: 'Скасовано', color: 'text-red-400 bg-red-400/10', icon: XCircle },
};

export default function AdminPanel() {
  const { orders, updateOrderStatus, deleteOrder } = useStore();

  const [authed, setAuthed] = useState(() => localStorage.getItem('admin-authed') === '1');
  const [password, setPassword] = useState('');
  const [passError, setPassError] = useState('');

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [expanded, setExpanded] = useState(null);
  const [activeTab, setActiveTab] = useState('orders');

  const login = () => {
    if (password === ADMIN_PASSWORD) {
      setAuthed(true);
      localStorage.setItem('admin-authed', '1');
      setPassError('');
    } else {
      setPassError('Невірний пароль');
    }
  };

  const logout = () => {
    setAuthed(false);
    localStorage.removeItem('admin-authed');
    setPassword('');
  };

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      if (statusFilter !== 'all' && o.status !== statusFilter) return false;
      if (search) {
        const q = search.toLowerCase();
        const inName = o.customer.name.toLowerCase().includes(q);
        const inPhone = o.customer.phone.includes(q);
        const inId = String(o.id).includes(q);
        if (!inName && !inPhone && !inId) return false;
      }
      return true;
    });
  }, [orders, search, statusFilter]);

  const stats = useMemo(() => ({
    total: orders.length,
    new: orders.filter((o) => o.status === 'new').length,
    processing: orders.filter((o) => o.status === 'processing').length,
    done: orders.filter((o) => o.status === 'done').length,
    revenue: orders.filter((o) => o.status === 'done').reduce((s, o) => s + o.total, 0),
  }), [orders]);

  // ===== Логін =====
  if (!authed) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-surface rounded-3xl border border-white/10 p-8 w-full max-w-sm"
        >
          <div className="flex justify-center mb-6">
            <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center">
              <Lock className="w-6 h-6 text-bg" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-center mb-1">Адмін-панель</h1>
          <p className="text-sm text-white/40 text-center mb-6">Введіть пароль для входу</p>

          <input
            type="password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setPassError(''); }}
            onKeyDown={(e) => e.key === 'Enter' && login()}
            placeholder="Пароль"
            className={`w-full bg-black/40 border rounded-xl px-4 py-3 text-sm focus:outline-none transition mb-2 ${
              passError ? 'border-red-500/50' : 'border-white/5 focus:border-accent/50'
            }`}
          />
          {passError && <div className="text-xs text-red-400 mb-3">{passError}</div>}

          <button
            onClick={login}
            className="w-full py-3 bg-accent text-bg font-bold rounded-xl hover:scale-[1.02] transition"
          >
            Увійти
          </button>

          <Link
            to="/"
            className="block text-center text-xs text-white/40 hover:text-accent mt-4 transition"
          >
            ← повернутись до каталогу
          </Link>
        </motion.div>
      </div>
    );
  }

  // ===== Основна панель =====
  return (
    <div className="min-h-screen bg-bg text-white">
      <header className="sticky top-0 z-40 backdrop-blur-lg bg-bg/80 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="p-2 hover:bg-white/5 rounded-lg transition">
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <h1 className="text-xl font-bold">Адмін <span className="text-accent">·</span> Панель</h1>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-2 px-3 py-2 text-sm text-white/60 hover:text-white hover:bg-white/5 rounded-lg transition"
          >
            <LogOut className="w-4 h-4" /> Вихід
          </button>
        </div>

        {/* Tabs */}
        <div className="max-w-7xl mx-auto px-6 flex gap-1">
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition ${
              activeTab === 'orders'
                ? 'border-accent text-accent'
                : 'border-transparent text-white/50 hover:text-white'
            }`}
          >
            <ShoppingBag className="w-4 h-4" /> Замовлення
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition ${
              activeTab === 'products'
                ? 'border-accent text-accent'
                : 'border-transparent text-white/50 hover:text-white'
            }`}
          >
            <Box className="w-4 h-4" /> Товари
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'orders' ? (
          <>
            {/* Статистика */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
              <StatCard label="Всього" value={stats.total} />
              <StatCard label="Нових" value={stats.new} accent />
              <StatCard label="В обробці" value={stats.processing} />
              <StatCard label="Виконано" value={stats.done} />
              <StatCard label="Дохід" value={`${stats.revenue} ₴`} />
            </div>

            {/* Фільтри */}
            <div className="flex flex-col md:flex-row gap-3 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Пошук за ім'ям, телефоном, № замовлення..."
                  className="w-full bg-surface border border-white/5 rounded-lg pl-10 pr-4 py-2.5 text-sm placeholder:text-white/30 focus:outline-none focus:border-accent/50 transition"
                />
              </div>
              <div className="flex gap-1.5 flex-wrap">
                {['all', 'new', 'processing', 'done', 'cancelled'].map((s) => (
                  <button
                    key={s}
                    onClick={() => setStatusFilter(s)}
                    className={`px-3 py-2 rounded-lg text-xs font-medium transition ${
                      statusFilter === s
                        ? 'bg-accent text-bg'
                        : 'bg-surface text-white/60 hover:bg-white/10'
                    }`}
                  >
                    {s === 'all' ? 'Усі' : STATUS_CONFIG[s].label}
                  </button>
                ))}
              </div>
            </div>

            {/* Список замовлень */}
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <Inbox className="w-12 h-12 text-white/20 mb-4" />
                <h3 className="text-lg font-semibold mb-1">Замовлень немає</h3>
                <p className="text-sm text-white/40">
                  {orders.length === 0 ? 'Замовлення з\'являться тут після оформлення' : 'Спробуйте змінити фільтри'}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <AnimatePresence>
                  {filtered.map((order) => (
                    <OrderCard
                      key={order.id}
                      order={order}
                      expanded={expanded === order.id}
                      onToggle={() => setExpanded(expanded === order.id ? null : order.id)}
                      onStatusChange={(s) => updateOrderStatus(order.id, s)}
                      onDelete={() => {
                        if (confirm('Видалити замовлення?')) deleteOrder(order.id);
                      }}
                    />
                  ))}
                </AnimatePresence>
              </div>
            )}
          </>
        ) : (
          <AdminProducts />
        )}
      </main>
    </div>
  );
}

function StatCard({ label, value, accent }) {
  return (
    <div className={`p-4 rounded-2xl border ${accent ? 'bg-accent/10 border-accent/30' : 'bg-surface border-white/5'}`}>
      <div className="text-xs uppercase tracking-wider text-white/40 mb-1">{label}</div>
      <div className={`text-2xl font-bold ${accent ? 'text-accent' : ''}`}>{value}</div>
    </div>
  );
}

function OrderCard({ order, expanded, onToggle, onStatusChange, onDelete }) {
  const statusCfg = STATUS_CONFIG[order.status];
  const StatusIcon = statusCfg.icon;
  const date = new Date(order.createdAt);
  const formatted = date.toLocaleString('uk-UA', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="bg-surface rounded-2xl border border-white/5 overflow-hidden"
    >
      <div
        onClick={onToggle}
        className="p-5 cursor-pointer hover:bg-white/[0.02] transition flex items-center gap-4 flex-wrap"
      >
        <div className="flex-1 min-w-[200px]">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-lg font-bold">#{order.id}</span>
            <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${statusCfg.color}`}>
              <StatusIcon className="w-3 h-3" />
              {statusCfg.label}
            </span>
          </div>
          <div className="text-sm text-white/60">{order.customer.name}</div>
          <div className="text-xs text-white/40">{formatted}</div>
        </div>

        <div className="text-right">
          <div className="text-xs text-white/40">{order.items.length} поз. / {order.items.reduce((s, i) => s + i.qty, 0)} шт</div>
          <div className="text-xl font-bold">{order.total} ₴</div>
        </div>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/5"
          >
            <div className="p-5 space-y-4">
              {/* Контакти */}
              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <InfoRow icon={<Phone className="w-4 h-4" />} label="Телефон" value={
                  <a href={`tel:${order.customer.phone}`} className="text-accent hover:underline">
                    {order.customer.phone}
                  </a>
                } />
                <InfoRow icon={<MapPin className="w-4 h-4" />} label="Адреса" value={
                  `${order.customer.city}, НП №${order.customer.branch}`
                } />
                {order.customer.comment && (
                  <div className="sm:col-span-2">
                    <InfoRow icon={<MessageSquare className="w-4 h-4" />} label="Коментар" value={order.customer.comment} />
                  </div>
                )}
              </div>

              {/* Товари */}
              <div>
                <div className="text-xs uppercase tracking-wider text-white/40 mb-2 flex items-center gap-2">
                  <Package className="w-3 h-3" /> Склад замовлення
                </div>
                <div className="bg-black/40 rounded-xl divide-y divide-white/5">
                  {order.items.map((item) => (
                    <div key={item.id} className="px-4 py-3 flex items-center justify-between">
                      <div>
                        <div className="text-sm font-semibold">{item.name}</div>
                        <div className="text-xs text-white/40">{item.brand}</div>
                      </div>
                      <div className="text-right text-sm">
                        <div className="text-white/60">{item.qty} × {item.price} ₴</div>
                        <div className="font-bold">{item.qty * item.price} ₴</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Дії */}
              <div className="flex items-center justify-between gap-3 pt-2 flex-wrap">
                <div className="flex gap-1.5 flex-wrap">
                  {Object.entries(STATUS_CONFIG).map(([key, cfg]) => (
                    <button
                      key={key}
                      onClick={() => onStatusChange(key)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                        order.status === key
                          ? cfg.color + ' ring-1 ring-current'
                          : 'bg-black/40 text-white/50 hover:text-white'
                      }`}
                    >
                      {cfg.label}
                    </button>
                  ))}
                </div>
                <button
                  onClick={onDelete}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-white/40 hover:text-red-400 transition"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Видалити
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <div className="flex items-start gap-2">
      <span className="text-white/40 mt-0.5">{icon}</span>
      <div>
        <div className="text-xs text-white/40">{label}</div>
        <div>{value}</div>
      </div>
    </div>
  );
}