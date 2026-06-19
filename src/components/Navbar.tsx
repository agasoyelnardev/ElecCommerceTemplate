import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Moon, Sun, ShoppingBag, Search, Menu, X, User, Home, ShoppingCart, Info, PhoneCall } from 'lucide-react';
import { PageType, CartItem } from '../types';

interface NavbarProps {
  activePage: PageType;
  setActivePage: (page: PageType) => void;
  cart: CartItem[];
  setCartOpen: (open: boolean) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSearchSubmit: () => void;
  userEmail: string | null;
  onLogout: () => void;
}

export default function Navbar({
  activePage,
  setActivePage,
  cart,
  setCartOpen,
  darkMode,
  setDarkMode,
  searchQuery,
  setSearchQuery,
  onSearchSubmit,
  userEmail,
  onLogout
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartItemsCount = cart.reduce((count, item) => count + item.quantity, 0);

  const navLinks: { label: string; page: PageType; icon: React.ComponentType<{ className?: string }> }[] = [
    { label: 'Ana Səhifə', page: 'Home', icon: Home },
    { label: 'Mağaza', page: 'Shop', icon: ShoppingCart },
    { label: 'Haqqımızda', page: 'About', icon: Info },
    { label: 'Əlaqə', page: 'Contact', icon: PhoneCall }
  ];

  const handleSearchKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      onSearchSubmit();
    }
  };

  return (
    <nav 
      id="appNavbar"
      className="sticky top-0 z-50 border-b bg-white/95 dark:bg-slate-900/95 backdrop-blur-md transition-colors duration-300 border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand */}
          <div className="flex items-center">
            <button 
              onClick={() => { setActivePage('Home'); setMobileMenuOpen(false); }}
              className="flex items-center gap-1.5 focus:outline-none cursor-pointer group"
              id="navbarBrand"
            >
              <span className="text-2xl font-black tracking-tighter text-slate-900 dark:text-white uppercase font-display">
                TechStore<span className="text-indigo-600 dark:text-indigo-400">.</span>
              </span>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1.5">
            {navLinks.map((link) => {
              const isActive = activePage === link.page;
              return (
                <button
                  key={link.page}
                  onClick={() => { setActivePage(link.page); setMobileMenuOpen(false); }}
                  className="relative px-4 py-2.5 text-xs font-extrabold uppercase tracking-widest rounded-full transition-colors duration-300 cursor-pointer select-none"
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      className="absolute inset-0 bg-indigo-50/80 dark:bg-indigo-950/50 border border-indigo-100/40 dark:border-indigo-900/40 rounded-full z-0 shadow-xs"
                      transition={{ type: "spring", stiffness: 400, damping: 26 }}
                    />
                  )}
                  <span className={`relative z-10 flex items-center gap-2 ${
                    isActive 
                      ? 'text-indigo-650 dark:text-indigo-400' 
                      : 'text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400'
                  }`}>
                    <link.icon className={`h-3.5 w-3.5 ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500 group-hover:text-indigo-500'}`} />
                    {link.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Controls, Search & Auth Actions */}
          <div className="hidden md:flex items-center gap-4.5">
            
            {/* Search Input */}
            <div className="relative">
              <input
                type="text"
                placeholder="Premium cihazlar axtarın..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearchKeyPress}
                className="w-56 bg-slate-100 dark:bg-slate-800 text-slate-850 dark:text-slate-100 placeholder-slate-400 focus:placeholder-slate-500 rounded-full py-1.5 pl-4 pr-10 text-xs border border-transparent focus:border-indigo-500/50 focus:w-64 focus:bg-white dark:focus:bg-slate-950 transition-all duration-350 outline-none"
              />
              <button 
                onClick={onSearchSubmit}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-500 transition-colors"
                title="Axtar"
              >
                <Search className="h-4 w-4" />
              </button>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors cursor-pointer"
              title={darkMode ? 'Açıq rejimə keç' : 'Qaranlıq rejimə keç'}
              id="themeToggleDesktop"
            >
              {darkMode ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors cursor-pointer"
              id="cartButtonDesktop"
            >
              <ShoppingBag className="h-5 w-5 hover:text-indigo-600 dark:hover:text-indigo-400" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-indigo-600 text-white text-[10px] font-bold rounded-full h-4.5 w-4.5 flex items-center justify-center animate-pulse">
                  {cartItemsCount}
                </span>
              )}
            </button>

            {/* Vertical Splitter */}
            <div className="h-5 w-px bg-slate-200 dark:bg-slate-800" />

            {/* Auth Actions */}
            {userEmail ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                  <User className="h-3.5 w-3.5 text-indigo-500" />
                  <span className="max-w-[100px] truncate" title={userEmail}>{userEmail.split('@')[0]}</span>
                </div>
                <button
                  onClick={onLogout}
                  className="text-xs font-semibold text-slate-500 hover:text-red-500 transition-colors cursor-pointer text-transform-none"
                >
                  Çıxış
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setActivePage('Login')}
                  className="text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 px-3 py-2 cursor-pointer transition-colors"
                >
                  Giriş
                </button>
                <button
                  onClick={() => setActivePage('Register')}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-full px-4 py-2 cursor-pointer transition-all hover:shadow-md active:scale-95"
                >
                  Qeydiyyat
                </button>
              </div>
            )}
          </div>

          {/* Mobile Right Controls */}
          <div className="flex md:hidden items-center gap-3">
            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 text-slate-500 dark:text-slate-400 rounded-full cursor-pointer"
            >
              {darkMode ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2 text-slate-500 dark:text-slate-400 rounded-full cursor-pointer"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-indigo-600 text-white text-[10px] font-bold rounded-full h-4.5 w-4.5 flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
            </button>

            {/* Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Overlay / Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-4 space-y-4 shadow-inner" id="mobileNavbarDrawer">
          
          {/* Mobile Search Input */}
          <div className="relative">
            <input
              type="text"
              placeholder="Premium cihazlar axtarın..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearchKeyPress}
              className="w-full bg-slate-100 dark:bg-slate-800 text-slate-850 dark:text-slate-100 rounded-full py-2 pl-4 pr-10 text-sm outline-none border border-transparent focus:border-indigo-500"
            />
            <button 
              onClick={() => { onSearchSubmit(); setMobileMenuOpen(false); }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
            >
              <Search className="h-4 w-4" />
            </button>
          </div>

          {/* Links Grid */}
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const isActive = activePage === link.page;
              return (
                <button
                  key={link.page}
                  onClick={() => { setActivePage(link.page); setMobileMenuOpen(false); }}
                  className={`flex items-center gap-3.5 w-full px-4 py-3 rounded-xl text-xs font-extrabold uppercase tracking-widest transition-all cursor-pointer select-none ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-500/10 to-indigo-500/0 dark:from-indigo-950/45 dark:to-slate-900/10 border-l-4 border-indigo-650 dark:border-indigo-450 text-indigo-750 dark:text-indigo-400'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/30'
                  }`}
                >
                  <link.icon className={`h-4 w-4 ${isActive ? 'text-indigo-650 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500'}`} />
                  <span>{link.label}</span>
                </button>
              );
            })}
          </div>

          <div className="h-px bg-slate-200 dark:bg-slate-800 my-2" />

          {/* Mobile Auth Actions */}
          {userEmail ? (
            <div className="flex items-center justify-between px-3">
              <div className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-450">
                <User className="h-4 w-4 text-indigo-500" />
                <span className="font-medium text-slate-800 dark:text-white max-w-[150px] truncate">{userEmail}</span>
              </div>
              <button
                onClick={() => { onLogout(); setMobileMenuOpen(false); }}
                className="text-sm font-semibold text-red-500 cursor-pointer text-transform-none"
              >
                Çıxış
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 px-1">
              <button
                onClick={() => { setActivePage('Login'); setMobileMenuOpen(false); }}
                className="w-full text-center text-sm font-semibold text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 rounded-full py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer"
              >
                Giriş
              </button>
              <button
                onClick={() => { setActivePage('Register'); setMobileMenuOpen(false); }}
                className="w-full text-center text-sm font-semibold text-white bg-indigo-600 rounded-full py-2.5 hover:bg-indigo-700 cursor-pointer"
              >
                Qeydiyyat
              </button>
            </div>
          )}

        </div>
      )}
    </nav>
  );
}
