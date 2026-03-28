// src/App.jsx
import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { MyContext } from './context/MyContext';
import Home from './page/Home';
import Detail from './page/Detail';
import Login from './page/Login';
import NotFound from './page/NotFound';
import Admin from './admin/AdminPanel';
import LikedPage from './page/LikedPage';
import ProfilePage from './page/ProfilePage';
import OrdersPage from './page/OrdersPage';
import CheckoutPage from './page/CheckoutPage';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';

function App() {
  const navigate = useNavigate();

  // Dark Mode state
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved !== null ? JSON.parse(saved) : true;
  });

  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [likedProducts, setLikedProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(12);
  const [filters, setFilters] = useState({
    genre: 'all',
    minRating: 0,
    sortBy: 'newest'
  });
  const [notification, setNotification] = useState({
    show: false,
    message: '',
    type: 'success'
  });

  // Save dark mode
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  // Responsive items per page
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 640) setItemsPerPage(6);
      else if (width < 1024) setItemsPerPage(9);
      else setItemsPerPage(12);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Load data on mount
  useEffect(() => {
    loadFromLocalStorage();
    fetchProductsFromAPI();
  }, []);

  const loadFromLocalStorage = () => {
    try {
      const savedUser = localStorage.getItem('user');
      if (savedUser) setUser(JSON.parse(savedUser));

      const savedCart = localStorage.getItem('cart');
      if (savedCart) setCart(JSON.parse(savedCart));

      const savedRecent = localStorage.getItem('recentlyViewed');
      if (savedRecent) setRecentlyViewed(JSON.parse(savedRecent));

      const savedOrders = localStorage.getItem('orders');
      if (savedOrders) setOrders(JSON.parse(savedOrders));

      const savedLiked = localStorage.getItem('likedProducts');
      if (savedLiked) setLikedProducts(JSON.parse(savedLiked));
    } catch (error) {
      console.error('LocalStorage yuklashda xatolik:', error);
    }
  };

  const fetchProductsFromAPI = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://dummyjson.com/products?limit=100');
      const data = await response.json();

      const formattedProducts = data.products.map((item, index) => ({
        id: item.id,
        title: item.title,
        description: item.description,
        thumbnail: item.thumbnail,
        images: item.images,
        price: item.price,
        discountPercentage: item.discountPercentage || 0,
        rating: item.rating,
        stock: item.stock,
        brand: item.brand,
        category: item.category,
        author: ['Masashi Kishimoto', 'Eiichiro Oda', 'Hajime Isayama', 'Kohei Horikoshi'][index % 4],
        artist: ['Takeshi Obata', 'Boichi', 'Yusuke Murata'][index % 3],
        status: ['ongoing', 'completed', 'hiatus'][index % 3],
        views: Math.floor(Math.random() * 10000) + 1000,
        likes: Math.floor(Math.random() * 500),
        chapters: Math.floor(Math.random() * 200) + 20,
        year: 2015 + Math.floor(Math.random() * 8),
        material: ['Qog\'oz', 'Sifatli matbuot', 'Rangli bosma'][index % 3],
        dimensions: `${Math.floor(Math.random() * 20) + 10}x${Math.floor(Math.random() * 15) + 5} sm`,
        createdAt: new Date(Date.now() - Math.random() * 10000000000).toISOString()
      }));

      setProducts(formattedProducts);
    } catch (error) {
      console.error('API dan yuklashda xatolik:', error);
    } finally {
      setLoading(false);
    }
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: 'success' });
    }, 3000);
  };

  // Cart functions
  const addToCart = (product) => {
    if (!user) {
      showNotification('Mahsulot sotib olish uchun avval tizimga kiring!', 'error');
      navigate('/login');
      return;
    }

    setCart(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        showNotification(`${product.title} savatda allaqachon mavjud`, 'info');
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        );
      }
      showNotification(`${product.title} savatga qo'shildi`, 'success');
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId, productTitle) => {
    setCart(prev => prev.filter(item => item.id !== productId));
    showNotification(`${productTitle} savatdan olib tashlandi`, 'info');
  };

  const updateCartQuantity = (productId, quantity, productTitle) => {
    if (quantity <= 0) {
      removeFromCart(productId, productTitle);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    showNotification('Savat tozalandi', 'info');
  };

  const placeOrder = (orderData) => {
    const newOrder = {
      ...orderData,
      id: Date.now(),
      status: 'pending',
      date: new Date().toISOString()
    };
    setOrders(prev => [newOrder, ...prev]);
    if (orderData.items) {
      const orderItemIds = orderData.items.map(item => item.id);
      setCart(prev => prev.filter(item => !orderItemIds.includes(item.id)));
    }
    showNotification('✅ Buyurtmangiz muvaffaqiyatli qabul qilindi! Tez orada siz bilan bog‘lanamiz.', 'success');
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(prev =>
      prev.map(order =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
    const statusText = newStatus === 'pending' ? 'Kutilmoqda' : newStatus === 'completed' ? 'Yetkazildi' : 'Bekor qilingan';
    showNotification(`Buyurtma statusi "${statusText}" ga o‘zgartirildi`, 'success');
  };

  // Like functions
  const toggleLike = (product) => {
    if (!user) {
      showNotification('Sevimlilarga qo\'shish uchun tizimga kiring!', 'error');
      navigate('/login');
      return;
    }

    setLikedProducts(prev => {
      const exists = prev.some(item => item.id === product.id);
      if (exists) {
        showNotification(`${product.title} sevimlilardan olib tashlandi`, 'info');
        return prev.filter(item => item.id !== product.id);
      } else {
        showNotification(`${product.title} sevimlilarga qo'shildi`, 'success');
        return [...prev, product];
      }
    });
  };

  const addToRecentlyViewed = (product) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(item => item.id !== product.id);
      return [product, ...filtered].slice(0, 10);
    });
  };

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('recentlyViewed', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  useEffect(() => {
    localStorage.setItem('likedProducts', JSON.stringify(likedProducts));
  }, [likedProducts]);

  // Auth functions
  const registerUser = (userData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (userData.email !== 'bjamshid966@gmail.com' || userData.password !== 'jamshid2009') {
          resolve({ success: false, message: 'Roʻyxatdan oʻtish faqat maxsus foydalanuvchi uchun ruxsat etilgan.' });
          return;
        }

        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const exists = users.some(u => u.email === userData.email);
        if (exists) {
          resolve({ success: false, message: 'Bu email allaqachon roʻyxatdan oʻtgan' });
          return;
        }

        const newUser = {
          id: Date.now().toString(),
          ...userData,
          role: 'user',
          createdAt: new Date().toISOString(),
          avatar: `https://i.pravatar.cc/150?u=${Date.now()}`,
          status: 'active'
        };

        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        localStorage.setItem('user', JSON.stringify(newUser));
        setUser(newUser);
        showNotification('Muvaffaqiyatli roʻyxatdan oʻtdingiz!', 'success');
        resolve({ success: true });
      }, 2000);
    });
  };

  const loginUser = (email, password) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Admin login
        if (email === 'admin' && password === '1') {
          const adminUser = {
            id: 'admin',
            name: 'Administrator',
            email: 'admin@mangaworld.uz',
            role: 'admin',
            avatar: 'https://i.pravatar.cc/150?u=admin',
            status: 'active',
            createdAt: new Date().toISOString()
          };
          localStorage.setItem('user', JSON.stringify(adminUser));
          setUser(adminUser);
          showNotification('Xush kelibsiz, Admin!', 'success');
          resolve({ success: true, isAdmin: true });
          return;
        }

        // Regular user login
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
          localStorage.setItem('user', JSON.stringify(user));
          setUser(user);
          showNotification(`Xush kelibsiz, ${user.name}!`, 'success');
          resolve({ success: true, isAdmin: false });
        } else {
          resolve({ success: false, message: 'Email yoki parol noto‘g‘ri' });
        }
      }, 2000);
    });
  };

  const signOut = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('adminAuth');
    showNotification('Tizimdan chiqildi', 'info');
    navigate('/');
  };

  // Product CRUD
  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: Date.now(),
      views: 0,
      likes: 0,
      createdAt: new Date().toISOString()
    };
    setProducts(prev => [newProduct, ...prev]);
    showNotification('Yangi manga qo\'shildi!', 'success');
  };

  const updateProduct = (id, updatedProduct) => {
    setProducts(prev =>
      prev.map(item => (item.id === id ? { ...item, ...updatedProduct } : item))
    );
    showNotification('Manga ma\'lumotlari yangilandi!', 'success');
  };

  const deleteProduct = (id, title) => {
    if (window.confirm(`"${title}" mangasini o'chirishni xohlaysizmi?`)) {
      setProducts(prev => prev.filter(item => item.id !== id));
      showNotification('Manga o\'chirildi', 'success');
    }
  };

  const totalPages = Math.ceil(products.length / itemsPerPage);
  const cartTotal = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);

  const contextValue = {
    products,
    setProducts,
    loading,
    fetchProductsFromAPI,
    user,
    setUser,
    registerUser,
    loginUser,
    signOut,
    cart,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    placeOrder,
    updateOrderStatus,
    cartCount: cart.length,
    cartTotal,
    recentlyViewed,
    addToRecentlyViewed,
    likedProducts,
    toggleLike,
    likedCount: likedProducts.length,
    currentPage,
    setCurrentPage,
    itemsPerPage,
    totalPages,
    filters,
    setFilters,
    orders,
    orderCount: orders.length,
    showNotification,
    addProduct,
    updateProduct,
    deleteProduct,
    darkMode,
    setDarkMode
  };

  return (
    <MyContext.Provider value={contextValue}>
      <div className={darkMode ? 'dark' : ''}>
        <div className="min-h-screen bg-[#F1F5F9] dark:bg-[#0F172A] text-[#1E293B] dark:text-[#F8FAFC] transition-colors duration-300">
          
          {/* Notification Toast */}
          {notification.show && (
            <div className="fixed top-20 left-4 right-4 md:left-auto md:right-4 md:w-96 z-50 animate-slide-in">
              <div className={`relative overflow-hidden rounded-xl shadow-2xl border ${
                notification.type === 'success' 
                  ? 'bg-gradient-to-r from-[#FFD700] to-emerald-500 text-gray-900'
                  : notification.type === 'error'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-700 text-white'
              }`}>
                <div className="relative px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                      {notification.type === 'success' ? '✓' : notification.type === 'error' ? '✗' : 'ℹ'}
                    </div>
                    <p className="text-sm font-medium flex-1">{notification.message}</p>
                  </div>
                  <div className="absolute bottom-0 left-0 h-1 bg-white/30 animate-progress"></div>
                </div>
              </div>
            </div>
          )}

          <Navbar
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            cartCount={cart.length}
            setSavatOchiq={setIsCartOpen}
            user={user}
            signOut={signOut}
          />

          <main className="pt-16 md:pt-20">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/manga/:id" element={<Detail />} />
              <Route path="/login" element={<Login />} />
              <Route path="/liked" element={<LikedPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/orders" element={<OrdersPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/admin/*" element={<Admin />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          <Footer />

          <CartDrawer 
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
          />

          <ScrollToTopButton />
        </div>
      </div>
    </MyContext.Provider>
  );
}

// Scroll to top button component
function ScrollToTopButton() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      if (!showScroll && window.pageYOffset > 300) {
        setShowScroll(true);
      } else if (showScroll && window.pageYOffset <= 300) {
        setShowScroll(false);
      }
    };
    window.addEventListener('scroll', checkScroll);
    return () => window.removeEventListener('scroll', checkScroll);
  }, [showScroll]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!showScroll) return null;

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-4 right-4 w-12 h-12 bg-gradient-to-r from-[#FFD700] to-emerald-500 text-white rounded-full shadow-2xl flex items-center justify-center z-40 hover:scale-110 transition duration-300"
    >
      ↑
    </button>
  );
}

// Add global styles
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from { transform: translateY(-100%); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }
  @keyframes progress {
    from { width: 100%; }
    to { width: 0%; }
  }
  .animate-slide-in { animation: slideIn 0.3s ease-out; }
  .animate-progress { animation: progress 3s linear forwards; }
  
  .shadow-glow-gold {
    box-shadow: 0 0 20px rgba(255, 215, 0, 0.3);
    transition: box-shadow 0.3s ease;
  }
  .shadow-glow-gold:hover {
    box-shadow: 0 0 30px rgba(255, 215, 0, 0.5);
  }
  .shadow-glow-green {
    box-shadow: 0 0 20px rgba(16, 185, 129, 0.3);
    transition: box-shadow 0.3s ease;
  }
  .shadow-glow-green:hover {
    box-shadow: 0 0 30px rgba(16, 185, 129, 0.5);
  }
  
  .line-clamp-1 {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
  }
  .line-clamp-2 {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }
  .line-clamp-3 {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
  }
`;
document.head.appendChild(style);

export default App;