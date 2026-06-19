import { motion } from 'motion/react';
import { ArrowRight, Laptop, Phone, Headphones, Watch, Gamepad, Grid, Truck, ShieldCheck, RefreshCw } from 'lucide-react';
import { Product, PageType } from '../types';
import { PRODUCTS } from '../data';

interface HomeViewProps {
  onProductClick: (product: Product) => void;
  setActivePage: (page: PageType) => void;
  setCategoryFilter: (category: string) => void;
}

export default function HomeView({ onProductClick, setActivePage, setCategoryFilter }: HomeViewProps) {
  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured || p.isNew).slice(0, 4);

  const categories = [
    { name: 'Noutbuklar', icon: Laptop, key: 'Noutbuklar və Kompüterlər', colClass: 'from-blue-500/10 to-indigo-500/10 hover:border-blue-500/50 hover:shadow-blue-500/5 dark:from-blue-500/5 dark:to-indigo-500/5 dark:hover:border-blue-500/40 text-blue-600 dark:text-blue-400 bg-hover:group-hover:bg-blue-600' },
    { name: 'Smartfonlar', icon: Phone, key: 'Smartfonlar və Planşetlər', colClass: 'from-fuchsia-500/10 to-pink-500/10 hover:border-fuchsia-500/50 hover:shadow-fuchsia-500/5 dark:from-fuchsia-500/5 dark:to-pink-500/5 dark:hover:border-fuchsia-500/40 text-fuchsia-600 dark:text-fuchsia-400 bg-hover:group-hover:bg-fuchsia-600' },
    { name: 'Audio Labs', icon: Headphones, key: 'Audio və Qulaqlıqlar', colClass: 'from-emerald-500/10 to-teal-500/10 hover:border-emerald-500/50 hover:shadow-emerald-500/5 dark:from-emerald-500/5 dark:to-teal-500/5 dark:hover:border-emerald-500/40 text-emerald-600 dark:text-emerald-400 bg-hover:group-hover:bg-emerald-600' },
    { name: 'Ağıllı Cihazlar', icon: Watch, key: 'Ağıllı Cihazlar', colClass: 'from-amber-500/10 to-orange-500/10 hover:border-amber-500/50 hover:shadow-amber-500/5 dark:from-amber-500/5 dark:to-orange-500/5 dark:hover:border-amber-500/40 text-amber-600 dark:text-amber-400 bg-hover:group-hover:bg-amber-600' },
    { name: 'Oyun Gear', icon: Gamepad, key: 'Oyun və Aksesuarlar', colClass: 'from-rose-500/10 to-red-500/10 hover:border-rose-500/50 hover:shadow-rose-500/5 dark:from-rose-500/5 dark:to-red-500/5 dark:hover:border-rose-500/40 text-rose-600 dark:text-rose-400 bg-hover:group-hover:bg-rose-600' },
    { name: 'Bütün Kataloq', icon: Grid, key: 'All Products', colClass: 'from-purple-500/10 to-indigo-500/10 hover:border-indigo-500/50 hover:shadow-indigo-500/5 dark:from-purple-500/5 dark:to-indigo-500/5 dark:hover:border-indigo-500/40 text-indigo-600 dark:text-indigo-400 bg-hover:group-hover:bg-indigo-600' },
  ];

  const handleCategorySelect = (key: string) => {
    setCategoryFilter(key);
    setActivePage('Shop');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div className="space-y-16 py-6" id="homeView">
      
      {/* 1. Modern Soft Light Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50/70 via-white to-slate-100/90 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 rounded-3xl p-8 sm:p-12 lg:p-16 border border-slate-200/60 dark:border-slate-800 shadow-[0_12px_40px_rgba(0,0,0,0.03)] dark:shadow-2xl">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent pointer-events-none" />
        <div className="absolute w-96 h-96 bg-indigo-600/5 dark:bg-indigo-600/10 blur-[120px] rounded-full -top-12 -right-12"></div>
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="block text-indigo-600 dark:text-indigo-400 font-extrabold uppercase tracking-[0.2em] text-xs">
                Sezon 04 &bull; Texnoloji Yenilik
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-black leading-[1.05] tracking-tight text-slate-900 dark:text-white uppercase">
                Mükəmməl <br />
                <span className="gradient-heading-indigo">Dəqiqlik.</span>
              </h1>
            </div>
            <p className="text-slate-600 dark:text-slate-350 text-sm sm:text-base leading-relaxed max-w-md">
              Ekologiyanı qoruyan dairəvi iqtisadiyyat dəyərləri və peşəkar iş axınına tam uyğun gələn, studiya səviyyəli akustika və yüksək performanslı mikro-arxitekturanı kəşf edin.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <motion.button
                onClick={() => handleCategorySelect('All Products')}
                whileHover={{ scale: 1.03, boxShadow: '0 10px 25px -5px rgba(79, 70, 229, 0.4)' }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className="bg-indigo-650 hover:bg-indigo-700 text-white font-extrabold text-xs uppercase tracking-widest px-8 py-4.5 rounded-xl transition-colors duration-200 flex items-center gap-2 cursor-pointer shadow-lg shadow-indigo-600/20"
              >
                <span>Kolleksiyaları Kəşf Et</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform animate-pulse" />
              </motion.button>
              <motion.button
                onClick={() => { setActivePage('About'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className="bg-white hover:bg-slate-55 dark:bg-slate-950/60 dark:hover:bg-slate-900 text-slate-800 dark:text-slate-100 font-extrabold text-xs rounded-xl px-7 py-4.5 border border-slate-200 dark:border-slate-800 uppercase tracking-widest cursor-pointer transition-colors shadow-xs"
              >
                Bizim Sənət
              </motion.button>
            </div>
          </div>
          
          <div className="lg:col-span-5 text-center hidden lg:block">
            {/* Main Hero Product Img */}
            <div className="relative inline-block group">
              <div className="absolute inset-x-0 -bottom-8 h-10 bg-indigo-600/5 blur-xl rounded-full" />
              <div className="absolute w-64 h-64 bg-indigo-600/5 blur-[80px] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
              <img
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80"
                alt="Seçilmiş Akustika"
                className="relative z-10 max-h-[340px] w-auto mx-auto object-contain rounded-3xl filter drop-shadow-xl group-hover:scale-102 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Features Ribbons with Soft Shadows and Warm Palette */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="flex gap-4 p-6 bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/60 rounded-2xl items-start transition-all hover:bg-white dark:hover:bg-slate-900 duration-300 hover:shadow-xl hover:shadow-slate-100/50 dark:hover:shadow-none">
          <div className="p-3 bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 rounded-xl">
            <Truck className="h-6 w-6" />
          </div>
          <div>
            <h5 className="font-sans font-bold text-base text-slate-900 dark:text-white">Sürətli Çatdırılma</h5>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal mt-1">150 AZN-dən yuxarı bütün ölkədaxili sifarişlərə sürətli və pulsuz çatdırılma.</p>
          </div>
        </div>

        <div className="flex gap-4 p-6 bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/60 rounded-2xl items-start transition-all hover:bg-white dark:hover:bg-slate-900 duration-300 hover:shadow-xl hover:shadow-slate-100/50 dark:hover:shadow-none">
          <div className="p-3 bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 rounded-xl">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h5 className="font-sans font-bold text-base text-slate-900 dark:text-white">2 İllik Zəmanət</h5>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal mt-1">İstehsalçı qüsurlarına qarşı tam qorunma və dərhal yenisi ilə əvəzlənmə.</p>
          </div>
        </div>

        <div className="flex gap-4 p-6 bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/60 rounded-2xl items-start transition-all hover:bg-white dark:hover:bg-slate-900 duration-300 hover:shadow-xl hover:shadow-slate-100/50 dark:hover:shadow-none">
          <div className="p-3 bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 rounded-xl">
            <RefreshCw className="h-6 w-6" />
          </div>
          <div>
            <h5 className="font-sans font-bold text-base text-slate-900 dark:text-white">Təkrar Emal Proqramı</h5>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal mt-1">Köhnə cihazlarınızı gətirin, əvəzində yeni alışlarda xüsusi endirim sertifikatları alın.</p>
          </div>
        </div>
      </section>

      {/* 3. Specialty Category Slides */}
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-sans font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <span className="w-1.5 h-6 bg-indigo-600 dark:bg-indigo-400 rounded-full inline-block"></span>
            Xidmət Kateqoriyalarımız
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Sizin üçün xüsusi hazırlanmış premium məhsul ailələri.</p>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, index) => {
            const IconComponent = cat.icon;
            return (
              <motion.button
                key={index}
                onClick={() => handleCategorySelect(cat.key)}
                whileHover={{ scale: 1.04, y: -4 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className={`group flex flex-col items-center p-5 bg-gradient-to-b ${cat.colClass.split(' ')[0]} to-white/60 dark:to-slate-900/10 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl cursor-pointer hover:bg-white dark:hover:bg-slate-900/50 transition-all duration-300 shadow-sm hover:shadow-xl ${cat.colClass.split(' ').slice(1,4).join(' ')}`}
              >
                <div className={`p-4 bg-white dark:bg-slate-800/80 rounded-2xl ${cat.colClass.split(' ').find(c => c.startsWith('text-'))} shadow-md group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 mb-3.5`}>
                  <IconComponent className="h-5.5 w-5.5" />
                </div>
                <span className="text-xs font-bold text-slate-850 dark:text-slate-100 group-hover:text-indigo-650 dark:group-hover:text-indigo-400 transition-colors">{cat.name}</span>
                <span className="text-[10px] font-extrabold text-indigo-650 dark:text-indigo-400 mt-1.5 block group-hover:underline">Kəşf Et &rarr;</span>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* 4. Featured Innovation Cards Grid */}
      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-2xl font-sans font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <span className="w-1.5 h-6 bg-emerald-500 dark:bg-emerald-400 rounded-full inline-block"></span>
              Ən Son Yeniliklər
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Bu mövsümün ən çox soruşulan və heyranlıq doğuran texnologiyaları.</p>
          </div>
          <button
            onClick={() => handleCategorySelect('All Products')}
            className="group text-xs font-bold text-white bg-indigo-650 hover:bg-indigo-700 dark:bg-indigo-900/50 dark:hover:bg-indigo-600 px-4 py-2.5 rounded-full transition-all duration-300 flex items-center gap-2 shadow-sm cursor-pointer select-none active:scale-95"
          >
            <span>Kəşf Edin</span>
            <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product, pIdx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: pIdx * 0.08 }}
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
                  className="max-h-[155px] w-auto mx-auto object-contain transition-transform duration-500 group-hover:scale-106"
                  referrerPolicy="no-referrer"
                />
                
                {/* Micro hover shadow glow overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-550/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="inline-block px-2.5 py-0.5 bg-slate-100 dark:bg-slate-800/80 rounded-md text-[9px] font-bold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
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
      </section>

      {/* 5. Custom Brand Highlight (Bento banner) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-indigo-50/30 dark:bg-slate-900/30 rounded-3xl p-8 sm:p-12 border border-indigo-150/50 dark:border-slate-800/50 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />
        <div>
          <img
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80"
            alt="Mühəndislik Laboratoriyası"
            className="rounded-2xl shadow-md w-full max-h-[300px] object-cover transition-transform duration-700 hover:scale-[1.01]"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="space-y-5">
          <span className="text-xs font-bold text-indigo-650 dark:text-indigo-400 text-uppercase tracking-widest bg-indigo-50 dark:bg-indigo-950/40 px-3 py-1 rounded-full">
            GÜZƏŞTSİZ EKSPERTİZA
          </span>
          <h2 className="text-3xl font-display font-black text-slate-900 dark:text-white tracking-tight leading-tight uppercase">
            Yüksək Konstruktiv Keyfiyyət üçün Dizayn Edilib
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            TechStore cihazları daxili aparat laboratoriyalarımızda geniş lazer xəritələnməsi, çoxsaatlıq akustik analizlər və termal sınaqlardan keçir. Uzunömürlülük və maksimum güc bir arada saxlanılır.
          </p>
          <button
            onClick={() => { setActivePage('About'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="group inline-flex items-center gap-2 font-bold text-xs text-white bg-indigo-650 hover:bg-indigo-700 dark:bg-indigo-900/50 dark:hover:bg-indigo-600 px-5 py-3 rounded-full transition-all duration-300 cursor-pointer select-none shadow-sm active:scale-95"
          >
            <span>Laboratoriyalarımızı kəşf edin</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>
      
    </div>
  );
}
