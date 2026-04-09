import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MyContext } from '../context/MyContext';
import { FiPackage, FiClock, FiCheck, FiX, FiTruck, FiMapPin, FiChevronDown, FiChevronUp, FiShoppingBag, FiArrowLeft, FiStar } from 'react-icons/fi';

const REGIONS = [
  { name: 'Toshkent shahar', hours: 8, color: 'from-emerald-500 to-emerald-600' },
  { name: 'Toshkent viloyati', hours: 16, color: 'from-emerald-500 to-emerald-600' },
  { name: 'Samarqand', hours: 24, color: 'from-[#FFD700] to-[#FDB931]' },
  { name: 'Buxoro', hours: 32, color: 'from-[#FFD700] to-[#FDB931]' },
  { name: "Farg'ona", hours: 24, color: 'from-[#FFD700] to-[#FDB931]' },
  { name: 'Namangan', hours: 28, color: 'from-[#FFD700] to-[#FDB931]' },
  { name: 'Andijon', hours: 28, color: 'from-[#FFD700] to-[#FDB931]' },
  { name: 'Xorazm', hours: 48, color: 'from-orange-500 to-orange-600' },
  { name: 'Qashqadaryo', hours: 40, color: 'from-orange-500 to-orange-600' },
  { name: 'Surxondaryo', hours: 48, color: 'from-orange-500 to-orange-600' },
  { name: 'Navoiy', hours: 36, color: 'from-orange-500 to-orange-600' },
  { name: 'Jizzax', hours: 20, color: 'from-[#FFD700] to-[#FDB931]' },
  { name: 'Sirdaryo', hours: 18, color: 'from-[#FFD700] to-[#FDB931]' },
  { name: 'Qoraqalpogiston', hours: 72, color: 'from-red-500 to-red-600' },
];

