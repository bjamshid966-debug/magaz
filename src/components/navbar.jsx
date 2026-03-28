// src/components/Navbar.jsx
import { useState, useEffect, useRef, useContext } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MyContext } from '../context/MyContext';
import {
  FiSearch, FiMoon, FiSun, FiHeart, FiShoppingCart,
  FiUser, FiMenu, FiX, FiLogOut, FiSettings, FiGlobe,
  FiGift, FiTrendingUp
} from 'react-icons/fi';

export default function Navbar({ cartCount, setSavatOchiq, user, signOut }) {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const { darkMode, setDarkMode, products, addToRecentlyViewed } = useContext(MyContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [showHotDeals, setShowHotDeals] = useState(true);
  const langDropdownRef = useRef(null);
  const searchRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(event.target)) {
        setLangDropdownOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearchDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (searchTerm.length > 1) {
      const results = products.filter(p => 
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.author?.toLowerCase().includes(searchTerm.toLowerCase())
      ).slice(0, 8);
      setSearchResults(results);
      setShowSearchDropdown(true);
    } else {
      setShowSearchDropdown(false);
    }
  }, [searchTerm, products]);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('language', lng);
    setLangDropdownOpen(false);
  };

  const handleSearchSelect = (product) => {
    addToRecentlyViewed(product);
    navigate(`/manga/${product.id}`);
    setSearchTerm('');
    setShowSearchDropdown(false);
  };

  const scrollToSection = (sectionId) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const navLinks = [
    { name: 'Bosh sahifa', path: '/', isAnchor: false, icon: null },
    { name: 'Mashhur', path: 'popular', isAnchor: true, icon: FiTrendingUp },
    { name: 'Yangi', path: 'new', isAnchor: true, icon: null },
    { name: 'Kategoriyalar', path: '/categories', isAnchor: false, icon: null },
  ];

  const handleNavClick = (link) => {
    if (link.isAnchor) {
      scrollToSection(link.path);
    } else {
      navigate(link.path);
      setIsMenuOpen(false);
    }
  };

  const handleLogout = () => {
    signOut();
    setIsMenuOpen(false);
  };

  return (
    <>
      {/* Hot Deals Banner */}
      {showHotDeals && (
        <div className="fixed top-0 left-0 right-0 z-[60] bg-gradient-to-r from-[#FFD700] to-emerald-500 text-gray-900 py-2 text-center text-sm font-medium animate-pulse">
          <div className="flex items-center justify-center gap-4">
            <FiGift className="text-xl" />
            <span>🔥 HOT DEALS! 50% gacha chegirma - 3 kun qoldi!</span>
            <button 
              onClick={() => setShowHotDeals(false)}
              className="ml-2 text-gray-900 hover:text-white transition"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-black/80 backdrop-blur-xl shadow-2xl py-2 border-b border-white/10'
          : 'bg-transparent py-4'
      } ${showHotDeals ? 'mt-8' : ''}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div
              onClick={() => navigate('/')}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="relative">
                <div className="relative w-12 h-12 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#FDB931] flex items-center justify-center shadow-lg shadow-[#FFD700]/20 animate-glow-pulse">
                  <img 
                    src="https://e7.pngegg.com/pngimages/779/61/png-clipart-logo-idea-cute-eagle-leaf-logo-thumbnail.png" 
                    alt="Logo" 
                    className="w-10 h-10 object-contain"
                  />
                </div>
              </div>
              <span className="text-2xl font-black bg-gradient-to-r from-[#FFD700] to-[#C0C0C0] bg-clip-text text-transparent hidden sm:block">
                salam
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link, i) => (
                <button
                  key={i}
                  onClick={() => handleNavClick(link)}
                  className="px-4 py-2 rounded-xl text-white/80 hover:text-[#FFD700] hover:bg-white/10 transition flex items-center gap-2"
                >
                  {link.icon && <link.icon className="text-sm" />}
                  {link.name}
                </button>
              ))}
            </div>

            {/* Right Side Icons */}
            <div className="flex items-center gap-3">

              {/* Language Dropdown */}
              <div className="relative" ref={langDropdownRef}>
                <button
                  onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                  className="p-2.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white hover:border-[#FFD700] transition"
                >
                  <FiGlobe />
                </button>
                {langDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-32 bg-black/90 backdrop-blur-xl rounded-xl shadow-2xl border border-white/10 overflow-hidden z-50">
                    <button
                      onClick={() => changeLanguage('uz')}
                      className="w-full px-4 py-2 text-left hover:bg-white/10 transition text-sm text-white"
                    >
                      O‘zbek
                    </button>
                    <button
                      onClick={() => changeLanguage('ru')}
                      className="w-full px-4 py-2 text-left hover:bg-white/10 transition text-sm text-white"
                    >
                      Русский
                    </button>
                    <button
                      onClick={() => changeLanguage('en')}
                      className="w-full px-4 py-2 text-left hover:bg-white/10 transition text-sm text-white"
                    >
                      English
                    </button>
                  </div>
                )}
              </div>

              {/* Search with Dropdown */}
              <div className="relative" ref={searchRef}>
                <div className="relative hidden md:block">
                  <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" />
                  <input
                    type="text"
                    placeholder="Qidirish..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-48 lg:w-64 pl-10 pr-4 py-2.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl focus:border-[#FFD700] focus:outline-none text-white placeholder-white/50"
                  />
                </div>
                {showSearchDropdown && searchResults.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-black/90 backdrop-blur-xl rounded-xl shadow-2xl border border-white/10 overflow-hidden z-50 max-h-80 overflow-y-auto">
                    {searchResults.map(product => (
                      <button
                        key={product.id}
                        onClick={() => handleSearchSelect(product)}
                        className="w-full px-4 py-3 text-left hover:bg-white/10 transition flex items-center gap-3"
                      >
                        <img src={product.thumbnail} alt={product.title} className="w-10 h-10 object-cover rounded-lg" />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-white">{product.title}</p>
                          <p className="text-xs text-white/50">{product.category}</p>
                        </div>
                        <span className="text-sm font-bold text-[#FFD700]">${product.price}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Liked */}
              <Link
                to="/liked"
                className="relative p-2.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white hover:border-[#FFD700] transition"
              >
                <FiHeart />
              </Link>

              {/* Cart */}
              <button
                onClick={() => setSavatOchiq(true)}
                className="relative p-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 text-white hover:from-emerald-600 hover:to-emerald-700 transition shadow-glow-green"
              >
                <FiShoppingCart />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#FFD700] text-gray-900 text-xs font-bold rounded-full flex items-center justify-center border-2 border-white">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* User Menu */}
              <div className="relative">
                {user ? (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsMenuOpen(!isMenuOpen)}
                      className="flex items-center gap-2 p-1.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 hover:border-[#FFD700] transition"
                    >
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#FDB931] flex items-center justify-center text-gray-900 font-bold">
                        {user.name?.charAt(0).toUpperCase()}
                      </div>
                      <span className="hidden md:block text-sm font-medium text-white">
                        {user.name}
                      </span>
                    </button>

                    {isMenuOpen && (
                      <div className="absolute right-0 mt-2 w-48 bg-black/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/10 overflow-hidden z-50">
                        {user.role === 'admin' && (
                          <Link
                            to="/admin"
                            className="block px-4 py-3 text-left hover:bg-white/10 transition text-white"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            <FiSettings className="inline mr-2" /> Admin panel
                          </Link>
                        )}
                        <Link
                          to="/profile"
                          className="block px-4 py-3 text-left hover:bg-white/10 transition text-white"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          <FiUser className="inline mr-2" /> Profil
                        </Link>
                        <Link
                          to="/orders"
                          className="block px-4 py-3 text-left hover:bg-white/10 transition text-white"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          <FiShoppingCart className="inline mr-2" /> Buyurtmalar
                        </Link>
                        <button
                          onClick={handleLogout}
                          className="w-full px-4 py-3 text-left hover:bg-red-500/20 transition text-red-400"
                        >
                          <FiLogOut className="inline mr-2" /> Chiqish
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    to="/login"
                    className="px-5 py-2.5 bg-gradient-to-r from-[#FFD700] to-[#FDB931] text-gray-900 rounded-xl font-semibold hover:from-[#FDB931] hover:to-[#FFD700] transition shadow-glow-gold"
                  >
                    Kirish
                  </Link>
                )}
              </div>

              {/* Mobile Menu Button */}
              <button
                className="lg:hidden p-2.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white hover:border-[#FFD700] transition"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <FiX /> : <FiMenu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-black/90 backdrop-blur-xl border-t border-white/10 mt-2 shadow-2xl">
            <div className="p-4 space-y-2">
              {navLinks.map((link, i) => (
                <button
                  key={i}
                  onClick={() => handleNavClick(link)}
                  className="block w-full text-left py-3 px-4 rounded-xl hover:bg-white/10 transition text-white flex items-center gap-2"
                >
                  {link.icon && <link.icon className="text-sm" />}
                  {link.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>
    </>
  );
}