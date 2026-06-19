import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Map, CheckCircle2 } from 'lucide-react';

export default function ContactView() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    
    setSubmitted(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');

    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <div className="py-6 space-y-12" id="contactView">
      
      {/* 1. Header segment */}
      <section className="text-center space-y-4 max-w-xl mx-auto py-4 bg-indigo-50/20 dark:bg-slate-900/40 p-8 rounded-3xl border border-slate-100 dark:border-slate-850">
        <span className="inline-block px-3 py-1 bg-indigo-100/70 dark:bg-indigo-950/25 border border-indigo-200/50 dark:border-indigo-800/80 text-indigo-600 dark:text-indigo-400 font-bold text-[10px] rounded-full uppercase tracking-wider">
          Bizimlə Əlaqə
        </span>
        <h1 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-slate-900 dark:text-white leading-tight uppercase gradient-heading-indigo">
          Sizə Necə Kömək Edək?
        </h1>
        <p className="text-xs sm:text-sm text-slate-605 dark:text-slate-400 leading-relaxed">
          Texniki aparat dəstəyi və korporativ satış şöbəsi mütəxəssislərimiz müraciətinizə 12 saat ərzində cavab verəcəkdir.
        </p>
      </section>

      {/* Grid: Forms right, maps left */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-slate-800 dark:text-slate-100">
        
        {/* Info & Map (Left 5 cols) */}
        <div className="lg:col-span-12 xl:col-span-5 space-y-6">
          
          <div className="bg-slate-50 dark:bg-slate-900/30 border border-slate-205/60 dark:border-slate-850 p-6 rounded-2xl space-y-6 shadow-sm">
            <h4 className="font-sans font-bold text-sm text-slate-900 dark:text-white text-uppercase tracking-wider">Birbaşa Əlaqə</h4>
            
            <div className="space-y-5 text-xs sm:text-sm">
              <div className="flex gap-4 items-start">
                <div className="p-2.5 bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 rounded-xl">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h6 className="font-bold text-slate-900 dark:text-white">E-poçt Kanallarımız</h6>
                  <p className="text-slate-500 hover:text-indigo-600 cursor-pointer mt-0.5">support@techstore-electronics.az</p>
                  <p className="text-slate-400 text-xs mt-0.5 font-medium">Korporativ: enterprise@techstore-electronics.az</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-2.5 bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 rounded-xl">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h6 className="font-bold text-slate-900 dark:text-white">Dəstək Qaynar Xətti</h6>
                  <p className="text-slate-500 mt-0.5">+994 (12) 555-83-24 (+994 12 555-TECH)</p>
                  <p className="text-slate-400 text-xs mt-0.5">Bazar ertəsi - Cümə: 09:00 - 18:00 (GMT+4)</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-2.5 bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 rounded-xl">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h6 className="font-bold text-slate-900 dark:text-white">Baş Laboratoriya və Ofis</h6>
                  <p className="text-slate-500 mt-0.5">Bakı şəhəri, Nizami küçəsi 142</p>
                  <p className="text-slate-400 text-xs mt-0.5">AZ1000, Bakı, Azərbaycan Respublikası</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive map card mock */}
          <div className="bg-slate-50 dark:bg-slate-900/30 border border-slate-205/60 dark:border-slate-800 rounded-2xl h-60 overflow-hidden relative flex flex-col justify-center items-center p-6 text-center shadow-sm">
            <div className="absolute inset-0 bg-slate-200 dark:bg-slate-950 pointer-events-none opacity-20" />
            <Map className="h-10 w-10 text-indigo-600 dark:text-indigo-400 animate-pulse mb-3" />
            <h5 className="font-sans font-bold text-slate-900 dark:text-white text-sm">Bakı Baş Ofis Koordinatları</h5>
            <p className="text-xs text-slate-550 dark:text-slate-400 mt-1 max-w-xs leading-normal">Xəritə istifadəçinin yerləşdiyi ünvana uyğun olaraq dinamik şəkildə göstərilir.</p>
          </div>

        </div>

        {/* Inquiry form (Right 7 cols) */}
        <div className="lg:col-span-12 xl:col-span-7">
          <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-205/60 dark:border-slate-850 p-6 sm:p-10 rounded-3xl space-y-6 shadow-sm">
            <div>
              <h3 className="font-sans font-bold text-lg text-slate-900 dark:text-white uppercase">Təhlükəsiz Sorğu Göndərin</h3>
              <p className="text-xs text-slate-500 mt-0.5 font-medium">Sorğularınız qeydə alınır, yoxlanılır və müvafiq mütəxəssislərə yönləndirilir.</p>
            </div>

            {submitted && (
              <div className="flex gap-3 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/80 p-4.5 rounded-2xl text-emerald-800 dark:text-emerald-400 text-xs sm:text-sm items-center transition-all animate-fadeIn">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <div>
                  <span className="font-bold block text-sm">Sorğunuz Uğurla Göndərildi</span>
                  <p className="text-xs mt-0.5 opacity-90">Təşəkkür edirik! Texniki dəstək mütəxəssisimiz 12 saat ərzində sizinlə əlaqə saxlayacaq.</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 flex flex-col items-start w-full">
                  <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest text-left">Ad və Soyad</label>
                  <input
                    type="text"
                    required
                    placeholder="Adınız və Soyadınız"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-805 text-xs rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-indigo-500/30 text-slate-800 dark:text-white"
                  />
                </div>
                <div className="space-y-1.5 flex flex-col items-start w-full">
                  <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest text-left">E-poçt Ünvanı</label>
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-805 text-xs rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-indigo-500/30 text-slate-800 dark:text-white"
                  />
                </div>
              </div>

              <div className="space-y-1.5 flex flex-col items-start w-full">
                <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest text-left">Mövzu</label>
                <input
                  type="text"
                  required
                  placeholder="Sizə necə kömək edə bilərik?"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-805 text-xs rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-indigo-500/30 text-slate-800 dark:text-white"
                />
              </div>

              <div className="space-y-1.5 flex flex-col items-start w-full">
                <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest text-left">Sorğun Mətni</label>
                <textarea
                  required
                  rows={5}
                  placeholder="Sorğunuzu, sifarişinizi və ya qarşılaşdığınız texniki məsələni ətraflı şəkildə təsvir edin..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-805 text-xs rounded-2xl py-3 px-4 outline-none focus:ring-2 focus:ring-indigo-500/30 text-slate-800 dark:text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
              >
                Göndər <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>

      </div>

    </div>
  );
}
