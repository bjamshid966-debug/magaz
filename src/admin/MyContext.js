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
    if (saved) {
      return JSON.parse(saved);
    }
    // Default admin user
    const defaultUsers = [
      {
        id: 1,
        name: 'Administrator',
        email: 'admin@salom.uz',
        phone: '+998901234567',
        password: '1234',
        role: 'admin',
        isAdmin: true,
        status: 'active',
        createdAt: new Date().toISOString(),
        avatar: 'https://i.pravatar.cc/150?u=admin'
      }
    ];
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
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  
  // Filters
  const [filters, setFilters] = useState({
    searchTerm: '',
    categories: [],
    minPrice: 0,
    maxPrice: 200,
    rating: 'all',
    status: 'all',
    sortBy: 'popularity'
  });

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

  const showNotification = useCallback((message, type = 'info') => {
    console.log(`[${type.toUpperCase()}] ${message}`);
    // Toast/notification component will be called here
  }, []);

  const filteredProducts = useCallback(() => {
    let result = [...products];
    
    // Search term filter
    if (filters.searchTerm) {
      result = result.filter(p => 
        p.title?.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        p.author?.toLowerCase().includes(filters.searchTerm.toLowerCase())
      );
    }
    
    // Category filter
    if (filters.categories.length > 0) {
      result = result.filter(p => filters.categories.includes(p.category));
    }
    
    // Price filter
    result = result.filter(p => {
      const price = p.discountPercentage 
        ? p.price * (1 - p.discountPercentage / 100)
        : p.price;
      return price >= filters.minPrice && price <= filters.maxPrice;
    });
    
    // Rating filter
    if (filters.rating !== 'all') {
      result = result.filter(p => p.rating >= parseInt(filters.rating));
    }
    
    // Status filter
    if (filters.status === 'inStock') {
      result = result.filter(p => p.stock > 0);
    } else if (filters.status === 'new') {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      result = result.filter(p => new Date(p.createdAt) > weekAgo);
    } else if (filters.status === 'discount') {
      result = result.filter(p => p.discountPercentage > 0);
    }
    
    // Sort
    switch (filters.sortBy) {
      case 'popularity':
        result.sort((a, b) => (b.views || 0) - (a.views || 0));
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case 'priceLow':
        result.sort((a, b) => {
          const priceA = a.discountPercentage ? a.price * (1 - a.discountPercentage / 100) : a.price;
          const priceB = b.discountPercentage ? b.price * (1 - b.discountPercentage / 100) : b.price;
          return priceA - priceB;
        });
        break;
      case 'priceHigh':
        result.sort((a, b) => {
          const priceA = a.discountPercentage ? a.price * (1 - a.discountPercentage / 100) : a.price;
          const priceB = b.discountPercentage ? b.price * (1 - b.discountPercentage / 100) : b.price;
          return priceB - priceA;
        });
        break;
      default:
        break;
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

  const addToCart = useCallback((product, quantity = 1) => {
    setCart(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
    showNotification(`${product.title} savatga qo'shildi`, 'success');
  }, [showNotification]);
  
  const removeFromCart = useCallback((productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
    showNotification('Mahsulot savatdan olib tashlandi', 'info');
  }, [showNotification]);
  
  const updateCartQuantity = useCallback((productId, quantity) => {
    if (quantity <= 0) {
      setCart(prev => prev.filter(item => item.id !== productId));
    } else {
      setCart(prev => prev.map(item =>
        item.id === productId ? { ...item, quantity } : item
      ));
    }
  }, []);
  
  const clearCart = useCallback(() => {
    setCart([]);
    showNotification('Savat tozalandi', 'info');
  }, [showNotification]);
  
  const getCartTotal = useCallback(() => {
    return cart.reduce((total, item) => {
      const price = item.discountPercentage 
        ? item.price * (1 - item.discountPercentage / 100)
        : item.price;
      return total + price * item.quantity;
    }, 0);
  }, [cart]);
  
  const getCartCount = useCallback(() => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  }, [cart]);

  const toggleLike = useCallback((product) => {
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
  }, [showNotification]);
  
  const isLiked = useCallback((productId) => {
    return likedProducts.some(item => item.id === productId);
  }, [likedProducts]);

  // ========== RECENTLY VIEWED FUNCTIONS ==========
  const addToRecentlyViewed = useCallback((product) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(item => item.id !== product.id);
      return [product, ...filtered].slice(0, 10);
    });
  }, []);

  // ========== AUTH FUNCTIONS ==========
  const loginUser = useCallback(async (email, password, googleUser = null, rememberMe = false) => {
    setLoading(true);
    
    try {
      let loggedInUser = null;
      let isAdmin = false;
      
      // Admin login
      if (email === 'admin' && password === '1234') {
        loggedInUser = users.find(u => u.role === 'admin') || {
          id: 1,
          name: 'Administrator',
          email: 'admin@salom.uz',
          role: 'admin',
          isAdmin: true,
          avatar: 'https://i.pravatar.cc/150?u=admin',
          createdAt: new Date().toISOString()
        };
        isAdmin = true;
      }
      // Google login
      else if (googleUser) {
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
      }
      // Email login
      else {
        loggedInUser = users.find(u => u.email === email && u.password === password);
        if (!loggedInUser) {
          throw new Error('Email yoki parol noto\'g\'ri!');
        }
      }
      
      // Save user to localStorage
      localStorage.setItem('user', JSON.stringify(loggedInUser));
      if (loggedInUser.isAdmin || loggedInUser.role === 'admin') {
        localStorage.setItem('isAdmin', 'true');
      } else {
        localStorage.setItem('isAdmin', 'false');
      }
      
      // Save credentials if remember me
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
      // Check if user exists
      const existingUser = users.find(u => u.email === userData.email);
      if (existingUser) {
        throw new Error('Bu email bilan ro\'yxatdan o\'tilgan!');
      }
      
      const newUser = {
        id: Date.now(),
        ...userData,
        role: 'user',
        isAdmin: false,
        avatar: userData.avatar || `https://i.pravatar.cc/150?u=${Date.now()}`,
        createdAt: new Date().toISOString(),
        status: 'active'
      };
      
      setUsers(prev => [...prev, newUser]);
      localStorage.setItem('user', JSON.stringify(newUser));
      localStorage.setItem('isAdmin', 'false');
      
      // Save credentials if remember me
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
    // Don't remove remembered credentials
    setUser(null);
    showNotification('Tizimdan chiqdingiz', 'info');
    navigate('/');
  }, [showNotification, navigate]);

  // ========== PRODUCT FUNCTIONS ==========
  const addProduct = useCallback((product) => {
    const newProduct = {
      ...product,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      views: 0,
      rating: product.rating || 5,
      status: product.status || 'ongoing'
    };
    setProducts(prev => [newProduct, ...prev]);
    showNotification(`${product.title} qo'shildi`, 'success');
    return newProduct;
  }, [showNotification]);
  
  const updateProduct = useCallback((id, updatedProduct) => {
    setProducts(prev => prev.map(p => 
      p.id === id ? { ...p, ...updatedProduct, updatedAt: new Date().toISOString() } : p
    ));
    showNotification('Mahsulot yangilandi', 'success');
  }, [showNotification]);
  
  const deleteProduct = useCallback((id, title) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    showNotification(`${title || 'Mahsulot'} o'chirildi`, 'success');
  }, [showNotification]);

  // ========== ORDER FUNCTIONS ==========
  const addOrder = useCallback((order) => {
    const newOrder = {
      ...order,
      id: `ORD-${Date.now()}`,
      date: new Date().toISOString(),
      status: order.status || 'pending',
      total: order.total || 0,
      userId: user?.id
    };
    setOrders(prev => [newOrder, ...prev]);
    showNotification('Yangi buyurtma qabul qilindi', 'success');
    return newOrder;
  }, [showNotification, user]);
  
  const updateOrderStatus = useCallback((orderId, status) => {
    setOrders(prev => prev.map(o => 
      o.id === orderId ? { ...o, status, updatedAt: new Date().toISOString() } : o
    ));
    showNotification('Buyurtma holati yangilandi', 'success');
  }, [showNotification]);
  
  const deleteOrder = useCallback((id) => {
    setOrders(prev => prev.filter(o => o.id !== id));
    showNotification('Buyurtma o\'chirildi', 'warning');
  }, [showNotification]);
  
  const getUserOrders = useCallback(() => {
    if (!user) return [];
    return orders.filter(order => order.userId === user.id);
  }, [orders, user]);
  
  const getAllOrders = useCallback(() => {
    return orders;
  }, [orders]);

  // ========== USER FUNCTIONS ==========
  const updateUserStatus = useCallback((userId, newStatus) => {
    setUsers(prev => prev.map(u => 
      u.id === userId ? { ...u, status: newStatus, updatedAt: new Date().toISOString() } : u
    ));
    showNotification('Foydalanuvchi holati yangilandi', 'success');
  }, [showNotification]);
  
  const deleteUser = useCallback((userId) => {
    setUsers(prev => prev.filter(u => u.id !== userId));
    showNotification('Foydalanuvchi o\'chirildi', 'success');
  }, [showNotification]);
  
  const addUser = useCallback((userData) => {
    const newUser = {
      ...userData,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      status: userData.status || 'active',
      role: userData.role || 'user',
      isAdmin: false
    };
    setUsers(prev => [newUser, ...prev]);
    showNotification('Yangi foydalanuvchi qo\'shildi', 'success');
    return newUser;
  }, [showNotification]);
  
  const updateUser = useCallback((userId, updatedData) => {
    setUsers(prev => prev.map(u => 
      u.id === userId ? { ...u, ...updatedData, updatedAt: new Date().toISOString() } : u
    ));
    showNotification('Foydalanuvchi ma\'lumotlari yangilandi', 'success');
  }, [showNotification]);

  // ========== CHECKOUT FUNCTIONS ==========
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

  // ========== VALUE ==========
  const value = {
    // State
    products,
    orders,
    user,
    users,
    cart,
    likedProducts,
    recentlyViewed,
    darkMode,
    loading,
    currentPage,
    itemsPerPage,
    filters,
    filteredProducts: filteredProducts(),
    
    // Setters
    setDarkMode,
    setCart,
    setLikedProducts,
    setUser,
    setUsers,
    setOrders,
    setProducts,
    setCurrentPage,
    setFilters,
    
    // Functions
    showNotification,
    addProduct,
    updateProduct,
    deleteProduct,
    addOrder,
    updateOrderStatus,
    deleteOrder,
    getUserOrders,
    getAllOrders,
    updateUserStatus,
    deleteUser,
    addUser,
    updateUser,
    loginUser,
    registerUser,
    logoutUser,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    getCartTotal,
    getCartCount,
    toggleLike,
    isLiked,
    addToRecentlyViewed,
    resetFilters,
    checkout
  };

  return (
    <MyContext.Provider value={value}>
      {children}
    </MyContext.Provider>
  );
};