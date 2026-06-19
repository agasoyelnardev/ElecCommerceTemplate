import React, { useState } from 'react';
import { Lock, ArrowRight, Sparkles, CheckCircle } from 'lucide-react';
import { PageType } from '../types';

interface LoginViewProps {
  onLoginSuccess: (email: string) => void;
  setActivePage: (page: PageType) => void;
}

export default function LoginView({ onLoginSuccess, setActivePage }: LoginViewProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [demoActive, setDemoActive] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Zəhmət olmasa e-poçt ünvanınızı və məxfi şifrənizi düzgün daxil edin.');
      return;
    }
    
    // Simulate successful login
    onLoginSuccess(email);
    setActivePage('Home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const triggerDemoLogin = () => {
    setDemoActive(true);
    setTimeout(() => {
      onLoginSuccess('musteri@techstore.az');
      setActivePage('Home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1200);
  };

  return (
    <div className="py-12 flex justify-center items-center" id="loginView">
      <div className="w-full max-w-md bg-slate-50 dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800/80 p-6 sm:p-10 rounded-3xl space-y-6 text-slate-800 dark:text-slate-100 shadow-md">
        
        {/* Header Icons */}
        <div className="text-center space-y-3">
          <div className="inline-flex p-3 bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 rounded-full">
            <Lock className="h-6 w-6" />
          </div>
          <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white uppercase tracking-tight">Yenidən Xoş Gəldiniz</h3>
          <p className="text-xs text-slate-500 max-w-xs mx-auto">Sifarişlərinizə, fakturalara və sizə özəl olan fantastik təkliflərə baxın.</p>
        </div>

        {error && (
          <div className="p-3 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-850 rounded-xl text-red-650 text-xs text-center font-semibold">
            {error}
          </div>
        )}

        {/* Credentials Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
          <div className="space-y-1.5 flex flex-col items-start">
            <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest text-left">E-poçt Ünvanı</label>
            <input
              type="email"
              required
              placeholder="nümunə@techstore.az"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-855 text-xs rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-indigo-500/30 text-slate-800 dark:text-white"
            />
          </div>

          <div className="space-y-1.5 flex flex-col">
            <div className="flex justify-between items-center mb-1">
              <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest text-left">Məxfi Şifrə</label>
              <a href="#" className="text-[10px] text-indigo-600 dark:text-indigo-400 font-semibold hover:underline">Şifrəni unutmusunuz?</a>
            </div>
            <input
              type="password"
              required
              placeholder="Məxfi şifrəniz"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white dark:bg-slate-950 border border-slate-205 dark:border-slate-855 text-xs rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-indigo-500/30 text-slate-800 dark:text-white"
            />
          </div>

          {/* Remember check */}
          <div className="flex items-center justify-between pb-2">
            <label className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="accent-indigo-600 rounded border-slate-300 dark:border-slate-800 h-4 w-4"
              />
              <span>Məni sistemdə xatırla</span>
            </label>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition-all shadow-md active:scale-95 flex items-center justify-center gap-1 cursor-pointer hover:shadow-lg uppercase tracking-wider"
          >
            Hesaba Giriş <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        {/* Demo automation block */}
        <div className="relative py-2 flex items-center justify-center">
          <div className="absolute inset-x-0 h-px bg-slate-200 dark:bg-slate-805" />
          <span className="relative z-10 bg-slate-50 dark:bg-slate-900 px-3 text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-widest font-extrabold">VƏ YA BİRDƏFƏLİK DEMO GİRİŞ</span>
        </div>

        <button
          onClick={triggerDemoLogin}
          disabled={demoActive}
          className="w-full py-3 bg-indigo-50 hover:bg-indigo-600 dark:bg-slate-800 dark:hover:bg-indigo-950 hover:text-white text-indigo-600 dark:text-slate-300 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-2 group cursor-pointer border border-transparent hover:border-indigo-500/20 active:scale-98"
        >
          {demoActive ? (
            <>
              <CheckCircle className="h-4 w-4 text-emerald-500 animate-spin" /> Yoxlanılır...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-400 group-hover:animate-bounce" /> Sürətli Demo Giriş
            </>
          )}
        </button>

        <div className="text-center pt-2">
          <span className="text-xs text-slate-500">TechStore-da yenisiniz? </span>
          <button
            onClick={() => setActivePage('Register')}
            className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
          >
            Yeni Profil Yaradın
          </button>
        </div>

      </div>
    </div>
  );
}
