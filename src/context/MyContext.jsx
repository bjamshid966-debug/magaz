import React, { createContext, useState, useEffect, useCallback } from 'react';

export const MyContext = createContext();

export const MyProvider = ({ children }) => {
  // ========== STATE ==========
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('products');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('orders');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });
  
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('users');
    if (saved) return JSON.parse(saved);
    const defaultUsers = [{
      id: 1,
      name: 'Administrator',
      email: 'admin@salom.uz',
      password: '1234',
      role: 'admin',
      isAdmin: true,
      status: 'active',
      createdAt: new Date().toISOString()
    }];
    localStorage.setItem('users', JSON.stringify(defaultUsers));
    return defaultUsers;
  });
  
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });
  
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [likedProducts, setLikedProducts] = useState(() => {
    const saved = localStorage.getItem('likedProducts');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    const saved = localStorage.getItem('recentlyViewed');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(12);
  const [notification, setNotification] = useState({ show: false, message: '', type: 'success' });
  
  const [filters, setFilters] = useState({
    searchTerm: '',
    categories: [],
    minPrice: 0,
    maxPrice: 200,
    rating: 'all',
    status: 'all',
    sortBy: 'popularity'
  });

  // ========== PERSISTENCE ==========
  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);
  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);
  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    localStorage.setItem('likedProducts', JSON.stringify(likedProducts));
  }, [likedProducts]);
  useEffect(() => {
    localStorage.setItem('recentlyViewed', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  // ========== NOTIFICATION ==========
  const showNotification = useCallback((message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => setNotification({ show: false, message: '', type: 'success' }), 3000);
  }, []);

  // ========== FILTERED PRODUCTS ==========
  const filteredProducts = useCallback(() => {
    let result = [...products];
    if (filters.searchTerm) {
      const term = filters.searchTerm.toLowerCase();
      result = result.filter(p =>
        p.title?.toLowerCase().includes(term) ||
        p.author?.toLowerCase().includes(term) ||
        p.category?.toLowerCase().includes(term)
      );
    }
    if (filters.categories.length > 0) {
      result = result.filter(p => filters.categories.includes(p.category));
    }
    result = result.filter(p => {
      const price = p.discountPercentage ? p.price * (1 - p.discountPercentage / 100) : p.price;
      return price >= filters.minPrice && price <= filters.maxPrice;
    });
    if (filters.rating !== 'all') {
      result = result.filter(p => p.rating >= parseInt(filters.rating));
    }
    if (filters.status === 'inStock') {
      result = result.filter(p => p.stock > 0);
    } else if (filters.status === 'new') {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      result = result.filter(p => new Date(p.createdAt) > weekAgo);
    } else if (filters.status === 'discount') {
      result = result.filter(p => p.discountPercentage > 0);
    }
    switch (filters.sortBy) {
      case 'popularity': result.sort((a, b) => (b.views || 0) - (a.views || 0)); break;
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      case 'newest': result.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)); break;
      case 'priceLow': result.sort((a, b) => a.price - b.price); break;
      case 'priceHigh': result.sort((a, b) => b.price - a.price); break;
      default: break;
    }
    return result;
  }, [products, filters]);

  const resetFilters = useCallback(() => {
    setFilters({
      searchTerm: '',
      categories: [],
      minPrice: 0,
      maxPrice: 200,
      rating: 'all',
      status: 'all',
      sortBy: 'popularity'
    });
    setCurrentPage(1);
    showNotification('Filtrlar tozalandi', 'info');
  }, [showNotification]);

  // ========== CART ==========
  const addToCart = useCallback((product, quantity = 1) => {
    if (!user) {
      showNotification('Savatga qo\'shish uchun tizimga kiring!', 'error');
      return;
    }
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: (item.quantity || 1) + quantity } : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
    showNotification(`${product.title} savatga qo'shildi`, 'success');
  }, [user, showNotification]);

  const removeFromCart = useCallback((productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
    showNotification('Mahsulot savatdan olib tashlandi', 'info');
  }, [showNotification]);

  const updateCartQuantity = useCallback((productId, quantity) => {
    if (quantity <= 0) {
      setCart(prev => prev.filter(item => item.id !== productId));
    } else {
      setCart(prev => prev.map(item => item.id === productId ? { ...item, quantity } : item));
    }
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    showNotification('Savat tozalandi', 'info');
  }, [showNotification]);

  const getCartTotal = useCallback(() => {
    return cart.reduce((sum, item) => {
      const price = item.discountPercentage ? item.price * (1 - item.discountPercentage / 100) : item.price;
      return sum + price * (item.quantity || 1);
    }, 0);
  }, [cart]);

  const getCartCount = useCallback(() => {
    return cart.reduce((count, item) => count + (item.quantity || 1), 0);
  }, [cart]);

  // ========== LIKED ==========
  const toggleLike = useCallback((product) => {
    if (!user) {
      showNotification('Sevimlilarga qo\'shish uchun tizimga kiring!', 'error');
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
  }, [user, showNotification]);

  const isLiked = useCallback((productId) => {
    return likedProducts.some(item => item.id === productId);
  }, [likedProducts]);

  // ========== RECENTLY VIEWED ==========
  const addToRecentlyViewed = useCallback((product) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(item => item.id !== product.id);
      return [product, ...filtered].slice(0, 10);
    });
  }, []);

  // ========== AUTH ==========
  const loginUser = useCallback(async (email, password, googleUser = null, rememberMe = false) => {
    setLoading(true);
    try {
      let loggedInUser = null;
      let isAdmin = false;

      if (email === 'admin' && password === '1234') {
        loggedInUser = users.find(u => u.role === 'admin') || {
          id: 1,
          name: 'Administrator',
          email: 'admin@salom.uz',
          role: 'admin',
          isAdmin: true,
          createdAt: new Date().toISOString()
        };
        isAdmin = true;
      } else if (googleUser) {
        let existingUser = users.find(u => u.email === googleUser.email);
        if (!existingUser) {
          existingUser = {
            ...googleUser,
            id: Date.now(),
            role: 'user',
            isAdmin: false,
            createdAt: new Date().toISOString(),
            status: 'active'
          };
          setUsers(prev => [...prev, existingUser]);
        }
        loggedInUser = existingUser;
      } else {
        loggedInUser = users.find(u => u.email === email && u.password === password);
        if (!loggedInUser) throw new Error('Email yoki parol noto\'g\'ri!');
      }

      localStorage.setItem('user', JSON.stringify(loggedInUser));
      localStorage.setItem('isAdmin', loggedInUser.role === 'admin' ? 'true' : 'false');

      if (rememberMe && email && password) {
        localStorage.setItem('remembered_email', email);
        localStorage.setItem('remembered_password', password);
        localStorage.setItem('remember_me', 'true');
      } else if (!rememberMe) {
        localStorage.removeItem('remembered_email');
        localStorage.removeItem('remembered_password');
        localStorage.removeItem('remember_me');
      }

      setUser(loggedInUser);
      setLoading(false);
      showNotification(`Xush kelibsiz, ${loggedInUser.name}!`, 'success');
      return { success: true, user: loggedInUser, isAdmin: isAdmin || loggedInUser.role === 'admin' };
    } catch (error) {
      setLoading(false);
      showNotification(error.message, 'error');
      return { success: false, message: error.message };
    }
  }, [users, showNotification]);

  const registerUser = useCallback(async (userData, rememberMe = false) => {
    setLoading(true);
    try {
      const existingUser = users.find(u => u.email === userData.email);
      if (existingUser) throw new Error('Bu email bilan ro\'yxatdan o\'tilgan!');

      const newUser = {
        id: Date.now(),
        ...userData,
        role: 'user',
        isAdmin: false,
        createdAt: new Date().toISOString(),
        status: 'active'
      };

      setUsers(prev => [...prev, newUser]);
      localStorage.setItem('user', JSON.stringify(newUser));
      localStorage.setItem('isAdmin', 'false');

      if (rememberMe && userData.email && userData.password) {
        localStorage.setItem('remembered_email', userData.email);
        localStorage.setItem('remembered_password', userData.password);
        localStorage.setItem('remember_me', 'true');
      }

      setUser(newUser);
      setLoading(false);
      showNotification(`Ro\'yxatdan o\'tdingiz! Xush kelibsiz, ${newUser.name}!`, 'success');
      return { success: true, user: newUser };
    } catch (error) {
      setLoading(false);
      showNotification(error.message, 'error');
      return { success: false, message: error.message };
    }
  }, [users, showNotification]);

  const logoutUser = useCallback(() => {
    localStorage.removeItem('user');
    localStorage.removeItem('isAdmin');
    setUser(null);
    showNotification('Tizimdan chiqdingiz', 'info');
  }, [showNotification]);

  // ========== PRODUCT ==========
  const addProduct = useCallback((product) => {
    const newProduct = {
      ...product,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      views: 0,
      rating: product.rating || 5
    };
    setProducts(prev => [newProduct, ...prev]);
    showNotification(`${product.title} qo'shildi`, 'success');
  }, [showNotification]);

  const updateProduct = useCallback((id, updatedProduct) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updatedProduct, updatedAt: new Date().toISOString() } : p));
    showNotification('Mahsulot yangilandi', 'success');
  }, [showNotification]);

  const deleteProduct = useCallback((id, title) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    showNotification(`${title || 'Mahsulot'} o'chirildi`, 'success');
  }, [showNotification]);

  // ========== ORDER ==========
  const addOrder = useCallback((order) => {
    const newOrder = {
      ...order,
      id: `ORD-${Date.now()}`,
      date: new Date().toISOString(),
      status: order.status || 'pending',
      userId: user?.id
    };
    setOrders(prev => [newOrder, ...prev]);
    showNotification('Yangi buyurtma qabul qilindi', 'success');
    return newOrder;
  }, [user, showNotification]);

  const updateOrderStatus = useCallback((orderId, status) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status, updatedAt: new Date().toISOString() } : o));
    showNotification('Buyurtma holati yangilandi', 'success');
  }, [showNotification]);

  const updateOrder = useCallback((orderId, updatedData) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, ...updatedData } : o));
    showNotification('Buyurtma yangilandi', 'success');
  }, [showNotification]);

  const getUserOrders = useCallback(() => {
    if (!user) return [];
    return orders.filter(order => order.userId === user.id);
  }, [orders, user]);

  // ========== USER ==========
  const updateUserStatus = useCallback((userId, newStatus) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, status: newStatus } : u));
    showNotification('Foydalanuvchi holati yangilandi', 'success');
  }, [showNotification]);

  const deleteUser = useCallback((userId) => {
    setUsers(prev => prev.filter(u => u.id !== userId));
    showNotification('Foydalanuvchi o\'chirildi', 'success');
  }, [showNotification]);

  // ========== CHECKOUT ==========
  const checkout = useCallback((orderData) => {
    if (!user) {
      showNotification('Buyurtma berish uchun tizimga kiring!', 'error');
      return { success: false, message: 'Login required' };
    }
    if (cart.length === 0) {
      showNotification('Savat bo\'sh!', 'error');
      return { success: false, message: 'Cart is empty' };
    }
    const order = {
      items: [...cart],
      total: getCartTotal(),
      ...orderData,
      userId: user.id,
      userEmail: user.email,
      userName: user.name
    };
    addOrder(order);
    clearCart();
    showNotification('Buyurtma muvaffaqiyatli qabul qilindi!', 'success');
    return { success: true, order };
  }, [user, cart, addOrder, clearCart, getCartTotal, showNotification]);

  // ========== INITIAL PRODUCTS ==========
  useEffect(() => {
    if (products.length === 0) {
      const fetchProducts = async () => {
        try {
          const response = await fetch('https://dummyjson.com/products?limit=50');
          const data = await response.json();
          const categories = ['Shonen', 'Shojo', 'Seinen', 'Isekai', 'Romance', 'Action', 'Fantasy'];
          const authors = ['Masashi Kishimoto', 'Eiichiro Oda', 'Hajime Isayama', 'Kohei Horikoshi', 'Tite Kubo'];
          const formatted = data.products.map((item, index) => ({
            id: item.id,
            title: item.title,
            description: item.description,
            thumbnail: item.thumbnail,
            images: item.images,
            price: item.price,
            discountPercentage: item.discountPercentage || 0,
            rating: item.rating,
            stock: item.stock,
            category: categories[index % categories.length],
            author: authors[index % authors.length],
            status: 'ongoing',
            views: Math.floor(Math.random() * 10000),
            chapters: Math.floor(Math.random() * 200) + 20,
            year: 2015 + Math.floor(Math.random() * 8),
            createdAt: new Date(Date.now() - Math.random() * 10000000000).toISOString()
          }));
          setProducts(formatted);
        } catch (error) {
          console.error('Fetch error:', error);
        }
      };
      fetchProducts();
    }
  }, [products.length]);

  // ========== VALUE ==========
  const value = {
    products, setProducts,
    orders, setOrders,
    user, setUser,
    users, setUsers,
    cart, setCart,
    likedProducts, setLikedProducts,
    recentlyViewed, setRecentlyViewed,
    darkMode, setDarkMode,
    loading, setLoading,
    currentPage, setCurrentPage,
    itemsPerPage,
    filters, setFilters,
    filteredProducts: filteredProducts(),
    notification,
    showNotification,
    addProduct, updateProduct, deleteProduct,
    addOrder, updateOrderStatus, updateOrder, getUserOrders,
    updateUserStatus, deleteUser,
    loginUser, registerUser, logoutUser,
    addToCart, removeFromCart, updateCartQuantity, clearCart, getCartTotal, getCartCount,
    toggleLike, isLiked,
    addToRecentlyViewed,
    resetFilters,
    checkout
  };

  return <MyContext.Provider value={value}>{children}</MyContext.Provider>;
};