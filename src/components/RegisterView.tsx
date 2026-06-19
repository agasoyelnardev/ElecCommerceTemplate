import React, { useState } from 'react';
import { UserPlus, ArrowRight, CheckCircle } from 'lucide-react';
import { PageType } from '../types';

interface RegisterViewProps {
  onRegisterSuccess: (email: string) => void;
  setActivePage: (page: PageType) => void;
}

export default function RegisterView({ onRegisterSuccess, setActivePage }: RegisterViewProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!firstName.trim() || !lastName.trim() || !email.trim() || !password || !confirmPassword) {
      setError('Zəhmət olmasa bütün sahələri doldurun.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Daxil etdiyiniz şifrələr bir-biri ilə eyni deyil.');
      return;
    }

    if (!termsAccepted) {
      setError('Zəhmət olmasa qeydiyyat və istifadəçi müqaviləsi şərtlərini qəbul edin.');
      return;
    }

    setSuccess(true);
    setTimeout(() => {
      onRegisterSuccess(email);
      setActivePage('Home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1500);
  };

  return (
    <div className="py-12 flex justify-center items-center" id="registerView">
      <div className="w-full max-w-lg bg-slate-50 dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800/80 p-6 sm:p-10 rounded-3xl space-y-6 text-slate-800 dark:text-slate-100 shadow-md">
        
        {/* Header Icons */}
        <div className="text-center space-y-3">
          <div className="inline-flex p-3 bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 rounded-full">
            <UserPlus className="h-6 w-6" />
          </div>
          <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white uppercase tracking-tight">Yeni Profil Yaradın</h3>
          <p className="text-xs text-slate-500 font-sans">Səbətinizi yadda saxlamaq, dərhal sifariş rəsmiləşdirmək və kampaniyalardan yararlanmaq üçün qeydiyyatdan keçin.</p>
        </div>

        {error && (
          <div className="p-3 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-850 rounded-xl text-red-650 text-xs text-center font-semibold">
            {error}
          </div>
        )}

        {success && (
          <div className="flex gap-2 p-3 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-250 dark:border-emerald-800 rounded-2xl text-emerald-850 dark:text-emerald-400 text-xs items-center justify-center font-semibold transition-all">
            <CheckCircle className="h-4.5 w-4.5 animate-bounce" /> Hesabınız uğurla yaradıldı! Yönləndirilirsiniz...
          </div>
        )}

        {/* Credentials Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5 flex flex-col items-start w-full">
              <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest text-left">Ad</label>
              <input
                type="text"
                required
                placeholder="Nihad"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-855 text-xs rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-indigo-500/30 text-slate-800 dark:text-white"
              />
            </div>
            <div className="space-y-1.5 flex flex-col items-start w-full">
              <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest text-left">Soyad</label>
              <input
                type="text"
                required
                placeholder="Rzayev"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-855 text-xs rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-indigo-500/30 text-slate-800 dark:text-white"
              />
            </div>
          </div>

          <div className="space-y-1.5 flex flex-col items-start">
            <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest text-left">E-poçt Ünvanı</label>
            <input
              type="email"
              required
              placeholder="nümunə@techstore.az"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-855 text-xs rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-indigo-500/30 text-slate-850 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5 flex flex-col items-start">
              <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest text-left">Şifrə Seçin</label>
              <input
                type="password"
                required
                placeholder="Minimum 6 simvol"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white dark:bg-slate-950 border border-slate-205 dark:border-slate-855 text-xs rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-indigo-500/30 text-slate-800 dark:text-white"
              />
            </div>
            <div className="space-y-1.5 flex flex-col items-start">
              <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest text-left">Şifrənin Təsdiqi</label>
              <input
                type="password"
                required
                placeholder="Şifrəni təkrar edin"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-white dark:bg-slate-950 border border-slate-205 dark:border-slate-855 text-xs rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-indigo-500/30 text-slate-800 dark:text-white"
              />
            </div>
          </div>

          {/* Terms agreements check */}
          <div className="space-y-3 pt-2 text-left">
            <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400 cursor-pointer select-none leading-relaxed">
              <input
                type="checkbox"
                required
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                className="accent-indigo-600 rounded border-slate-300 dark:border-slate-800 h-4.5 w-4.5 shrink-0 mt-0.5"
              />
              <span>
                Mən <span className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline">İstifadəçi Müqaviləsi</span> və məxfilik qaydalarını oxudum, tam qəbul edirəm.
              </span>
            </label>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition-all shadow-md active:scale-95 flex items-center justify-center gap-1 cursor-pointer hover:shadow-lg uppercase tracking-wider"
          >
            Qeydiyyatı Tamamla <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="text-center pt-2">
          <span className="text-xs text-slate-500">Artıq hesabınız var? </span>
          <button
            onClick={() => setActivePage('Login')}
            className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
          >
            Daxil Olun
          </button>
        </div>

      </div>
    </div>
  );
}
