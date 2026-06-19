import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, Inbox, SlidersHorizontal } from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS, CATEGORIES } from '../data';

interface ShopViewProps {
  onProductClick: (product: Product) => void;
  categoryFilter: string;
  setCategoryFilter: (category: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function ShopView({
  onProductClick,
  categoryFilter,
  setCategoryFilter,
  searchQuery,
  setSearchQuery
}: ShopViewProps) {
  // Local reactive filters
  const [maxPrice, setMaxPrice] = useState<number>(3500);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [onSaleOnly, setOnSaleOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>('featured');
  const [showMobileFilters, setShowMobileFilters] = useState<boolean>(false);

  // Compute products list
  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    // Category Filter
    if (categoryFilter !== 'All Products' && categoryFilter !== 'Bütün Məhsullar') {
      result = result.filter(p => p.category === categoryFilter);
    }

    // Search Query (case-insensitive)
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    // Max Price
    result = result.filter(p => p.price <= maxPrice);

    // In Stock Only
    if (inStockOnly) {
      result = result.filter(p => p.stockStatus === 'In Stock' || p.stockStatus === 'Low Stock');
    }

    // On Sale Only (has originalPrice and originalPrice > price)
    if (onSaleOnly) {
      result = result.filter(p => p.originalPrice && p.originalPrice > p.price);
    }

    // Sort By Logics
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'featured') {
      // isFeatured first
      result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }

    return result;
  }, [categoryFilter, searchQuery, maxPrice, inStockOnly, onSaleOnly, sortBy]);

  const clearFilters = () => {
    setCategoryFilter('All Products');
    setSearchQuery('');
    setMaxPrice(3500);
    setInStockOnly(false);
    setOnSaleOnly(false);
    setSortBy('featured');
  };

  return (
    <div className="py-6" id="shopView">
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* 1. Sidebar Panel (Hidden on Mobile, sticky on Desktop) */}
        <aside className="hidden lg:block w-72 shrink-0">
          <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-6 sticky top-28 space-y-6 shadow-sm">
            <div className="flex justify-between items-center pb-2 border-b border-slate-205 dark:border-slate-800">
              <h5 className="font-sans font-bold text-slate-900 dark:text-white flex items-center gap-2 text-sm text-uppercase tracking-wider">
                <SlidersHorizontal className="h-4 w-4 text-indigo-650 dark:text-indigo-400" /> Filtrlər
              </h5>
              <button
                onClick={clearFilters}
                className="text-xs font-semibold text-indigo-650 dark:text-indigo-400 hover:underline cursor-pointer"
              >
                Sıfırla
              </button>
            </div>

