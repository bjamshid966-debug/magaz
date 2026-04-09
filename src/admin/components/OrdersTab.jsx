import React, { useState, useMemo, useContext, useEffect } from 'react';
import { 
  FiCheckCircle, FiClock, FiXCircle, FiEye, FiPhone, FiMapPin, FiMail, FiUser,
  FiPackage, FiTruck, FiEdit2, FiFilter, FiSearch, FiBell, FiAlertCircle,
  FiUsers, FiShoppingBag, FiDollarSign, FiTrendingUp, FiRefreshCw
} from 'react-icons/fi';
import { MyContext } from '../../context/MyContext';

export default function OrdersTab({ orders, stats, onUpdateOrderStatus }) {
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUserEmail, setSelectedUserEmail] = useState('all');
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [newOrderAlert, setNewOrderAlert] = useState(false);
  const { user, users, showNotification } = useContext(MyContext);

  // Yangi buyurtmalarni kuzatish va bildirishnoma chiqarish
  useEffect(() => {
    if (orders && orders.length > 0) {
      const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
      const newOrders = orders.filter(order => {
        const orderDate = new Date(order.date);
        return orderDate > fiveMinutesAgo && !notifications.some(n => n.orderId === order.id);
      });
      
      if (newOrders.length > 0) {
        const newNotifs = newOrders.map(order => ({
          id: Date.now() + Math.random(),
          orderId: order.id,
          title: '🆕 Yangi buyurtma!',
          message: `#${order.id} - ${order.userName || order.userEmail || 'Noma\'lum'} - $${order.total?.toFixed(2)}`,
          time: new Date().toISOString(),
          read: false,
          type: 'new_order'
        }));
        
        setNotifications(prev => [...newNotifs, ...prev].slice(0, 20));
        setNewOrderAlert(true);
        setTimeout(() => setNewOrderAlert(false), 3000);
      }
    }
  }, [orders]);

  // Format date function
  const formatDate = (date) => {
    if (!date) return 'Noma\'lum';
    try {
      return new Date(date).toLocaleString('uz-UZ', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return date;
    }
  };

  // Get customer info
  const getCustomerInfo = (order) => {
    return {
      name: order.userName || order.user?.name || order.customerName || 'Noma\'lum',
      email: order.userEmail || order.user?.email || order.customerEmail || 'Email mavjud emas',
      phone: order.userPhone || order.phone || order.customerPhone || 'Telefon mavjud emas',
      address: order.address || order.deliveryAddress || 'Manzil mavjud emas',
      pickupLocation: order.pickupLocation || '',
      userId: order.userId || order.user?.id || 'Noma\'lum'
    };
  };

  // Barcha foydalanuvchilarning unique email list
  const userEmails = useMemo(() => {
    const emails = new Set();
    orders.forEach(order => {
      const customer = getCustomerInfo(order);
      if (customer.email && customer.email !== 'Email mavjud emas') {
        emails.add(customer.email);
      }
    });
    return ['all', ...Array.from(emails)];
  }, [orders]);

  // Filter orders
  const filteredOrders = useMemo(() => {
    let filtered = [...orders];
    
    if (selectedUserEmail !== 'all') {
      filtered = filtered.filter(order => {
        const customer = getCustomerInfo(order);
        return customer.email === selectedUserEmail;
      });
    }
    
    filtered = filtered.filter(order => {
      const customer = getCustomerInfo(order);
      const matchesSearch = 
        order.id?.toString().toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.phone.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesSearch;
    });
    
    if (filterStatus !== 'all') {
      filtered = filtered.filter(order => order.status === filterStatus);
    }
    
    return filtered;
  }, [orders, searchTerm, filterStatus, selectedUserEmail]);

  const getStatusBadge = (status) => {
    const styles = {
      completed: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
      shipped: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
    };

    const icons = {
      completed: <FiCheckCircle />,
      pending: <FiClock />,
      cancelled: <FiXCircle />,
      shipped: <FiTruck />
    };

    const labels = {
      completed: '✅ Bajarilgan',
      pending: '⏳ Kutilmoqda',
      cancelled: '❌ Bekor qilingan',
      shipped: '🚚 Yetkazilmoqda'
    };

    return {
      className: styles[status] || styles.pending,
      icon: icons[status] || icons.pending,
      label: labels[status] || status
    };
  };

  // Statusni o'zgartirish funksiyasi
  const handleStatusChange = (orderId, newStatus) => {
    if (onUpdateOrderStatus) {
      onUpdateOrderStatus(orderId, newStatus);
      
      // Statusga qarab notification chiqarish
      if (newStatus === 'completed') {
        showNotification('✅ Buyurtma bajarilgan deb belgilandi!', 'success');
      } else if (newStatus === 'cancelled') {
        showNotification('❌ Buyurtma bekor qilindi!', 'warning');
      } else if (newStatus === 'shipped') {
        showNotification('🚚 Buyurtma yetkazilmoqda!', 'info');
      } else if (newStatus === 'pending') {
        showNotification('⏳ Buyurtma kutilmoqda holatiga o\'tkazildi', 'info');
      }
    }
  };

  // Umumiy statistika
  const allStats = useMemo(() => {
    const totalOrders = orders.length;
    const pendingOrders = orders.filter(o => o.status === 'pending').length;
    const completedOrders = orders.filter(o => o.status === 'completed').length;
    const cancelledOrders = orders.filter(o => o.status === 'cancelled').length;
    const shippedOrders = orders.filter(o => o.status === 'shipped').length;
    const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
    const uniqueUsers = new Set(orders.map(o => o.userEmail || o.userId)).size;
    
    return {
      totalOrders,
      pendingOrders,
      completedOrders,
      cancelledOrders,
      shippedOrders,
      totalRevenue,
      uniqueUsers
    };
  }, [orders]);

  // Tanlangan foydalanuvchi statistikasi
  const selectedUserStats = useMemo(() => {
    if (selectedUserEmail === 'all') {
      return allStats;
    }
    const userOrders = filteredOrders;
    const pending = userOrders.filter(o => o.status === 'pending').length;
    const completed = userOrders.filter(o => o.status === 'completed').length;
    const cancelled = userOrders.filter(o => o.status === 'cancelled').length;
    const shipped = userOrders.filter(o => o.status === 'shipped').length;
    const totalRevenue = userOrders.reduce((sum, o) => sum + (o.total || 0), 0);
    
    return {
      totalOrders: userOrders.length,
      pendingOrders: pending,
      completedOrders: completed,
      cancelledOrders: cancelled,
      shippedOrders: shipped,
      totalRevenue: totalRevenue,
      uniqueUsers: 1
    };
  }, [filteredOrders, selectedUserEmail]);

  const markNotificationRead = (notifId) => {
    setNotifications(prev => prev.map(n => 
      n.id === notifId ? { ...n, read: true } : n
    ));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="space-y-6">
      {/* Yangi buyurtma alert */}
      {newOrderAlert && (
        <div className="fixed top-20 right-4 z-50 animate-slide-in">
          <div className="bg-gradient-to-r from-[#FFD700] to-emerald-500 text-gray-900 rounded-xl shadow-2xl p-4 flex items-center gap-3 border border-white/20">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center animate-pulse">
              <FiBell className="text-xl" />
            </div>
            <div>
              <p className="font-bold text-sm">Yangi buyurtma qabul qilindi!</p>
              <p className="text-xs opacity-80">Buyurtmalar bo'limini tekshiring</p>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-3xl font-black bg-gradient-to-r from-[#FFD700] to-emerald-500 bg-clip-text text-transparent">
            Buyurtmalar Boshqaruvi
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            {selectedUserEmail === 'all' 
              ? `Jami ${allStats.totalOrders} ta buyurtma, ${allStats.uniqueUsers} ta foydalanuvchi`
              : `Mijoz: ${selectedUserEmail} | ${selectedUserStats.totalOrders} ta buyurtma`
            }
          </p>
        </div>
        
        {/* Bildirishnoma tugmasi */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-3 bg-white/10 hover:bg-white/20 rounded-xl transition border border-white/20"
          >
            <FiBell className="text-xl text-[#FFD700]" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">
                {unreadCount}
              </span>
            )}
          </button>
          
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-[#1E293B] rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50">
              <div className="p-4 bg-gradient-to-r from-[#FFD700] to-emerald-500 text-gray-900 font-bold flex justify-between items-center">
                <span>Bildirishnomalar</span>
                <button onClick={() => setShowNotifications(false)} className="text-gray-900/70 hover:text-gray-900">
                  ✕
                </button>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="p-6 text-center text-gray-500">
                    <FiBell className="mx-auto text-3xl mb-2 opacity-30" />
                    <p className="text-sm">Hech qanday bildirishnoma yo'q</p>
                  </div>
                ) : (
                  notifications.map(notif => (
                    <div 
                      key={notif.id} 
                      className={`p-4 border-b border-gray-100 dark:border-gray-700 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50 transition ${!notif.read ? 'bg-[#FFD700]/5' : ''}`}
                      onClick={() => markNotificationRead(notif.id)}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-2 h-2 rounded-full mt-2 ${!notif.read ? 'bg-[#FFD700] animate-pulse' : 'bg-gray-300'}`} />
                        <div className="flex-1">
                          <p className="font-semibold text-sm text-gray-800 dark:text-white">{notif.title}</p>
                          <p className="text-xs text-gray-500 mt-1">{notif.message}</p>
                          <p className="text-xs text-gray-400 mt-1">{formatDate(notif.time)}</p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
        <StatCard 
          title="Jami Buyurtmalar" 
          value={selectedUserStats.totalOrders}
          color="from-[#FFD700] to-emerald-500"
          icon={<FiShoppingBag />}
        />
        <StatCard 
          title="Kutilmoqda" 
          value={selectedUserStats.pendingOrders}
          color="from-yellow-500 to-orange-500"
          icon={<FiClock />}
          highlight={selectedUserStats.pendingOrders > 0}
        />
        <StatCard 
          title="Yetkazilmoqda" 
          value={selectedUserStats.shippedOrders || 0}
          color="from-blue-500 to-blue-600"
          icon={<FiTruck />}
        />
        <StatCard 
          title="Bajarilgan" 
          value={selectedUserStats.completedOrders}
          color="from-green-500 to-emerald-500"
          icon={<FiCheckCircle />}
        />
        <StatCard 
          title="Bekor qilingan" 
          value={selectedUserStats.cancelledOrders}
          color="from-red-500 to-red-600"
          icon={<FiXCircle />}
        />
        <StatCard 
          title="Daromad" 
          value={`$${selectedUserStats.totalRevenue?.toFixed(2) || '0.00'}`}
          color="from-[#FFD700] to-emerald-500"
          icon={<FiDollarSign />}
        />
      </div>

      {/* Filters */}
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-[#FFD700] to-emerald-500 rounded-2xl blur opacity-0 group-hover:opacity-30 transition"></div>
        <div className="relative bg-white dark:bg-[#1E293B] rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex-1 min-w-[200px] relative">
              <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="ID, mijoz, email yoki telefon..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#FFD700] dark:bg-gray-700 dark:text-white"
              />
            </div>
            
            <div className="min-w-[200px] relative">
              <FiUsers className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <select
                value={selectedUserEmail}
                onChange={(e) => setSelectedUserEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#FFD700] dark:bg-gray-700 dark:text-white appearance-none"
              >
                <option value="all">👥 Barcha foydalanuvchilar</option>
                {userEmails.filter(e => e !== 'all').map(email => (
                  <option key={email} value={email}>📧 {email}</option>
                ))}
              </select>
            </div>
            
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[#FFD700] dark:bg-gray-700 dark:text-white"
            >
              <option value="all">📋 Barcha statuslar</option>
              <option value="pending">⏳ Kutilmoqda</option>
              <option value="shipped">🚚 Yetkazilmoqda</option>
              <option value="completed">✅ Bajarilgan</option>
              <option value="cancelled">❌ Bekor qilingan</option>
            </select>
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-[#FFD700] to-emerald-500 rounded-2xl blur opacity-0 group-hover:opacity-30 transition"></div>
        <div className="relative bg-white dark:bg-[#1E293B] rounded-2xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-[#FFD700] to-emerald-500 text-gray-900">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold">ID</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Mijoz</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Aloqa</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Mahsulotlar</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Jami</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Sana</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold">Amallar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="px-6 py-12 text-center text-gray-500">
                      <div className="flex flex-col items-center gap-2">
                        <FiPackage className="text-4xl opacity-30" />
                        <p className="text-lg font-medium text-gray-600 dark:text-gray-400">
                          Hech qanday buyurtma topilmadi
                        </p>
                        <p className="text-sm text-gray-400 dark:text-gray-500">
                          {selectedUserEmail === 'all' 
                            ? 'Hali hech qanday buyurtma mavjud emas'
                            : `${selectedUserEmail} uchun hali buyurtma mavjud emas`
                          }
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map(order => {
                    const customer = getCustomerInfo(order);
                    const statusBadge = getStatusBadge(order.status);

                    return (
                      <React.Fragment key={order.id}>
                        <tr 
                          className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition cursor-pointer"
                          onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                        >
                          <td className="px-6 py-4 font-bold text-gray-900 dark:text-white">#{order.id}</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FFD700] to-emerald-500 flex items-center justify-center text-white text-sm font-bold">
                                {customer.name.charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <p className="font-medium text-gray-900 dark:text-white text-sm">{customer.name}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{customer.userId}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                                <FiPhone className="text-xs text-gray-400" />
                                <a href={`tel:${customer.phone}`} className="hover:text-[#FFD700] transition">
                                  {customer.phone}
                                </a>
                              </div>
                              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                                <FiMail className="text-xs text-gray-400" />
                                <a href={`mailto:${customer.email}`} className="hover:text-[#FFD700] transition truncate max-w-[150px]">
                                  {customer.email}
                                </a>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-block bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full text-xs font-semibold text-gray-800 dark:text-gray-200">
                              {order.items?.length || 0} ta
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className="font-bold text-[#FFD700] text-lg">
                              ${order.total?.toFixed(2) || '0.00'}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1 w-fit ${statusBadge.className}`}>
                              {statusBadge.icon}
                              {statusBadge.label}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                            {formatDate(order.date)}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setExpandedOrder(expandedOrder === order.id ? null : order.id);
                              }}
                              className="p-2 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-lg hover:bg-[#FFD700] hover:text-gray-900 transition"
                            >
                              <FiEye className="text-sm" />
                            </button>
                          </td>
                        </tr>

                        {/* Expanded Order Details */}
                        {expandedOrder === order.id && (
                          <tr className="bg-gray-50 dark:bg-gray-800/50">
                            <td colSpan="8" className="px-6 py-6">
                              <OrderDetails 
                                order={order} 
                                customer={customer}
                                onUpdateStatus={handleStatusChange}
                              />
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

// Order Details Component
function OrderDetails({ order, customer, onUpdateStatus }) {
  const [currentStatus, setCurrentStatus] = useState(order.status || 'pending');
  
  const getStatusBadge = (status) => {
    const styles = {
      completed: 'bg-green-100 text-green-700 border-green-200',
      pending: 'bg-yellow-100 text-yellow-700 border-yellow-200',
      cancelled: 'bg-red-100 text-red-700 border-red-200',
      shipped: 'bg-blue-100 text-blue-700 border-blue-200'
    };
    return styles[status] || styles.pending;
  };

  const handleStatusChange = (newStatus) => {
    setCurrentStatus(newStatus);
    onUpdateStatus(order.id, newStatus);
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Customer Info */}
        <div className="p-5 bg-white dark:bg-gray-700/30 rounded-xl border border-gray-200 dark:border-gray-600">
          <h4 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <FiUser className="text-[#FFD700]" />
            Mijoz Ma'lumotlari
          </h4>
          <div className="space-y-3">
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Ism</p>
              <p className="font-medium text-gray-900 dark:text-white">{customer.name}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Email</p>
              <p className="font-medium text-gray-900 dark:text-white break-all">{customer.email}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Telefon</p>
              <p className="font-medium text-gray-900 dark:text-white">{customer.phone}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Foydalanuvchi ID</p>
              <p className="font-mono text-sm bg-gray-100 dark:bg-gray-600 px-2 py-1 rounded text-gray-900 dark:text-white">
                {customer.userId}
              </p>
            </div>
          </div>
        </div>

        {/* Delivery Info */}
        <div className="p-5 bg-white dark:bg-gray-700/30 rounded-xl border border-gray-200 dark:border-gray-600">
          <h4 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <FiMapPin className="text-[#FFD700]" />
            Yetkazib Berish
          </h4>
          <div className="space-y-3">
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Yetkazib berish usuli</p>
              <p className="font-medium text-gray-900 dark:text-white">
                {order.deliveryMethod === 'delivery' ? '🚚 Yetkazib berish' : '🏠 Olib ketish'}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">To'lov usuli</p>
              <p className="font-medium text-gray-900 dark:text-white">
                {order.paymentMethod === 'cash' ? '💵 Naqd pul' : '💳 Plastik karta'}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Manzil</p>
              <p className="font-medium text-gray-900 dark:text-white">{customer.address || 'Mavjud emas'}</p>
            </div>
            {customer.pickupLocation && (
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Olib Ketish Punkti</p>
                <p className="font-medium text-gray-900 dark:text-white">{customer.pickupLocation}</p>
              </div>
            )}
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Status</p>
              <div className="flex flex-wrap gap-2 mt-2">
                <button
                  onClick={() => handleStatusChange('pending')}
                  className={`px-3 py-2 rounded-lg text-sm font-bold transition flex items-center gap-1 ${
                    currentStatus === 'pending'
                      ? 'bg-yellow-500 text-white'
                      : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                  }`}
                >
                  <FiClock /> Kutilmoqda
                </button>
                <button
                  onClick={() => handleStatusChange('shipped')}
                  className={`px-3 py-2 rounded-lg text-sm font-bold transition flex items-center gap-1 ${
                    currentStatus === 'shipped'
                      ? 'bg-blue-500 text-white'
                      : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                  }`}
                >
                  <FiTruck /> Yetkazilmoqda
                </button>
                <button
                  onClick={() => handleStatusChange('completed')}
                  className={`px-3 py-2 rounded-lg text-sm font-bold transition flex items-center gap-1 ${
                    currentStatus === 'completed'
                      ? 'bg-green-500 text-white'
                      : 'bg-green-100 text-green-700 hover:bg-green-200'
                  }`}
                >
                  <FiCheckCircle /> Bajarilgan
                </button>
                <button
                  onClick={() => handleStatusChange('cancelled')}
                  className={`px-3 py-2 rounded-lg text-sm font-bold transition flex items-center gap-1 ${
                    currentStatus === 'cancelled'
                      ? 'bg-red-500 text-white'
                      : 'bg-red-100 text-red-700 hover:bg-red-200'
                  }`}
                >
                  <FiXCircle /> Bekor qilingan
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Items */}
      {order.items && order.items.length > 0 && (
        <div className="p-5 bg-white dark:bg-gray-700/30 rounded-xl border border-gray-200 dark:border-gray-600">
          <h4 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <FiPackage className="text-[#FFD700]" />
            Buyurtma Tarkibi ({order.items.length} ta)
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-600/20 rounded-lg border border-gray-200 dark:border-gray-600">
                <img 
                  src={item.thumbnail || item.image} 
                  alt={item.title} 
                  className="w-12 h-12 object-cover rounded-lg"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/48?text=No'; }}
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm text-gray-900 dark:text-white truncate">{item.title}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {item.quantity || 1} x ${item.price?.toFixed(2) || '0.00'}
                  </p>
                  {item.author && (
                    <p className="text-xs text-gray-400">{item.author}</p>
                  )}
                </div>
                <span className="font-bold text-[#FFD700] text-sm whitespace-nowrap">
                  ${((item.price || 0) * (item.quantity || 1)).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Order Summary */}
      <div className="flex justify-end">
        <div className="p-5 bg-gradient-to-r from-[#FFD700]/10 to-emerald-500/10 rounded-xl border border-[#FFD700]/30 min-w-[250px]">
          <p className="text-xs text-gray-600 dark:text-gray-400">Buyurtma Summasi</p>
          <p className="text-3xl font-bold text-[#FFD700] my-2">${order.total?.toFixed(2) || '0.00'}</p>
          <div className="text-xs text-gray-500 dark:text-gray-400">
            <p>{order.items?.length || 0} ta mahsulot</p>
            <p>{new Date(order.date).toLocaleDateString('uz-UZ')}</p>
            {order.deliveryMethod === 'delivery' && (
              <p className="mt-1 text-emerald-500">🚚 Yetkazib berish: 2 kun ichida</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Stat Card Component
function StatCard({ title, value, color, icon, highlight }) {
  return (
    <div className="relative group">
      <div className={`absolute -inset-0.5 bg-gradient-to-r ${color} rounded-xl blur opacity-0 group-hover:opacity-30 transition`}></div>
      <div className={`relative bg-white dark:bg-[#1E293B] rounded-xl p-5 shadow-lg border border-gray-200 dark:border-gray-700 ${
        highlight ? 'ring-2 ring-yellow-500 animate-pulse' : ''
      }`}>
        <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
        <div className="flex items-center justify-between mt-2">
          <p className={`text-2xl font-bold bg-gradient-to-r ${color} bg-clip-text text-transparent`}>
            {value}
          </p>
          {icon && (
            <div className={`p-3 rounded-lg bg-gradient-to-r ${color} text-white shadow-lg`}>
              {icon}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}