function getStatusConfig(status) {
  switch (status) {
    case 'pending': return { label: 'Kutilmoqda', color: 'text-[#FFD700]', bg: 'bg-[#FFD700]/10 border-[#FFD700]/20', icon: FiClock, step: 1 };
    case 'processing': return { label: 'Tayyorlanmoqda', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20', icon: FiPackage, step: 2 };
    case 'shipped': return { label: 'Yolda', color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20', icon: FiTruck, step: 3 };
    case 'completed': return { label: 'Yetkazildi', color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20', icon: FiCheck, step: 4 };
    case 'cancelled': return { label: 'Bekor qilindi', color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20', icon: FiX, step: 0 };
    default: return { label: status, color: 'text-gray-400', bg: 'bg-gray-500/10 border-gray-500/20', icon: FiPackage, step: 1 };
  }
}

function DeliveryTimer({ order }) {
  const region = REGIONS.find(r => r.name === order.region) || REGIONS[0];
  const orderTime = new Date(order.date).getTime();
  const deliveryTime = orderTime + region.hours * 3600 * 1000;
  const now = Date.now();
  const remaining = Math.max(0, deliveryTime - now);
  const totalMs = region.hours * 3600 * 1000;
  const progress = Math.min(100, ((totalMs - remaining) / totalMs) * 100);
  const h = Math.floor(remaining / 3600000);
  const m = Math.floor((remaining % 3600000) / 60000);
  const delivered = remaining === 0 || order.status === 'completed';

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2"><FiMapPin className="text-[#FFD700]" /><span className="text-sm font-semibold text-white">{region.name}</span></div>
        {delivered ? <span className="text-xs font-bold text-emerald-400 flex items-center gap-1"><FiCheck /> Yetkazildi</span> : <span className="text-xs font-bold text-[#FFD700]">{h}s {m}d qoldi</span>}
      </div>
      <div className="relative h-2 bg-white/10 rounded-full overflow-hidden">
        <div className={`h-full bg-gradient-to-r ${region.color} rounded-full transition-all duration-1000`} style={{ width: `${delivered ? 100 : progress}%` }} />
      </div>
      <div className="flex justify-between text-xs text-white/40"><span>Buyurtma qabul qilindi</span><span>{region.hours} soat ichida</span></div>
    </div>
  );
}

const STEPS = ['Qabul qilindi', 'Tayyorlanmoqda', "Yo'lda", 'Yetkazildi'];

function OrderCard({ order }) {
  const [expanded, setExpanded] = useState(false);
  const status = getStatusConfig(order.status);
  const StatusIcon = status.icon;
  const total = order.items?.reduce((s, i) => s + i.price * (i.quantity || 1), 0).toFixed(2) || order.total || '0.00';

  return (
    <div className="bg-[#1E293B] border border-white/10 hover:border-[#FFD700]/20 rounded-2xl overflow-hidden transition-all duration-300">
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs text-white/30 font-mono">#{String(order.id).slice(-6)}</span>
              <span className={`px-2 py-0.5 rounded-full text-xs font-bold border ${status.bg} ${status.color} flex items-center gap-1`}><StatusIcon size={10} /> {status.label}</span>
            </div>
            <p className="text-xs text-white/40">{new Date(order.date).toLocaleDateString('uz-UZ', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
          </div>
          <div className="text-right shrink-0">
            <p className="text-lg font-black bg-gradient-to-r from-[#FFD700] to-emerald-400 bg-clip-text text-transparent">${total}</p>
            <p className="text-xs text-white/30">{order.items?.length || 0} ta mahsulot</p>
          </div>
        </div>

        {order.status !== 'cancelled' && (
          <div className="flex items-center gap-1 mb-4">
            {STEPS.map((step, i) => {
              const active = status.step > i;
              const current = status.step === i + 1;
              return (
                <div key={i} className="flex items-center flex-1">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-all ${active || current ? 'bg-gradient-to-br from-[#FFD700] to-emerald-500 text-gray-900' : 'bg-white/10 text-white/30'} ${current ? 'ring-2 ring-[#FFD700]/40 scale-110' : ''}`}>
                    {active && !current ? <FiCheck size={10} /> : i + 1}
                  </div>
                  {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 mx-1 rounded-full ${active ? 'bg-gradient-to-r from-[#FFD700] to-emerald-500' : 'bg-white/10'}`} />}
                </div>
              );
            })}
          </div>
        )}

        {order.region && order.status !== 'cancelled' && <DeliveryTimer order={order} />}

        <button onClick={() => setExpanded(!expanded)} className="mt-3 w-full flex items-center justify-between py-2 px-3 bg-white/5 hover:bg-white/10 rounded-xl text-sm text-white/60 hover:text-white transition">
          <span>Mahsulotlarni ko'rish</span> {expanded ? <FiChevronUp size={14} /> : <FiChevronDown size={14} />}
        </button>
      </div>

      {expanded && order.items && (
        <div className="border-t border-white/10 p-4 space-y-3 bg-black/20">
          {order.items.map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <img src={item.thumbnail} alt={item.title} className="w-12 h-12 rounded-xl object-cover" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white line-clamp-1">{item.title}</p>
                <p className="text-xs text-white/40">{item.quantity || 1}x ${item.price}</p>
              </div>
              <span className="text-sm font-bold text-[#FFD700]">${(item.price * (item.quantity || 1)).toFixed(2)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function OrdersPage() {
  const { orders, user } = useContext(MyContext);
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');

  if (!user) {
    return (
      <div className="min-h-screen bg-[#0F172A] flex items-center justify-center">
        <div className="text-center"><FiShoppingBag className="mx-auto text-5xl text-white/20 mb-4" /><p className="text-white/50 mb-4">Buyurtmalarni ko'rish uchun tizimga kiring</p><button onClick={() => navigate('/login')} className="px-6 py-3 bg-gradient-to-r from-[#FFD700] to-emerald-500 text-gray-900 rounded-xl font-bold hover:scale-105 transition">Kirish</button></div>
      </div>
    );
  }

  const statuses = ['all', 'pending', 'processing', 'shipped', 'completed', 'cancelled'];
  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter);
  const statusLabels = { all: 'Barchasi', pending: 'Kutilmoqda', processing: 'Tayyorlanmoqda', shipped: "Yo'lda", completed: 'Yetkazildi', cancelled: 'Bekor' };

  return (
    <div className="min-h-screen bg-[#0F172A] pt-24 pb-12">
      <div className="max-w-2xl mx-auto px-4">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => navigate(-1)} className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center text-white"><FiArrowLeft /></button>
          <div><h1 className="text-2xl font-black text-white">Buyurtmalarim</h1><p className="text-white/40 text-sm">{orders.length} ta buyurtma</p></div>
        </div>

        <div className="bg-[#1E293B] border border-white/10 rounded-2xl p-5 mb-6">
          <div className="flex items-center gap-2 mb-4"><FiTruck className="text-[#FFD700]" /><span className="text-sm font-bold text-white">Yetkazib berish muddati (viloyat bo'yicha)</span></div>
          <div className="grid grid-cols-2 gap-2">
            {REGIONS.slice(0, 8).map((r, i) => (
              <div key={i} className="flex items-center justify-between py-1.5 px-3 bg-white/5 rounded-xl">
                <span className="text-xs text-white/60">{r.name}</span>
                <span className={`text-xs font-bold bg-gradient-to-r ${r.color} bg-clip-text text-transparent`}>{r.hours}s</span>
              </div>
            ))}
          </div>
          <button onClick={() => { const el = document.getElementById('all-regions'); el && el.classList.toggle('hidden'); }} className="mt-3 text-xs text-[#FFD700]/70 hover:text-[#FFD700] transition w-full text-center">Boshqa viloyatlarni ko'rish ↓</button>
          <div id="all-regions" className="hidden mt-2 grid grid-cols-2 gap-2">
            {REGIONS.slice(8).map((r, i) => (
              <div key={i} className="flex items-center justify-between py-1.5 px-3 bg-white/5 rounded-xl">
                <span className="text-xs text-white/60">{r.name}</span>
                <span className={`text-xs font-bold bg-gradient-to-r ${r.color} bg-clip-text text-transparent`}>{r.hours}s</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
          {statuses.map(s => (
            <button key={s} onClick={() => setFilter(s)} className={`shrink-0 px-4 py-2 rounded-xl text-xs font-bold transition ${filter === s ? 'bg-gradient-to-r from-[#FFD700] to-emerald-500 text-gray-900' : 'bg-white/10 text-white/60 hover:bg-white/20'}`}>
              {statusLabels[s]} {s !== 'all' && orders.filter(o => o.status === s).length > 0 && `(${orders.filter(o => o.status === s).length})`}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16"><FiShoppingBag className="mx-auto text-5xl text-white/20 mb-4" /><p className="text-white/50 text-lg">Buyurtmalar topilmadi</p><button onClick={() => navigate('/')} className="mt-4 px-6 py-3 bg-gradient-to-r from-[#FFD700] to-emerald-500 text-gray-900 rounded-xl font-bold hover:scale-105 transition text-sm">Xarid qilish</button></div>
        ) : (
          <div className="space-y-4">{filtered.map(order => <OrderCard key={order.id} order={order} />)}</div>
        )}
      </div>
    </div>
  );
}