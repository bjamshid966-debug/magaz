// src/page/Home.jsx
import { useState, useContext, useEffect, useRef } from 'react';
import { MyContext } from '../context/MyContext';
import ProductCard from '../components/ProductCard';
import HeroBanner from '../components/HeroBanner';
import FeaturesSection from '../components/FeaturesSection';
import MarqueePromo from '../components/MarqueePromo';
import {
  FiSearch, FiFilter, FiChevronLeft, FiChevronRight,
  FiTrendingUp, FiStar, FiSliders, FiX
} from 'react-icons/fi';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [selectedSort, setSelectedSort] = useState('popularity');
  const [showFilters, setShowFilters] = useState(false);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(100);
  const [selectedRating, setSelectedRating] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const filterRef = useRef(null);

  const {
    products,
    loading,
    currentPage,
    itemsPerPage,
    setCurrentPage,
  } = useContext(MyContext);

  const genres = ['all', 'Shonen', 'Shojo', 'Seinen', 'Isekai', 'Romance', 'Action', 'Fantasy'];
  const ratings = ['all', '4+ star', '3+ star', '2+ star'];
  const statuses = ['all', 'ongoing', 'completed', 'hiatus'];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (filterRef.current && !filterRef.current.contains(event.target)) {
        setShowFilters(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesGenre = selectedGenre === 'all' || p.category === selectedGenre;

    let matchesRating = true;
    if (selectedRating === '4+ star') matchesRating = p.rating >= 4;
    else if (selectedRating === '3+ star') matchesRating = p.rating >= 3;
    else if (selectedRating === '2+ star') matchesRating = p.rating >= 2;

    const matchesStatus = selectedStatus === 'all' || p.status ===
      (selectedStatus === 'ongoing' ? 'ongoing' :
        selectedStatus === 'completed' ? 'completed' : 'hiatus');

    const matchesPrice = p.price >= minPrice && p.price <= maxPrice;

    return matchesSearch && matchesGenre && matchesRating && matchesStatus && matchesPrice;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (selectedSort) {
      case 'popularity': return (b.views || 0) - (a.views || 0);
      case 'rating': return b.rating - a.rating;
      case 'newest': return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
      case 'priceLow': return a.price - b.price;
      case 'priceHigh': return b.price - a.price;
      default: return 0;
    }
  });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProducts = sortedProducts.slice(indexOfFirstItem, indexOfLastItem);
  const totalPageCount = Math.ceil(sortedProducts.length / itemsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getPopularProducts = () => {
    return [...products].sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 8);
  };

  const getNewProducts = () => {
    return [...products].sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)).slice(0, 8);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#0F172A] to-[#1E293B] px-4 pt-20">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="bg-white/5 backdrop-blur-sm rounded-xl overflow-hidden animate-pulse">
              <div className="h-40 sm:h-48 md:h-56 bg-white/10"></div>
              <div className="p-3 space-y-2">
                <div className="h-4 bg-white/10 rounded w-3/4"></div>
                <div className="h-3 bg-white/10 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0F172A] via-[#1E293B] to-[#0F172A]">
      
      {/* Marquee Promo - Aylanib turadigan reklama */}
      <MarqueePromo />
      
      {/* Hero Banner */}
      <HeroBanner />

      {/* Features Section */}
      <FeaturesSection />

      {/* Popular Section */}
      <section id="popular" className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#FFD700] to-[#C0C0C0] bg-clip-text text-transparent flex items-center gap-2">
              <FiTrendingUp className="text-[#FFD700]" /> Mashhur mangalar
            </h2>
            <button className="text-sm text-[#FFD700] hover:text-[#FDB931] transition">
              Hammasini ko‘rish →
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
            {getPopularProducts().map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* New Section */}
      <section id="new" className="py-12 px-4 bg-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#FFD700] to-[#C0C0C0] bg-clip-text text-transparent flex items-center gap-2">
              <FiStar className="text-[#FFD700]" /> Yangi qo'shilganlar
            </h2>
            <button className="text-sm text-[#FFD700] hover:text-[#FDB931] transition">
              Hammasini ko‘rish →
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
            {getNewProducts().map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* All Products with Filters */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              Barcha mangalar
              <span className="text-sm ml-2 text-white/50">({sortedProducts.length})</span>
            </h2>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="px-4 py-2 bg-gradient-to-r from-[#FFD700] to-[#FDB931] text-gray-900 rounded-xl flex items-center gap-2 hover:from-[#FDB931] hover:to-[#FFD700] transition shadow-glow-gold"
            >
              <FiSliders /> {showFilters ? 'Yopish' : 'Filtrlash'}
            </button>
          </div>

          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative max-w-md">
              <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50" />
              <input
                type="text"
                placeholder="Manga nomi yoki muallif qidirish..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl focus:border-[#FFD700] focus:outline-none text-white placeholder-white/50"
              />
            </div>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div ref={filterRef} className="mb-8 p-6 bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-lg text-white">Filtrlash</h3>
                <button onClick={() => setShowFilters(false)} className="p-2 hover:bg-white/10 rounded-lg text-white">
                  <FiX />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-medium text-white/60 mb-1">Janr</label>
                  <select
                    value={selectedGenre}
                    onChange={(e) => setSelectedGenre(e.target.value)}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-sm text-white"
                  >
                    {genres.map(g => <option key={g} value={g}>{g === 'all' ? 'Barchasi' : g}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-white/60 mb-1">Reyting</label>
                  <select
                    value={selectedRating}
                    onChange={(e) => setSelectedRating(e.target.value)}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-sm text-white"
                  >
                    {ratings.map(r => <option key={r} value={r}>{r === 'all' ? 'Barchasi' : r}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-white/60 mb-1">Holati</label>
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-sm text-white"
                  >
                    {statuses.map(s => <option key={s} value={s}>{s === 'all' ? 'Barchasi' : s === 'ongoing' ? 'Davom etmoqda' : s === 'completed' ? 'Tugallangan' : 'Tanaffusda'}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-white/60 mb-1">
                    Narx: ${minPrice} - ${maxPrice}
                  </label>
                  <div className="flex gap-4">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={minPrice}
                      onChange={(e) => setMinPrice(Number(e.target.value))}
                      className="flex-1 accent-[#FFD700]"
                    />
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                      className="flex-1 accent-[#FFD700]"
                    />
                  </div>
                  <div className="flex justify-between text-xs text-white/40 mt-1">
                    <span>$0</span>
                    <span>$100</span>
                  </div>
                </div>

                <div className="sm:col-span-2 lg:col-span-4">
                  <label className="block text-xs font-medium text-white/60 mb-1">Saralash</label>
                  <select
                    value={selectedSort}
                    onChange={(e) => setSelectedSort(e.target.value)}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-sm text-white"
                  >
                    <option value="popularity">Eng mashhur</option>
                    <option value="rating">Eng yuqori reyting</option>
                    <option value="newest">Eng yangi</option>
                    <option value="priceLow">Narxi o‘sish bo‘yicha</option>
                    <option value="priceHigh">Narxi kamayish bo‘yicha</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Products Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
            {currentProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Pagination */}
          {totalPageCount > 1 && (
            <div className="flex justify-center items-center gap-1 sm:gap-2 mt-8">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center text-sm ${
                  currentPage === 1
                    ? 'bg-white/10 text-white/30 cursor-not-allowed'
                    : 'bg-white/20 text-white hover:bg-[#FFD700] hover:text-gray-900 transition'
                }`}
              >
                <FiChevronLeft />
              </button>

              {[...Array(Math.min(5, totalPageCount))].map((_, i) => {
                let pageNum;
                if (totalPageCount <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPageCount - 2) {
                  pageNum = totalPageCount - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }

                return (
                  <button
                    key={pageNum}
                    onClick={() => handlePageChange(pageNum)}
                    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg font-bold text-sm transition ${
                      currentPage === pageNum
                        ? 'bg-[#FFD700] text-gray-900 shadow-glow-gold'
                        : 'bg-white/20 text-white hover:bg-[#FFD700]/50 hover:text-gray-900'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPageCount}
                className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center text-sm ${
                  currentPage === totalPageCount
                    ? 'bg-white/10 text-white/30 cursor-not-allowed'
                    : 'bg-white/20 text-white hover:bg-[#FFD700] hover:text-gray-900 transition'
                }`}
              >
                <FiChevronRight />
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}