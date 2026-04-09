import React, { useState, useContext, useMemo, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MyContext } from '../context/MyContext';
import { 
  FiGrid, FiPackage, FiShoppingBag, FiUsers, FiSettings,
  FiLogOut, FiEdit2, FiTrash2, FiSearch, FiMenu, FiHome,
  FiChevronDown, FiAlertCircle, FiUser, FiLock,
  FiPlus, FiX, FiEye, FiStar, FiClock, FiDollarSign, FiTrendingUp,
  FiCalendar, FiTag, FiActivity, FiBell, FiMoon, FiSun, FiPackage as FiBoxIcon,
  FiTruck, FiMapPin, FiCheckCircle, FiXCircle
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
  const { 
    products, 
    orders, 
    signOut, 
    deleteProduct, 
    addProduct, 
    updateProduct, 
    user, 
    showNotification, 
    darkMode, 
    setDarkMode,
    users: contextUsers,
    updateUserStatus,
    deleteUser: deleteUserFromContext,
    updateOrder,
    addOrder
  } = useContext(MyContext);

  // Auth management
  const isAdminUser = user && user.role === 'admin';
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const savedAuth = localStorage.getItem('adminAuth');
    return savedAuth === 'true' || isAdminUser;
  });
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');

  // Tab and UI states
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
  const [usersSearchTerm, setUsersSearchTerm] = useState('');
  
  // New product form state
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

  const users = contextUsers || [];

  // Load notifications from pending orders
  useEffect(() => {
    if (orders && orders.length > 0) {
      const pendingOrders = orders.filter(o => o.status === 'pending');
      if (pendingOrders.length > 0 && notifications.length === 0) {
        const notifList = pendingOrders.slice(0, 5).map(order => ({
          id: `notif-${order.id}`,
          type: 'order',
          title: 'Yangi buyurtma',
          message: `#${order.id} - ${order.userName || 'Noma\'lum'} - $${order.total?.toFixed(2)}`,
          orderId: order.id,
          time: order.date,
          read: false
        }));
        setNotifications(notifList);
      }
    }
  }, [orders, notifications.length]);

  // Calculate statistics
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
        message: `Buyurtma #${o.id} - ${o.userName || 'Noma\'lum'}`, 
        time: o.date ? new Date(o.date).toLocaleTimeString('uz-UZ') : 'Vaqt noma\'lum',
        icon: FiShoppingBag,
        color: 'from-yellow-500 to-emerald-500'
      })),
      ...products.slice(0, 2).map(p => ({ 
        type: 'product', 
        message: `${p.title} qo'shildi`, 
        time: p.createdAt ? new Date(p.createdAt).toLocaleTimeString('uz-UZ') : '1 soat oldin',
        icon: FiBoxIcon,
        color: 'from-purple-600 to-pink-600'
      }))
    ];
    
    const activeUsers = users.filter(u => u.status !== 'banned').length;
    const bannedUsers = users.filter(u => u.status === 'banned').length;
    const newUsers = users.filter(u => {
      if (!u.createdAt) return false;
      return new Date(u.createdAt) >= weekAgo;
    }).length;
    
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
        active: activeUsers,
        banned: bannedUsers,
        new: newUsers
      }
    };
  }, [products, orders, users]);

  const categories = useMemo(() => ['all', ...new Set(products.map(p => p.category))], [products]);

  // Login handler
  const handleLogin = (e) => {
    e.preventDefault();
    if (loginForm.username === '1' && loginForm.password === '2') {
      setIsAuthenticated(true);
      localStorage.setItem('adminAuth', 'true');
      setLoginForm({ username: '', password: '' });
      setLoginError('');
      showNotification('Admin paneliga xush kelibsiz!', 'success');
    } else {
      setLoginError('Login yoki parol noto\'g\'ri!');
    }
  };

  // Product handlers
  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newProduct.title || !newProduct.description || !newProduct.price || !newProduct.category || !newProduct.thumbnail) {
      showNotification('Barcha qatorlarni to\'ldiring!', 'error');
      return;
    }
    addProduct(newProduct);
    setNewProduct({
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
    setImagePreview(null);
    setShowAddModal(false);
  };

  const handleDeleteProduct = (id, title) => {
    if (window.confirm(`${title} o'chirilsinmi?`)) {
      deleteProduct(id, title);
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setShowEditModal(true);
  };

  const handleUpdateProduct = (id, updatedProduct) => {
    updateProduct(id, updatedProduct);
    setShowEditModal(false);
  };

  // User handlers
  const toggleUserBan = (userId) => {
    const user = users.find(u => u.id === userId);
    if (user) {
      const newStatus = user.status === 'banned' ? 'active' : 'banned';
      updateUserStatus(userId, newStatus);
    }
  };

  const deleteUser = (userId, userName) => {
    if (window.confirm(`${userName} o'chirilsinmi?`)) {
      deleteUserFromContext(userId);
    }
  };

  const handleViewUser = (user) => {
    setSelectedUser(user);
    setShowUserModal(true);
  };

  // Logout handler
  const handleLogout = () => {
    signOut();
    setIsAuthenticated(false);
    navigate('/admin');
  };

  // Order status handler
  const handleUpdateOrderStatus = (orderId, newStatus) => {
    const order = orders.find(o => o.id === orderId);
    if (order) {
      updateOrder(orderId, { status: newStatus });
    }
  };

  // Login UI
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-500 via-emerald-500 to-blue-600 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <FiLock className="text-white text-2xl" />
              </div>
              <h1 className="text-3xl font-black bg-gradient-to-r from-yellow-500 to-emerald-500 bg-clip-text text-transparent">
                Admin Panel
              </h1>
              <p className="text-gray-500 dark:text-gray-400 mt-2">salom Dukoni Admin</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                  Login
                </label>
                <input
                  type="text"
                  value={loginForm.username}
                  onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                  placeholder="Login kiriting"
                  className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:border-yellow-500 focus:outline-none dark:bg-slate-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                  Parol
                </label>
                <input
                  type="password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                  placeholder="Parol kiriting"
                  className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:border-yellow-500 focus:outline-none dark:bg-slate-700 dark:text-white"
                />
              </div>

              {loginError && (
                <div className="p-3 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-xl flex items-center gap-2">
                  <FiAlertCircle /> {loginError}
                </div>
              )}

              <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                Test: Login: <span className="font-bold">1</span> | Parol: <span className="font-bold">2</span>
              </p>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-yellow-500 to-emerald-500 text-gray-900 rounded-xl font-bold hover:from-yellow-600 hover:to-emerald-600 transition transform hover:scale-105 shadow-lg"
              >
                Kirish
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // Main Admin Panel UI
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0F172A]">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-[#1E293B]/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition"
            >
              <FiMenu className="text-xl" />
            </button>
            <div>
              <h1 className="text-2xl font-black bg-gradient-to-r from-yellow-500 to-emerald-500 bg-clip-text text-transparent">
                Salom Dukoni
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">Admin Dashboard</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition"
              >
                <FiBell className="text-xl" />
                {stats.pendingOrders > 0 && (
                  <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white rounded-full text-xs font-bold flex items-center justify-center">
                    {stats.pendingOrders}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-[#1E293B] rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50 max-h-96 overflow-y-auto">
                  <div className="p-4 bg-gradient-to-r from-yellow-500 to-emerald-500 text-gray-900 font-bold">
                    Bildirishnomalar ({stats.pendingOrders})
                  </div>
                  <div className="p-2 space-y-2">
                    {notifications.length === 0 ? (
                      <div className="p-4 text-center text-gray-500 text-sm">
                        Hech qanday bildirishnoma yo'q
                      </div>
                    ) : (
                      notifications.map(notif => (
                        <div key={notif.id} className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition cursor-pointer">
                          <p className="font-medium text-sm text-gray-800 dark:text-white">{notif.title}</p>
                          <p className="text-xs text-gray-500 mt-1">{notif.message}</p>
                          <p className="text-xs text-gray-400 mt-1">
                            {notif.time ? new Date(notif.time).toLocaleTimeString('uz-UZ') : 'Vaqt noma\'lum'}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Menu */}
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-yellow-500 to-emerald-500 flex items-center justify-center text-white font-bold">
                  A
                </div>
                <FiChevronDown className="text-gray-400" />
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-[#1E293B] rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50">
                  <div className="p-4 bg-gradient-to-r from-yellow-500 to-emerald-500 text-gray-900">
                    <p className="font-bold">Administrator</p>
                    <p className="text-xs opacity-75">admin@salom.uz</p>
                  </div>
                  <div className="p-2">
                    <button 
                      onClick={handleLogout} 
                      className="w-full px-4 py-3 text-left hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition flex items-center gap-3 text-red-600 dark:text-red-400"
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

      <div className="flex">
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? 'w-72' : 'w-24'} bg-white/80 dark:bg-[#1E293B]/80 backdrop-blur-xl border-r border-gray-200 dark:border-gray-700 min-h-screen transition-all duration-300 sticky top-20`}>
          <nav className="p-4 space-y-2">
            <NavButton 
              active={activeTab === 'dashboard'} 
              icon={<FiGrid />}
              label="Dashboard"
              onClick={() => setActiveTab('dashboard')}
              sidebarOpen={sidebarOpen}
              badge={stats.pendingOrders > 0 ? stats.pendingOrders : null}
            />

            <NavButton 
              active={activeTab === 'products'} 
              icon={<FiPackage />}
              label="Mahsulotlar"
              onClick={() => setActiveTab('products')}
              sidebarOpen={sidebarOpen}
              badge={products.length}
            />

            <NavButton 
              active={activeTab === 'orders'} 
              icon={<FiShoppingBag />}
              label="Buyurtmalar"
              onClick={() => setActiveTab('orders')}
              sidebarOpen={sidebarOpen}
              badge={stats.pendingOrders > 0 ? stats.pendingOrders : null}
            />

            <NavButton 
              active={activeTab === 'users'} 
              icon={<FiUsers />}
              label="Foydalanuvchilar"
              onClick={() => setActiveTab('users')}
              sidebarOpen={sidebarOpen}
              badge={users.length}
            />

            <NavButton 
              active={activeTab === 'settings'} 
              icon={<FiSettings />}
              label="Sozlamalar"
              onClick={() => setActiveTab('settings')}
              sidebarOpen={sidebarOpen}
            />

            <div className="pt-4 mt-4 border-t border-gray-200 dark:border-gray-700">
              <Link 
                to="/" 
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
              >
                <FiHome className={!sidebarOpen ? 'mx-auto text-xl' : 'text-xl'} />
                {sidebarOpen && <span className="font-medium text-sm">Saytga qaytish</span>}
              </Link>
            </div>
          </nav>
        </aside>

        {/* Main Content */}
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
              onEditClick={handleEditProduct}
              onDeleteClick={handleDeleteProduct}
            />
          )}
          {activeTab === 'orders' && (
            <OrdersTab 
              orders={orders} 
              stats={stats}
              onUpdateOrderStatus={handleUpdateOrderStatus}
            />
          )}
          {activeTab === 'users' && (
            <UsersTab
              users={users}
              searchTerm={usersSearchTerm}
              setSearchTerm={setUsersSearchTerm}
              onViewUser={handleViewUser}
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
        onUpdateProduct={handleUpdateProduct}
      />
      <UserDetailsModal
        show={showUserModal}
        onClose={() => setShowUserModal(false)}
        user={selectedUser}
      />
    </div>
  );
}

// Navigation Button Component
function NavButton({ active, icon, label, onClick, sidebarOpen, badge }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${
        active 
          ? 'bg-gradient-to-r from-yellow-500 to-emerald-500 text-gray-900 shadow-lg' 
          : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
      }`}
    >
      <span className={!sidebarOpen ? 'mx-auto text-xl' : 'text-xl'}>
        {icon}
      </span>
      {sidebarOpen && (
        <>
          <span className="font-medium text-sm">{label}</span>
          {badge && (
            <span className={`ml-auto px-2 py-1 rounded-lg text-xs font-bold ${
              active ? 'bg-white/20' : 'bg-yellow-500/20'
            }`}>
              {badge}
            </span>
          )}
        </>
      )}
    </button>
  );
}