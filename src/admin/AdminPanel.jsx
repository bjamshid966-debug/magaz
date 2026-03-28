// src/admin/AdminPanel.jsx
import React, { useState, useContext, useMemo, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MyContext } from '../context/MyContext';
import { 
  FiGrid, FiPackage, FiShoppingBag, FiUsers, FiSettings,
  FiLogOut, FiEdit2, FiTrash2, FiSearch, FiMenu, FiHome,
  FiChevronDown, FiMessageCircle, FiAlertCircle, FiUser, FiLock,
  FiPlus, FiX, FiEye, FiStar, FiClock, FiDollarSign, FiTrendingUp,
  FiCalendar, FiTag, FiActivity, FiBell, FiMoon, FiSun, FiGift
} from 'react-icons/fi';

import OrdersTab from './components/OrdersTab';
import AddProductModal from './components/AddProductModal';
import EditProductModal from './components/EditProductModal';
import UserDetailsModal from './components/UserDetailsModal';
import DashboardTab from './components/DashboardTab';
import ProductsTab from './components/ProductsTab';
import UsersTab from './components/UsersTab';
import SettingsTab from './components/SettingsTab';

export default function AdminPanel() {
  const navigate = useNavigate();
  const { products, orders, signOut, deleteProduct, addProduct, updateProduct, user, showNotification, darkMode, setDarkMode } = useContext(MyContext);

  const isAdminUser = user && user.role === 'admin';
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const savedAuth = localStorage.getItem('adminAuth');
    return savedAuth === 'true' || isAdminUser;
  });
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [dateRange, setDateRange] = useState('week');
  const [selectedUser, setSelectedUser] = useState(null);
  const [showUserModal, setShowUserModal] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showHotDeals, setShowHotDeals] = useState(true);
  
  const [newProduct, setNewProduct] = useState({
    title: '',
    description: '',
    price: '',
    category: '',
    thumbnail: '',
    rating: 5,
    stock: 100,
    author: '',
    status: 'ongoing',
    chapters: 1,
    year: new Date().getFullYear(),
    discountPercentage: 0,
    material: 'Qog\'oz',
    dimensions: '14x21 sm'
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [uploading, setUploading] = useState(false);

  const [users, setUsers] = useState(() => JSON.parse(localStorage.getItem('users') || '[]'));

  useEffect(() => {
    if (orders.length > 0 && notifications.length === 0) {
      const latestOrder = orders[0];
      if (latestOrder && latestOrder.status === 'pending') {
        setNotifications(prev => [{
          id: Date.now(),
          type: 'order',
          title: 'Yangi buyurtma',
          message: `#${latestOrder.id} - ${latestOrder.userName}`,
          orderId: latestOrder.id,
          time: new Date().toISOString(),
          read: false
        }, ...prev]);
      }
    }
  }, [orders]);

  const stats = useMemo(() => {
    const today = new Date();
    const weekAgo = new Date(today);
    weekAgo.setDate(weekAgo.getDate() - 7);
    const monthAgo = new Date(today);
    monthAgo.setMonth(monthAgo.getMonth() - 1);
    
    const weeklyOrders = orders.filter(o => new Date(o.date) >= weekAgo);
    const monthlyOrders = orders.filter(o => new Date(o.date) >= monthAgo);
    
    const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
    const weeklyRevenue = weeklyOrders.reduce((sum, o) => sum + (o.total || 0), 0);
    const monthlyRevenue = monthlyOrders.reduce((sum, o) => sum + (o.total || 0), 0);
    
    const topProducts = [...products]
      .sort((a, b) => (b.views || 0) - (a.views || 0))
      .slice(0, 5);
    
    const categoryStats = products.reduce((acc, p) => {
      acc[p.category] = (acc[p.category] || 0) + 1;
      return acc;
    }, {});
    const popularCategories = Object.entries(categoryStats)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
    
    const recentActivities = [
      ...orders.slice(0, 3).map(o => ({ 
        type: 'order', 
        message: `Yangi buyurtma #${o.id}`, 
        time: '5 min oldin',
        icon: FiShoppingBag,
        color: 'from-emerald-500 to-emerald-600'
      })),
      ...products.slice(0, 2).map(p => ({ 
        type: 'product', 
        message: `${p.title} qo'shildi`, 
        time: '1 soat oldin',
        icon: FiPackage,
        color: 'from-[#FFD700] to-[#FDB931]'
      }))
    ];
    
    return {
      totalRevenue,
      totalOrders: orders.length,
      totalProducts: products.length,
      totalUsers: users.length,
      pendingOrders: orders.filter(o => o.status === 'pending').length,
      completedOrders: orders.filter(o => o.status === 'completed').length,
      cancelledOrders: orders.filter(o => o.status === 'cancelled').length,
      monthlyGrowth: monthlyRevenue === 0 ? 0 : ((weeklyRevenue / monthlyRevenue) * 100).toFixed(1),
      weeklyOrders: weeklyOrders.slice(0, 7),
      topProducts,
      recentActivities,
      revenueByMonth: [],
      popularCategories,
      userStats: {
        active: users.filter(u => u.status !== 'banned').length,
        banned: users.filter(u => u.status === 'banned').length,
        new: users.filter(u => new Date(u.createdAt) >= weekAgo).length
      }
    };
  }, [products, orders, users]);

  const categories = useMemo(() => ['all', ...new Set(products.map(p => p.category))], [products]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (loginForm.username === '1' && loginForm.password === '2') {
      setIsAuthenticated(true);
      setLoginError('');
      localStorage.setItem('adminAuth', 'true');
      showNotification('Admin panelga xush kelibsiz!', 'success');
    } else {
      setLoginError('Login yoki parol noto\'g\'ri');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('adminAuth');
    if (signOut) signOut();
    showNotification('Admin paneldan chiqildi', 'info');
    navigate('/');
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    const productToAdd = {
      ...newProduct,
      id: Date.now(),
      price: parseFloat(newProduct.price),
      rating: parseFloat(newProduct.rating),
      stock: parseInt(newProduct.stock),
      chapters: parseInt(newProduct.chapters),
      year: parseInt(newProduct.year),
      discountPercentage: parseFloat(newProduct.discountPercentage || 0),
      images: [newProduct.thumbnail],
      createdAt: new Date().toISOString(),
      views: 0,
      likes: 0
    };
    addProduct(productToAdd);
    setShowAddModal(false);
    setNewProduct({
      title: '', description: '', price: '', category: '', thumbnail: '',
      rating: 5, stock: 100, author: '', status: 'ongoing', chapters: 1,
      year: new Date().getFullYear(), discountPercentage: 0,
      material: 'Qog\'oz', dimensions: '14x21 sm'
    });
    setImagePreview(null);
    showNotification('Yangi manga muvaffaqiyatli qo\'shildi!', 'success');
  };

  const handleDeleteProduct = (id, title) => {
    if (window.confirm(`${title} mangasini o'chirishni xohlaysizmi?`)) {
      deleteProduct(id, title);
    }
  };

  const toggleUserBan = (userId) => {
    const updatedUsers = users.map(u => 
      u.id === userId 
        ? { ...u, status: u.status === 'banned' ? 'active' : 'banned' }
        : u
    );
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    showNotification(`Foydalanuvchi ${updatedUsers.find(u => u.id === userId)?.status === 'banned' ? 'bloklandi' : 'blokdan chiqarildi'}`, 'info');
  };

  const deleteUser = (userId, userName) => {
    if (window.confirm(`${userName} foydalanuvchisini o'chirishni xohlaysizmi?`)) {
      const updatedUsers = users.filter(u => u.id !== userId);
      setUsers(updatedUsers);
      localStorage.setItem('users', JSON.stringify(updatedUsers));
      showNotification(`${userName} o'chirildi`, 'success');
    }
  };

  const markNotificationRead = (notificationId) => {
    setNotifications(prev =>
      prev.map(n => n.id === notificationId ? { ...n, read: true } : n)
    );
  };

  const clearNotifications = () => {
    setNotifications([]);
    setShowNotifications(false);
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0F172A] to-[#1E293B] flex items-center justify-center p-4">
        <div className="relative w-full max-w-md">
          <div className="absolute inset-0 bg-gradient-to-r from-[#FFD700] to-emerald-500 rounded-3xl blur-3xl opacity-20 animate-pulse"></div>
          <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20">
            <div className="text-center mb-8">
              <div className="relative w-24 h-24 mx-auto mb-4">
                <div className="absolute inset-0 bg-gradient-to-r from-[#FFD700] to-emerald-500 rounded-2xl animate-spin-slow"></div>
                <div className="absolute inset-2 bg-black/50 backdrop-blur-md rounded-xl flex items-center justify-center">
                  <FiPackage className="text-4xl text-[#FFD700]" />
                </div>
              </div>
              <h2 className="text-4xl font-black bg-gradient-to-r from-[#FFD700] to-emerald-500 bg-clip-text text-transparent mb-2">
                Admin Panel
              </h2>
              <p className="text-white/60">Manga platformasini boshqaring</p>
            </div>
            
            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-white/80">Foydalanuvchi nomi</label>
                <div className="relative group">
                  <div className="relative">
                    <FiUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/40" />
                    <input
                      type="text"
                      value={loginForm.username}
                      onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                      className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-[#FFD700] transition"
                      placeholder="admin"
                    />
                  </div>
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="block text-sm font-medium text-white/80">Parol</label>
                <div className="relative group">
                  <div className="relative">
                    <FiLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/40" />
                    <input
                      type="password"
                      value={loginForm.password}
                      onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                      className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-[#FFD700] transition"
                      placeholder="••••••••"
                    />
                  </div>
                </div>
              </div>
              
              {loginError && (
                <div className="bg-red-500/20 border border-red-500/50 text-red-200 p-4 rounded-xl flex items-center gap-2">
                  <FiAlertCircle />
                  {loginError}
                </div>
              )}
              
              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-[#FFD700] to-emerald-500 text-gray-900 rounded-xl font-semibold hover:from-[#FDB931] hover:to-emerald-600 transition transform hover:scale-[1.02] active:scale-[0.98] shadow-xl"
              >
                Kirish
              </button>
            </form>

            <div className="mt-6 p-4 bg-white/5 rounded-xl border border-white/10">
              <p className="text-sm text-center text-white/60">
                <span className="font-bold text-[#FFD700]">Admin:</span> 1 / 2
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gradient-to-br from-[#F1F5F9] to-[#E2E8F0] dark:bg-gradient-to-br dark:from-[#0F172A] dark:to-[#1E293B] transition-colors duration-300">
        
        {/* Hot Deals Banner for Admin */}
        {showHotDeals && (
          <div className="fixed top-0 left-0 right-0 z-[60] bg-gradient-to-r from-[#FFD700] to-emerald-500 text-gray-900 py-2 text-center text-sm font-medium animate-pulse">
            <div className="flex items-center justify-center gap-4">
              <FiGift className="text-xl" />
              <span>🔥 ADMIN: 3 yangi buyurtma kutilmoqda! Tezroq ko'rib chiqing!</span>
              <button 
                onClick={() => setShowHotDeals(false)}
                className="ml-2 text-gray-900 hover:text-white transition"
              >
                ✕
              </button>
            </div>
          </div>
        )}

        {/* Header */}
        <header className={`bg-white/80 dark:bg-[#1E293B]/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50 ${showHotDeals ? 'mt-8' : ''}`}>
          <div className="px-6 h-20 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setSidebarOpen(!sidebarOpen)} 
                className="p-3 bg-white dark:bg-[#1E293B] rounded-xl border border-gray-200 dark:border-gray-700 hover:border-[#FFD700] transition"
              >
                <FiMenu className="text-gray-600 dark:text-gray-300" />
              </button>
              
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#FFD700] to-emerald-500 rounded-xl blur-lg opacity-50"></div>
                  <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-[#FFD700] to-emerald-500 flex items-center justify-center shadow-2xl">
                    <FiPackage className="text-gray-900 text-xl" />
                  </div>
                </div>
                <div>
                  <h1 className="text-2xl font-black bg-gradient-to-r from-[#FFD700] to-emerald-500 bg-clip-text text-transparent">
                    Admin Panel
                  </h1>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Boshqaruv paneli</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Dark Mode Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2.5 rounded-xl bg-white dark:bg-[#1E293B] border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-[#FFD700] transition"
              >
                {darkMode ? <FiSun className="text-[#FFD700]" /> : <FiMoon />}
              </button>

              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2.5 rounded-xl bg-white dark:bg-[#1E293B] border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-[#FFD700] transition"
                >
                  <FiBell />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-[#FFD700] to-emerald-500 text-gray-900 text-xs font-bold rounded-full flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </button>
                
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-[#1E293B] rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50">
                    <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                      <h3 className="font-semibold text-gray-800 dark:text-white">Bildirishnomalar</h3>
                      <button onClick={clearNotifications} className="text-xs text-[#FFD700] hover:underline">
                        Tozalash
                      </button>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <div className="p-8 text-center text-gray-500">
                          <FiBell className="mx-auto text-3xl mb-2 opacity-30" />
                          <p>Bildirishnomalar yo'q</p>
                        </div>
                      ) : (
                        notifications.map(notif => (
                          <div
                            key={notif.id}
                            onClick={() => {
                              markNotificationRead(notif.id);
                              if (notif.orderId) {
                                setActiveTab('orders');
                                setShowNotifications(false);
                              }
                            }}
                            className={`p-4 border-b border-gray-100 dark:border-gray-700 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50 transition ${
                              !notif.read ? 'bg-[#FFD700]/10' : ''
                            }`}
                          >
                            <div className="flex gap-3">
                              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-[#FFD700] to-emerald-500 flex items-center justify-center text-gray-900">
                                <FiShoppingBag />
                              </div>
                              <div className="flex-1">
                                <p className="font-medium text-gray-800 dark:text-white">{notif.title}</p>
                                <p className="text-sm text-gray-500">{notif.message}</p>
                                <p className="text-xs text-gray-400 mt-1">{new Date(notif.time).toLocaleTimeString()}</p>
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="hidden md:block relative">
                <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Qidirish..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-64 pl-12 pr-4 py-2.5 bg-white dark:bg-[#1E293B] border border-gray-200 dark:border-gray-700 rounded-xl focus:border-[#FFD700] focus:outline-none dark:text-white"
                />
              </div>

              <div className="relative">
                <button 
                  onClick={() => setShowProfileMenu(!showProfileMenu)} 
                  className="flex items-center gap-3 p-2 bg-white dark:bg-[#1E293B] rounded-xl border border-gray-200 dark:border-gray-700 hover:border-[#FFD700] transition"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FFD700] to-emerald-500 flex items-center justify-center text-gray-900 font-bold">
                    A
                  </div>
                  <div className="hidden md:block text-left">
                    <p className="text-sm font-medium text-gray-800 dark:text-white">Administrator</p>
                    <p className="text-xs text-gray-500">Super Admin</p>
                  </div>
                  <FiChevronDown className="text-gray-400" />
                </button>

                {showProfileMenu && (
                  <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-[#1E293B] rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50">
                    <div className="p-4 bg-gradient-to-r from-[#FFD700] to-emerald-500 text-gray-900">
                      <p className="font-bold">Administrator</p>
                      <p className="text-sm text-gray-800">admin@mangaworld.uz</p>
                    </div>
                    <div className="p-2">
                      <button 
                        onClick={() => setDarkMode(!darkMode)} 
                        className="w-full px-4 py-3 text-left hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition flex items-center gap-3"
                      >
                        {darkMode ? <FiSun className="text-[#FFD700]" /> : <FiMoon />}
                        <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
                      </button>
                      <button 
                        onClick={handleLogout} 
                        className="w-full px-4 py-3 text-left hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition flex items-center gap-3 text-red-600"
                      >
                        <FiLogOut />
                        <span>Chiqish</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Sidebar and Main Content */}
        <div className="flex">
          <aside className={`${sidebarOpen ? 'w-72' : 'w-24'} bg-white/80 dark:bg-[#1E293B]/80 backdrop-blur-xl border-r border-gray-200 dark:border-gray-700 min-h-screen transition-all duration-300 sticky top-20`}>
            <nav className="p-4 space-y-2">
              <button 
                onClick={() => setActiveTab('dashboard')} 
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                  activeTab === 'dashboard' 
                    ? 'bg-gradient-to-r from-[#FFD700] to-emerald-500 text-gray-900 shadow-lg' 
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <FiGrid className={!sidebarOpen ? 'mx-auto text-xl' : 'text-xl'} />
                {sidebarOpen && <span className="font-medium">Dashboard</span>}
              </button>

              <button 
                onClick={() => setActiveTab('products')} 
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                  activeTab === 'products' 
                    ? 'bg-gradient-to-r from-[#FFD700] to-emerald-500 text-gray-900 shadow-lg' 
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <FiPackage className={!sidebarOpen ? 'mx-auto text-xl' : 'text-xl'} />
                {sidebarOpen && <span className="font-medium">Mahsulotlar</span>}
                {sidebarOpen && <span className="ml-auto px-2 py-1 bg-white/20 rounded-lg text-xs">{products.length}</span>}
              </button>

              <button 
                onClick={() => setActiveTab('orders')} 
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                  activeTab === 'orders' 
                    ? 'bg-gradient-to-r from-[#FFD700] to-emerald-500 text-gray-900 shadow-lg' 
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <FiShoppingBag className={!sidebarOpen ? 'mx-auto text-xl' : 'text-xl'} />
                {sidebarOpen && <span className="font-medium">Buyurtmalar</span>}
                {sidebarOpen && stats.pendingOrders > 0 && (
                  <span className="ml-auto px-2 py-1 bg-gradient-to-r from-[#FFD700] to-emerald-500 text-gray-900 rounded-lg text-xs">{stats.pendingOrders}</span>
                )}
              </button>

              <button 
                onClick={() => setActiveTab('users')} 
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                  activeTab === 'users' 
                    ? 'bg-gradient-to-r from-[#FFD700] to-emerald-500 text-gray-900 shadow-lg' 
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <FiUsers className={!sidebarOpen ? 'mx-auto text-xl' : 'text-xl'} />
                {sidebarOpen && <span className="font-medium">Foydalanuvchilar</span>}
                {sidebarOpen && <span className="ml-auto px-2 py-1 bg-white/20 rounded-lg text-xs">{users.length}</span>}
              </button>

              <button 
                onClick={() => setActiveTab('settings')} 
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                  activeTab === 'settings' 
                    ? 'bg-gradient-to-r from-[#FFD700] to-emerald-500 text-gray-900 shadow-lg' 
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <FiSettings className={!sidebarOpen ? 'mx-auto text-xl' : 'text-xl'} />
                {sidebarOpen && <span className="font-medium">Sozlamalar</span>}
              </button>

              <div className="pt-4 mt-4 border-t border-gray-200 dark:border-gray-700">
                <Link 
                  to="/" 
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                >
                  <FiHome className={!sidebarOpen ? 'mx-auto text-xl' : 'text-xl'} />
                  {sidebarOpen && <span className="font-medium">Saytga qaytish</span>}
                </Link>
              </div>
            </nav>
          </aside>

          <main className="flex-1 p-8">
            {activeTab === 'dashboard' && (
              <DashboardTab
                stats={stats}
                products={products}
                orders={orders}
                dateRange={dateRange}
                setDateRange={setDateRange}
              />
            )}
            {activeTab === 'products' && (
              <ProductsTab
                products={products}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                selectedStatus={selectedStatus}
                setSelectedStatus={setSelectedStatus}
                categories={categories}
                onAddClick={() => setShowAddModal(true)}
                onEditClick={(product) => { setEditingProduct(product); setShowEditModal(true); }}
                onDeleteClick={handleDeleteProduct}
              />
            )}
            {activeTab === 'orders' && (
              <OrdersTab orders={orders} stats={stats} />
            )}
            {activeTab === 'users' && (
              <UsersTab
                users={users}
                onViewUser={(user) => { setSelectedUser(user); setShowUserModal(true); }}
                onToggleBan={toggleUserBan}
                onDeleteUser={deleteUser}
              />
            )}
            {activeTab === 'settings' && (
              <SettingsTab
                darkMode={darkMode}
                setDarkMode={setDarkMode}
                user={user}
              />
            )}
          </main>
        </div>
      </div>

      {/* Modals */}
      <AddProductModal
        show={showAddModal}
        onClose={() => setShowAddModal(false)}
        newProduct={newProduct}
        setNewProduct={setNewProduct}
        imagePreview={imagePreview}
        setImagePreview={setImagePreview}
        uploading={uploading}
        setUploading={setUploading}
        onAddProduct={handleAddProduct}
      />
      <EditProductModal
        show={showEditModal}
        onClose={() => setShowEditModal(false)}
        editingProduct={editingProduct}
        setEditingProduct={setEditingProduct}
        onUpdateProduct={updateProduct}
      />
      <UserDetailsModal
        show={showUserModal}
        onClose={() => setShowUserModal(false)}
        user={selectedUser}
      />
    </div>
  );
}