            {/* Category selection */}
            <div className="space-y-3">
              <h6 className="font-sans font-bold text-[10px] text-slate-500 dark:text-slate-500 uppercase tracking-widest text-left">
                Məhsul Kateqoriyası
              </h6>
              <div className="flex flex-col gap-1">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategoryFilter(cat)}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
                      categoryFilter === cat
                        ? 'bg-indigo-600 text-white font-semibold shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/45'
                    }`}
                  >
                    {cat === 'All Products' ? 'Bütün Məhsullar' : cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Price slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <h6 className="font-sans font-bold text-[10px] text-slate-500 dark:text-slate-500 uppercase tracking-widest text-left">
                  Maksimum Qiymət
                </h6>
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                  {maxPrice} AZN
                </span>
              </div>
              <input
                type="range"
                min="100"
                max="3500"
                step="100"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>100 AZN</span>
                <span>3500 AZN</span>
              </div>
            </div>

            {/* Availability checkboxes */}
            <div className="space-y-3">
              <h6 className="font-sans font-bold text-[10px] text-slate-500 dark:text-slate-500 uppercase tracking-widest text-left">
                Mövcudluq Vəziyyəti
              </h6>
              <div className="space-y-2 text-left">
                <label className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-400 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="accent-indigo-600 rounded border-slate-300 dark:border-slate-800 h-4 w-4"
                  />
                  <span>Yalnız anbarda olanlar</span>
                </label>

                <label className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-400 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={onSaleOnly}
                    onChange={(e) => setOnSaleOnly(e.target.checked)}
                    className="accent-indigo-600 rounded border-slate-300 dark:border-slate-800 h-4 w-4"
                  />
                  <span>Yalnız endirimli məhsullar</span>
                </label>
              </div>
            </div>

          </div>
        </aside>

        {/* 2. Main Shop Product Grid Arena */}
        <main className="flex-1 space-y-6">
          
          {/* Top Info sorting bar */}
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-slate-50 dark:bg-slate-900/30 border border-slate-200/60 dark:border-slate-800/60 p-4 rounded-2xl shadow-sm">
            <div className="flex items-center gap-2 text-xs text-slate-550 dark:text-slate-400">
              <span>Məhsul nəticələri:</span>
              <span className="font-bold text-slate-900 dark:text-white bg-slate-205 dark:bg-slate-800/80 px-2.5 py-1 rounded-full">{filteredProducts.length} cihaz</span>
              {categoryFilter !== 'All Products' && categoryFilter !== 'Bütün Məhsullar' && (
                <span className="bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-bold px-2.5 py-1 rounded-full">{categoryFilter}</span>
              )}
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              {/* Mobile Filter trigger */}
              <button
                onClick={() => setShowMobileFilters(!showMobileFilters)}
                className="lg:hidden flex items-center justify-center gap-1 px-4 py-2 bg-slate-200 dark:bg-slate-800 rounded-full text-xs font-semibold cursor-pointer grow select-none hover:bg-slate-300 transition-colors"
              >
                <Filter className="h-3.5 w-3.5" /> Filtrlər
              </button>

              <div className="flex items-center gap-2 grow sm:grow-0">
                <span className="text-xs text-slate-500 text-nowrap hidden sm:inline">Sıralama:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 px-3 py-1.5 text-xs rounded-full outline-none w-full sm:w-44 focus:ring-2 focus:ring-indigo-500/30 text-slate-805 dark:text-white cursor-pointer font-medium"
                >
                  <option value="featured">Seçilmişlər (Öncə)</option>
                  <option value="price-low">Qiymət: Ucuzdan Bahaya</option>
                  <option value="price-high">Qiymət: Bahadan Ucuza</option>
                  <option value="rating">Reytinq Nisbətinə Görə</option>
                </select>
              </div>
            </div>
          </div>

          {/* Collapsible Mobile Filters Drawer */}
          {showMobileFilters && (
            <div className="lg:hidden bg-slate-50 dark:bg-slate-900/60 border border-slate-200 p-5 rounded-2xl space-y-4 shadow-inner text-left">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider">Filtrləri tənzimlə</span>
                <button onClick={clearFilters} className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">Sıfırla</button>
              </div>

              {/* Mobile Categories dropdown */}
              <div className="space-y-1.5">
                <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Məhsul Kateqoriyası</label>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 px-3 py-2 text-xs rounded-xl text-slate-800 dark:text-white focus:outline-none"
                >
                  {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat === 'All Products' ? 'Bütün Məhsullar' : cat}</option>)}
                </select>
              </div>

              {/* Price limits */}
              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Maksimum Qiymət</label>
                  <span className="text-xs font-bold text-indigo-650 dark:text-indigo-400">{maxPrice} AZN</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="3500"
                  step="100"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>

              {/* Controls */}
              <div className="flex flex-col gap-2 pt-1">
                <label className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="accent-indigo-600 h-3.5 w-3.5"
                  />
                  <span>Yalnız anbarda olanlar</span>
                </label>
                <label className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={onSaleOnly}
                    onChange={(e) => setOnSaleOnly(e.target.checked)}
                    className="accent-indigo-600 h-3.5 w-3.5"
                  />
                  <span>Yalnız endirimli məhsullar</span>
                </label>
              </div>

              <button
                onClick={() => setShowMobileFilters(false)}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl py-3 tracking-wider uppercase mt-2 shadow-md shadow-indigo-600/10"
              >
                Filtrləri Tətbiq Et
              </button>
            </div>
          )}

          {/* Interactive Products Grid Listings */}
          {filteredProducts.length === 0 ? (
            <div className="bg-slate-50 dark:bg-slate-900/20 border border-slate-200/60 dark:border-slate-800/60 rounded-3xl p-16 text-center shadow-sm">
              <Inbox className="h-12 w-12 mx-auto text-slate-300 dark:text-slate-700 mb-4 animate-bounce" />
              <h4 className="text-lg font-sans font-bold text-slate-900 dark:text-white">Uyğun məhsul tapılmadı</h4>
              <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto leading-relaxed">
                Seçdiyiniz filtrlərə və ya axtarış sorğunuza uyğun heç bir elektronika məhsulu tapılmadı. Qiyməti tənzimləyə və ya digər kateqoriyalar seçə bilərsiniz.
              </p>
              <button
                onClick={clearFilters}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl px-6 py-3 mt-5 cursor-pointer shadow-md shadow-indigo-600/10 transition-all uppercase tracking-wider"
              >
                Süzgəcləri Tam Sıfırla
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product, pIdx) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: Math.min(pIdx * 0.05, 0.4) }}
                  className="flex flex-col bg-white/95 dark:bg-slate-900/60 backdrop-blur-md border border-slate-200/60 dark:border-slate-800/70 rounded-3xl overflow-hidden shadow-md hover:shadow-2xl hover:shadow-indigo-500/5 transition-all duration-300 hover:-translate-y-1.5 group hover:border-indigo-500/40 relative"
                >
                  <div
                    className="relative bg-slate-50/50 dark:bg-slate-950/40 p-5 aspect-4/3 cursor-pointer overflow-hidden flex items-center justify-center border-b border-slate-100 dark:border-slate-800/40"
                    onClick={() => onProductClick(product)}
                  >
                    {product.isNew && (
                      <span className="absolute top-4 left-4 bg-emerald-500 text-white text-[9px] font-black uppercase rounded-lg px-2.5 py-1 z-10 tracking-widest shadow-lg shadow-emerald-500/20">
                        YENİ
                      </span>
                    )}
                    {product.originalPrice && product.originalPrice > product.price && (
                      <span className="absolute top-4 right-4 bg-rose-500 text-white text-[9px] font-black uppercase rounded-lg px-2.5 py-1 z-10 tracking-widest shadow-lg shadow-rose-500/20">
                        ENDİRİM
                      </span>
                    )}
                    <img
                      src={product.image}
                      alt={product.name}
                      className="max-h-[145px] w-auto mx-auto object-contain transition-transform duration-500 group-hover:scale-106"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-indigo-550/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="inline-block px-2.5 py-0.5 bg-slate-100 dark:bg-slate-800/80 rounded-md text-[9px] font-bold tracking-wider text-slate-400 dark:text-slate-400 uppercase">
                        {product.category}
                      </span>

                      <h3
                        onClick={() => onProductClick(product)}
                        className="font-sans font-black text-xs sm:text-sm text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors line-clamp-1 mt-2.5 cursor-pointer text-transform-none h-5"
                        title={product.name}
                      >
                        {product.name}
                      </h3>

                      {/* Stars reviews rating block */}
                      <div className="flex items-center text-amber-500 gap-1.5 mt-2.5">
                        <div className="flex items-center bg-amber-50 dark:bg-amber-950/20 px-2 py-0.5 rounded-md gap-1">
                          <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400">★ {product.rating.toFixed(1)}</span>
                        </div>
                        <span className="text-[10px] text-slate-400 font-medium">({product.reviewsCount} rəy)</span>
                      </div>
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="font-sans font-extrabold text-slate-905 dark:text-white text-base">
                          {product.price.toLocaleString()} AZN
                        </span>
                        {product.originalPrice && (
                          <span className="text-xs text-rose-550/85 font-medium line-through">
                            {product.originalPrice.toLocaleString()} AZN
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => onProductClick(product)}
                        className="text-xs font-bold text-indigo-650 bg-indigo-50 hover:bg-indigo-600 hover:text-white dark:text-indigo-400 dark:bg-indigo-950/30 dark:hover:bg-indigo-500/30 rounded-xl px-4 py-2 transition-all duration-300 cursor-pointer active:scale-95 shadow-xs"
                      >
                        Ətraflı Bax
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
