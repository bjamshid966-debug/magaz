import React, { useState, useEffect, useContext } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { MyProvider, MyContext } from './context/MyContext';
import Home from './page/Home';
import Detail from './page/Detail';
import NotFound from './page/NotFound';
import Admin from './admin/AdminPanel';
import LikedPage from './page/LikedPage';
import ProfilePage from './page/ProfilePage';
import OrdersPage from './page/OrdersPage';
import CheckoutPage from './page/CheckoutPage';
import Login from './page/login';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';

function NotificationToast() {
  const { notification } = useContext(MyContext);
  if (!notification || !notification.show) return null;

  const bgColor = notification.type === 'success' 
    ? 'from-yellow-500 to-emerald-500 text-gray-900' 
    : notification.type === 'error' 
    ? 'from-red-600 to-red-700 text-white' 
    : 'from-gray-700 to-gray-800 text-white';

  return (
    <div className="fixed top-20 left-4 right-4 md:left-auto md:right-4 md:w-96 z-50 animate-slide-in">
      <div className={`relative overflow-hidden rounded-xl shadow-2xl border bg-gradient-to-r ${bgColor}`}>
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
  );
}

function ScrollToTopButton() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const checkScroll = () => setShowScroll(window.pageYOffset > 300);
    window.addEventListener('scroll', checkScroll);
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  if (!showScroll) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-4 right-4 w-12 h-12 bg-gradient-to-r from-yellow-500 to-emerald-500 text-white rounded-full shadow-2xl flex items-center justify-center z-40 hover:scale-110 transition duration-300"
    >
      ↑
    </button>
  );
}

function AppContent() {
  const navigate = useNavigate();
  const { 
    darkMode, 
    setDarkMode, 
    user, 
    logoutUser,
    cart 
  } = useContext(MyContext);
  
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  const cartCount = cart ? cart.reduce((count, item) => count + (item.quantity || 1), 0) : 0;

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gray-50 dark:bg-[#0F172A] transition-colors duration-300">
        
        <NotificationToast />

        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          cartCount={cartCount}
          setSavatOchiq={setIsCartOpen}
          user={user}
          signOut={handleLogout}
        />

        <main className="pt-16 md:pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/produkt/:id" element={<Detail />} />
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
        <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        <ScrollToTopButton />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <MyProvider>
      <AppContent />
    </MyProvider>
  );
}