import React, { useState } from 'react';
import { Cpu, Github, Twitter, Instagram, Facebook, ArrowUp, Check } from 'lucide-react';
import { PageType } from '../types';

interface FooterProps {
  setActivePage: (page: PageType) => void;
}

export default function Footer({ setActivePage }: FooterProps) {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => {
      setSubscribed(false);
    }, 5000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="appFooter" className="border-t bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 border-slate-205 dark:border-slate-800/80 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-left">
          
          {/* Brand Column */}
          <div className="space-y-5">
            <button 
              onClick={() => { setActivePage('Home'); scrollToTop(); }}
              className="flex items-center gap-2 text-xl font-bold cursor-pointer hover:opacity-90"
            >
              <Cpu className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              <span className="font-sans text-slate-900 dark:text-white uppercase tracking-tight">TechStore</span>
            </button>
            <p className="text-sm text-slate-500 dark:text-slate-450 leading-relaxed max-w-sm">
              Mükəmməl performans, mühəndislik dəqiqliyi və zəriflik üçün hazırlanmış yeni nəsil rəqəmsal texnologiyalar.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-slate-200 dark:bg-slate-900 hover:bg-indigo-600 hover:text-white rounded-full text-slate-500 dark:text-slate-400 transition-all shadow-sm" title="X Twitter">
                <Twitter className="h-4.5 w-4.5" />
              </a>
              <a href="#" className="p-2 bg-slate-200 dark:bg-slate-900 hover:bg-indigo-600 hover:text-white rounded-full text-slate-500 dark:text-slate-400 transition-all shadow-sm" title="Instagram">
                <Instagram className="h-4.5 w-4.5" />
              </a>
              <a href="#" className="p-2 bg-slate-200 dark:bg-slate-900 hover:bg-indigo-600 hover:text-white rounded-full text-slate-500 dark:text-slate-400 transition-all shadow-sm" title="Facebook">
                <Facebook className="h-4.5 w-4.5" />
              </a>
              <a href="#" className="p-2 bg-slate-200 dark:bg-slate-900 hover:bg-indigo-600 hover:text-white rounded-full text-slate-500 dark:text-slate-400 transition-all shadow-sm" title="GitHub">
                <Github className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Quick shop directories */}
          <div>
            <h6 className="font-sans font-semibold text-xs text-uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-5">Mağaza Kataloqu</h6>
            <ul className="space-y-3.5">
              {[
                { label: 'Noutbuklar və Kompüterlər', page: 'Shop' as PageType },
                { label: 'Smartfonlar və Planşetlər', page: 'Shop' as PageType },
                { label: 'Audio və Qulaqlıqlar', page: 'Shop' as PageType },
                { label: 'Ağıllı Cihazlar', page: 'Shop' as PageType },
                { label: 'Oyun və Aksesuarlar', page: 'Shop' as PageType },
              ].map((item, index) => (
                <li key={index}>
                  <button
                    onClick={() => { setActivePage(item.page); scrollToTop(); }}
                    className="text-sm text-slate-500 dark:text-slate-400 hover:text-indigo-650 dark:hover:text-indigo-400 transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h6 className="font-sans font-semibold text-xs text-uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-5">Şirkət Haqqında</h6>
            <ul className="space-y-3.5">
              {[
                { label: 'Mühəndislik Missiyamız', page: 'About' as PageType },
                { label: 'Hardware Laboratoriyamız', page: 'About' as PageType },
                { label: 'Vakansiyalar', page: 'About' as PageType },
                { label: 'Yazılı Dəstək Xətti', page: 'Contact' as PageType },
                { label: 'Ekoloji Öhdəliklərimiz', page: 'About' as PageType },
              ].map((item, index) => (
                <li key={index}>
                  <button
                    onClick={() => { setActivePage(item.page); scrollToTop(); }}
                    className="text-sm text-slate-500 dark:text-slate-400 hover:text-indigo-650 dark:hover:text-indigo-400 transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Form join list */}
          <div className="space-y-4">
            <h6 className="font-sans font-semibold text-xs text-uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-5">Yeniliklərdən Xəbərdar Olun</h6>
            <p className="text-sm text-slate-500 dark:text-slate-450 leading-relaxed">
              Ən son rəsmi kampaniyalar, xüsusi endirim kodları və yeni texnoloji cihazlar barədə xəbərləri dərhal e-poçt ünvanınızda alın.
            </p>
            {subscribed ? (
              <div className="bg-emerald-50 dark:bg-emerald-950/20 text-emerald-805 dark:text-emerald-400 p-3 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all animate-fadeIn">
                <Check className="h-4 w-4 text-emerald-500" /> Bültenə qoşulduğunuz üçün təşəkkürlər!
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="nümunə@yaz.az"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-sm rounded-xl px-4 py-2 bg-slate-100 outline-none focus:ring-2 focus:ring-indigo-500/30 text-slate-850 dark:text-white"
                />
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl px-5 py-2.5 transition-all shadow-md active:scale-95 cursor-pointer uppercase tracking-wider"
                >
                  Qoşul
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Credits Block */}
        <div className="border-t border-slate-200 dark:border-slate-800/80 mt-14 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-left">
          <p className="text-xs text-slate-550 dark:text-slate-500 text-left">
            &copy; {new Date().getFullYear()} TechStore Corporation. Bütün hüquqlar qorunur. Premium texnoloji həllər və müasir elektronika mağazası.
          </p>

          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-slate-500 hover:text-indigo-650 dark:hover:text-indigo-400 text-decoration-none font-medium">Məxfilik Siyasəti</a>
            <a href="#" className="text-xs text-slate-500 hover:text-indigo-650 dark:hover:text-indigo-400 text-decoration-none font-medium">İstifadəçi Müqaviləsi</a>
            
            <button
              onClick={scrollToTop}
              className="p-2 sm:p-2.5 bg-indigo-50 dark:bg-indigo-950/20 hover:bg-indigo-600 hover:text-white text-indigo-600 dark:text-indigo-400 rounded-full transition-all cursor-pointer shadow-sm"
              title="Yuxarı Qayıt"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
