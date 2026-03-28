import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { MyContext } from '../context/MyContext';
import { 
  FiShoppingBag, FiCheckCircle, FiClock, FiXCircle, FiEye, 
  FiCalendar, FiUser, FiMail, FiPhone, FiTruck, FiMapPin,
  FiDollarSign, FiPackage, FiArrowLeft
} from 'react-icons/fi';

export default function OrdersPage() {
  const { user, orders, showNotification } = useContext(MyContext);
  const navigate = useNavigate();

  // Agar user kirmagan bo'lsa
  if (!user) {
    return (
      <div className="min-h-screen bg-[#F1F5F9] dark:bg-[#0F172A] flex items-center justify-center">
        <div className="text-center p-8">
          <FiShoppingBag className="text-6xl mx-auto mb-4 text-gray-400" />
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
            Buyurtmalarni ko‘rish uchun tizimga kiring
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Iltimos, avval tizimga kiring yoki ro'yxatdan o'ting
          </p>
          <button
            onClick={() => navigate('/login')}
            className="mt-4 px-6 py-2 bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] text-white rounded-xl hover:from-[#7C3AED] hover:to-[#DB2777] transition transform hover:scale-105"
          >
            Kirish
          </button>
        </div>
      </div>
    );
  }

  // Foydalanuvchining buyurtmalarini filter qilish
  const userOrders = orders
    .filter(order => order.userId === user.id || order.userEmail === user.email)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  // Agar buyurtma bo'lmasa
  if (userOrders.length === 0) {
    return (
      <div className="min-h-screen bg-[#F1F5F9] dark:bg-[#0F172A] flex items-center justify-center">
        <div className="text-center p-8">
          <div className="w-32 h-32 mx-auto mb-6 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center">
            <FiShoppingBag className="text-5xl text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
            Hali buyurtma qilmagansiz
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4 max-w-md">
            Mangalarni ko'rib, birinchi buyurtmangizni bering va manga dunyosiga kirib boring!
          </p>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-2 bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] text-white rounded-xl hover:from-[#7C3AED] hover:to-[#DB2777] transition transform hover:scale-105"
          >
            Mangalarni ko‘rish
          </button>
        </div>
      </div>
    );
  }

  // Status ranglari
  const getStatusColor = (status) => {
    switch(status) {
      case 'completed': 
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800';
      case 'pending': 
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800';
      case 'cancelled': 
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800';
      default: 
        return 'bg-gray-100 text-gray-700 dark:bg-gray-700/50 dark:text-gray-400';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'completed': return <FiCheckCircle className="text-green-500" />;
      case 'pending': return <FiClock className="text-yellow-500" />;
      case 'cancelled': return <FiXCircle className="text-red-500" />;
      default: return <FiClock />;
    }
  };

  const getStatusText = (status) => {
    switch(status) {
      case 'completed': return 'Yetkazildi';
      case 'pending': return 'Kutilmoqda';
      case 'cancelled': return 'Bekor qilingan';
      default: return status;
    }
  };

  // Umumiy statistika
  const totalSpent = userOrders.reduce((sum, order) => sum + (order.total || 0), 0);
  const completedOrders = userOrders.filter(o => o.status === 'completed').length;
  const pendingOrders = userOrders.filter(o => o.status === 'pending').length;

  return (
    <div className="min-h-screen bg-[#F1F5F9] dark:bg-[#0F172A] py-12 pt-24">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('/')}
              className="p-2 bg-white dark:bg-[#1E293B] rounded-xl border border-gray-200 dark:border-gray-700 hover:border-[#8B5CF6] transition"
            >
              <FiArrowLeft className="text-gray-600 dark:text-gray-300" />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                <FiShoppingBag className="text-[#8B5CF6]" />
                Buyurtmalar tarixi
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Jami {userOrders.length} ta buyurtma
              </p>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white dark:bg-[#1E293B] rounded-2xl p-5 shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Jami buyurtmalar</p>
                <p className="text-2xl font-bold text-gray-800 dark:text-white">{userOrders.length}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] flex items-center justify-center">
                <FiShoppingBag className="text-white text-xl" />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#1E293B] rounded-2xl p-5 shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Yetkazilgan</p>
                <p className="text-2xl font-bold text-green-600">{completedOrders}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                <FiCheckCircle className="text-green-500 text-xl" />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#1E293B] rounded-2xl p-5 shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Kutilmoqda</p>
                <p className="text-2xl font-bold text-yellow-600">{pendingOrders}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center">
                <FiClock className="text-yellow-500 text-xl" />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#1E293B] rounded-2xl p-5 shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Umumiy xarid</p>
                <p className="text-2xl font-bold text-[#8B5CF6]">${totalSpent.toFixed(2)}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-[#8B5CF6]/20 flex items-center justify-center">
                <FiDollarSign className="text-[#8B5CF6] text-xl" />
              </div>
            </div>
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          {userOrders.map(order => (
            <div key={order.id} className="bg-white dark:bg-[#1E293B] rounded-2xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition">
              
              {/* Order Header */}
              <div className="bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-[#1E293B] p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex flex-wrap justify-between items-center gap-4">
                  <div>
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="text-sm font-mono bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-lg">
                        #{order.id}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 border ${getStatusColor(order.status)}`}>
                        {getStatusIcon(order.status)}
                        {getStatusText(order.status)}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 flex items-center gap-1 mt-2">
                      <FiCalendar className="text-[#8B5CF6]" />
                      {new Date(order.date).toLocaleDateString('uz-UZ', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">Jami summa</p>
                    <p className="text-2xl font-bold text-[#8B5CF6]">${order.total?.toFixed(2)}</p>
                    {order.totalUZS && (
                      <p className="text-xs text-gray-500">{order.totalUZS.toLocaleString()} so'm</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Customer Info */}
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                    <FiUser className="text-[#8B5CF6]" />
                    <span className="text-sm text-gray-600 dark:text-gray-300">{order.userName}</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                    <FiMail className="text-[#8B5CF6]" />
                    <span className="text-sm text-gray-600 dark:text-gray-300">{order.userEmail}</span>
                  </div>
                  {order.userPhone && (
                    <div className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                      <FiPhone className="text-[#8B5CF6]" />
                      <span className="text-sm text-gray-600 dark:text-gray-300">{order.userPhone}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Delivery Info */}
              <div className="p-6 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/30">
                <div className="flex items-center gap-2 mb-3">
                  {order.deliveryMethod === 'delivery' ? (
                    <FiTruck className="text-[#8B5CF6]" />
                  ) : (
                    <FiMapPin className="text-[#8B5CF6]" />
                  )}
                  <span className="font-medium text-gray-700 dark:text-gray-300">
                    {order.deliveryMethod === 'delivery' ? 'Yetkazib berish' : 'Olib ketish'}
                  </span>
                </div>
                {order.deliveryMethod === 'delivery' && order.address && (
                  <p className="text-sm text-gray-600 dark:text-gray-400 ml-6">
                    Manzil: {order.address}
                    {order.region && `, ${order.region}`}
                    {order.district && `, ${order.district}`}
                  </p>
                )}
                {order.deliveryMethod === 'pickup' && order.pickupLocation && (
                  <p className="text-sm text-gray-600 dark:text-gray-400 ml-6">
                    Olib ketish punkti: {order.pickupLocation}
                  </p>
                )}
              </div>

              {/* Order Items */}
              <div className="p-6">
                <p className="font-medium text-gray-700 dark:text-gray-300 mb-4 flex items-center gap-2">
                  <FiPackage className="text-[#8B5CF6]" />
                  Buyurtma tarkibi ({order.items?.length || 0} ta mahsulot)
                </p>
                <div className="space-y-3">
                  {order.items?.map(item => (
                    <div 
                      key={item.id} 
                      onClick={() => navigate(`/manga/${item.id}`)}
                      className="flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition cursor-pointer"
                    >
                      <img 
                        src={item.thumbnail} 
                        alt={item.title} 
                        className="w-14 h-14 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-gray-800 dark:text-white">{item.title}</p>
                        <p className="text-xs text-gray-500">Soni: {item.quantity} x ${item.price}</p>
                      </div>
                      <p className="font-bold text-[#8B5CF6]">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer with Actions */}
              <div className="p-6 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/30 flex flex-wrap justify-between items-center gap-4">
                <div>
                  <p className="text-xs text-gray-500">To'lov usuli</p>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {order.paymentMethod === 'cash' ? 'Naqd pul' : 'Plastik karta'}
                  </p>
                </div>
                <button
                  onClick={() => navigate(`/manga/${order.items?.[0]?.id}`)}
                  className="px-5 py-2.5 bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] text-white rounded-xl text-sm font-medium hover:from-[#7C3AED] hover:to-[#DB2777] transition flex items-center gap-2 shadow-md"
                >
                  <FiEye /> Mahsulotni ko‘rish
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Back to Top Button */}
        <div className="text-center mt-8">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="px-6 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm hover:bg-[#8B5CF6] hover:text-white transition"
          >
            Yukariga chiqish ↑
          </button>
        </div>
      </div>
    </div>
  );
}