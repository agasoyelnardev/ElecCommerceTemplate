import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Trash2, X, Sparkles, Cpu, CheckCircle } from 'lucide-react';

import { PageType, Product, CartItem } from './types';
import { PRODUCTS } from './data';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import ShopView from './components/ShopView';
import DetailView from './components/DetailView';
import AboutView from './components/AboutView';
import ContactView from './components/ContactView';
import LoginView from './components/LoginView';
import RegisterView from './components/RegisterView';

export default function App() {
  const [activePage, setActivePage] = useState<PageType>('Home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState<boolean>(false);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    // Check initial preference
    const saved = localStorage.getItem('theme-preference');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All Products');
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [activeCodeTarget, setActiveCodeTarget] = useState<string>('_Layout.cshtml');
  const [checkoutCompleted, setCheckoutCompleted] = useState<boolean>(false);

  // Sync tailwind dark mode class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme-preference', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('theme-preference', 'light');
    }
  }, [darkMode]);

  // Sync the Code Exporter file target with active pages automatically
  useEffect(() => {
    switch (activePage) {
      case 'Home':
        setActiveCodeTarget('Home/Index.cshtml');
        break;
      case 'Shop':
        setActiveCodeTarget('Shop/Index.cshtml');
        break;
      case 'Detail':
        setActiveCodeTarget('Shop/Details.cshtml');
        break;
      case 'About':
        setActiveCodeTarget('Home/About.cshtml');
        break;
      case 'Contact':
        setActiveCodeTarget('Home/Contact.cshtml');
        break;
      case 'Login':
        setActiveCodeTarget('Account/Login.cshtml');
        break;
      case 'Register':
        setActiveCodeTarget('Account/Register.cshtml');
        break;
    }
  }, [activePage]);

  // Cart operations
  const handleAddToCart = (product: Product, quantity: number) => {
    setCart((prevCart) => {
      const matchIndex = prevCart.findIndex((item) => item.product.id === product.id);
      if (matchIndex > -1) {
        const nextCart = [...prevCart];
        nextCart[matchIndex] = {
          ...nextCart[matchIndex],
          quantity: nextCart[matchIndex].quantity + quantity
        };
        return nextCart;
      }
      return [...prevCart, { product, quantity }];
    });
    setCartOpen(true);
  };

  const handleUpdateCartQuantity = (productId: string, delta: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.product.id === productId) {
            const nextQuantity = item.quantity + delta;
            return { ...item, quantity: nextQuantity };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleProductSelection = (product: Product) => {
    setSelectedProduct(product);
    setActivePage('Detail');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleSearchCommit = () => {
    setCategoryFilter('Bütün Məhsullar');
    setActivePage('Shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCheckoutSubmit = () => {
    setCheckoutCompleted(true);
    setCart([]);
    setTimeout(() => {
      setCheckoutCompleted(false);
      setCartOpen(false);
    }, 4500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-tr from-slate-100 via-indigo-50/40 to-slate-100/90 dark:from-[#0e111d] dark:via-[#161a30] dark:to-[#0e111d] text-slate-800 dark:text-slate-100 transition-colors duration-300 relative overflow-hidden font-sans">
      
      {/* Dynamic ambient colored glowing blobs for an immersive, modern, eyes-resting backdrop */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[4%] left-[10%] w-[45rem] h-[45rem] rounded-full bg-indigo-300/10 dark:bg-indigo-500/5 blur-[120px] animate-pulse" style={{ animationDuration: '9s' }} />
        <div className="absolute top-[40%] right-[-5%] w-[50rem] h-[50rem] rounded-full bg-purple-300/10 dark:bg-purple-600/5 blur-[130px] animate-pulse" style={{ animationDuration: '14s' }} />
        <div className="absolute bottom-[8%] left-[5%] w-[45rem] h-[45rem] rounded-full bg-teal-300/8 dark:bg-teal-500/4 blur-[115px] animate-pulse" style={{ animationDuration: '11s' }} />
      </div>
      
      {/* 1. Navbar header element */}
      <Navbar
        activePage={activePage}
        setActivePage={(p) => {
          setActivePage(p);
          setSelectedProduct(null);
        }}
        cart={cart}
        setCartOpen={setCartOpen}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearchSubmit={handleSearchCommit}
        userEmail={userEmail}
        onLogout={() => setUserEmail(null)}
      />

      {/* 2. Main interactive content frames */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage + (selectedProduct?.id || '')}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: "easeInOut" }}
          >
            {activePage === 'Home' && (
              <HomeView
                onProductClick={handleProductSelection}
                setActivePage={setActivePage}
                setCategoryFilter={setCategoryFilter}
              />
            )}

            {activePage === 'Shop' && (
              <ShopView
                onProductClick={handleProductSelection}
                categoryFilter={categoryFilter}
                setCategoryFilter={setCategoryFilter}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
              />
            )}

            {activePage === 'Detail' && selectedProduct && (
              <DetailView
                product={selectedProduct}
                onBackToShop={() => setActivePage('Shop')}
                onAddToCart={handleAddToCart}
              />
            )}

            {activePage === 'About' && <AboutView />}

            {activePage === 'Contact' && <ContactView />}

            {activePage === 'Login' && (
              <LoginView
                onLoginSuccess={(email) => setUserEmail(email)}
                setActivePage={setActivePage}
              />
            )}

            {activePage === 'Register' && (
              <RegisterView
                onRegisterSuccess={(email) => setUserEmail(email)}
                setActivePage={setActivePage}
              />
            )}
          </motion.div>
        </AnimatePresence>



      </main>

      {/* 3. Global Footer controls */}
      <Footer
        setActivePage={(p) => {
          setActivePage(p);
          setSelectedProduct(null);
        }}
      />

      {/* 4. Sliding Modal Shopping Cart Drawer overlay */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" aria-modal="true" role="dialog">
          <div className="absolute inset-0 bg-slate-900/40 dark:bg-slate-950/70 backdrop-blur-xs transition-opacity" onClick={() => setCartOpen(false)} />
          
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md transform transition-all duration-350 ease-out bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-2xl flex flex-col h-full border-l border-slate-200 dark:border-slate-800">
              
              {/* Drawer header */}
              <div className="px-5 py-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-white">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="h-5 w-5 text-indigo-650 dark:text-indigo-400" />
                  <h3 className="font-sans font-bold text-xs uppercase tracking-wider">Səbətiniz</h3>
                </div>
                <button
                  onClick={() => setCartOpen(false)}
                  className="p-1 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors cursor-pointer"
                >
                  <X className="h-5.5 w-5.5" />
                </button>
              </div>

              {/* Drawer items list */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {checkoutCompleted ? (
                  <div className="h-full flex flex-col justify-center items-center text-center space-y-4 animate-fadeIn">
                    <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 rounded-full">
                      <CheckCircle className="h-10 w-10 animate-bounce" />
                    </div>
                    <h5 className="font-sans font-bold text-emerald-850 dark:text-emerald-400 text-sm uppercase tracking-wider">Sifarişiniz Alındı!</h5>
                    <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs leading-relaxed">
                      Sifarişiniz uğurla tamamlandı. Simulyasiya edilmiş sənədlər və Razor View strukturu kopyalanmağa hazırdır!
                    </p>
                  </div>
                ) : cart.length === 0 ? (
                  <div className="h-full flex flex-col justify-center items-center text-center space-y-3">
                    <ShoppingBag className="h-14 w-14 text-slate-300 dark:text-slate-700 animate-pulse" />
                    <h5 className="font-sans font-bold text-slate-850 dark:text-slate-200 text-sm">Səbətiniz Boşdur</h5>
                    <p className="text-xs text-slate-400 max-w-xs leading-normal">
                      Səbətinizə məhsul əlavə etmək üçün kataloqumuzdakı cihazlara nəzər salın.
                    </p>
                    <button
                      onClick={() => { setCartOpen(false); setActivePage('Shop'); }}
                      className="bg-indigo-600 hover:bg-indigo-750 text-white font-bold text-[10px] uppercase tracking-wider rounded-xl px-5 py-3 mt-4 cursor-pointer shadow-md shadow-indigo-600/10 transition-colors"
                    >
                      Kataloğa Bax
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.product.id} className="flex gap-4 p-3 bg-slate-50 dark:bg-slate-950/40 rounded-xl border border-slate-200 dark:border-slate-800/80 items-center">
                      <div className="h-16 w-16 bg-white dark:bg-slate-900 rounded-lg p-1.5 flex items-center justify-center shrink-0 border border-slate-100 dark:border-transparent">
                        <img src={item.product.image} alt={item.product.name} className="max-h-full max-w-full object-contain" referrerPolicy="no-referrer" />
                      </div>

                      <div className="flex-1 min-w-0 text-left">
                        <h5 className="text-xs font-bold truncate text-slate-850 dark:text-white text-left" title={item.product.name}>
                          {item.product.name}
                        </h5>
                        <div className="flex justify-between items-center mt-2">
                          <span className="text-xs font-mono font-bold text-slate-900 dark:text-indigo-400">
                            {item.product.price.toLocaleString()} AZN
                          </span>
                          
                          {/* Quantity selector switcher */}
                          <div className="flex items-center gap-1.5 bg-slate-200/50 dark:bg-slate-850 rounded-full px-2 py-0.5">
                            <button
                              onClick={() => handleUpdateCartQuantity(item.product.id, -1)}
                              className="w-5 h-5 font-bold hover:text-indigo-600 text-xs flex items-center justify-center cursor-pointer select-none"
                            >
                              -
                            </button>
                            <span className="text-xs font-bold font-mono min-w-[14px] text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => handleUpdateCartQuantity(item.product.id, 1)}
                              className="w-5 h-5 font-bold hover:text-indigo-600 text-xs flex items-center justify-center cursor-pointer select-none"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => handleRemoveFromCart(item.product.id)}
                        className="text-slate-400 hover:text-red-550 transition-colors p-1 cursor-pointer"
                        title="Məhsulu sil"
                      >
                        <Trash2 className="h-4.2 w-4.2" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Drawer footer panel summaries */}
              {!checkoutCompleted && cart.length > 0 && (
                <div className="p-5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-4 text-left">
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold text-slate-500">Cəmi Məbləğ:</span>
                    <span className="font-display font-bold text-base text-slate-900 dark:text-indigo-400">{cartSubtotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} AZN</span>
                  </div>
                  <p className="text-[10px] text-slate-450 leading-normal text-left">
                    Vergilər və çatdırılma ödənişləri sifariş tamamlandığı an ünvanınıza uyğun hesablanır.
                  </p>
                  
                  <button
                    onClick={handleCheckoutSubmit}
                    className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-750 text-white text-xs font-bold rounded-xl shadow-md hover:shadow-lg transition-all text-center flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
                  >
                    Sifarişi Tamamla <CheckCircle className="h-4.5 w-4.5" />
                  </button>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

    </div>
  );
}

