import { FileText, Award, Layers, Sparkles } from 'lucide-react';
import { ABOUT_TEAM } from '../data';

export default function AboutView() {
  const values = [
    { label: 'Güzəştsiz Keyfiyyət', desc: 'Hər bir model sınaq laboratoriyalarımızda çoxsaatlıq akustik rezonans və ekstremal dinamik termal sınaqlardan keçir.', icon: Layers },
    { label: 'Ekoloji Təməllər', desc: 'Bütün elektron elementlər tam təsdiqlənmiş, karbon-neytral və təkrar emal oluna bilən materiallardan əldə olunur.', icon: Sparkles },
    { label: 'Peşəkar Erqonomika', desc: 'Cihaz gövdələri və mexaniki düymələr maksimal idarəetmə və istifadəçi rahatlığı üçün optimallaşdırılıb.', icon: Award },
  ];

  return (
    <div className="py-6 space-y-16" id="aboutPage">
      
      {/* 1. Header Hero */}
      <section className="text-center space-y-4 max-w-2xl mx-auto py-8 bg-indigo-50/20 dark:bg-slate-900/40 p-8 rounded-3xl border border-slate-100 dark:border-slate-800/40">
        <span className="inline-block px-3 py-1 bg-indigo-100/70 dark:bg-indigo-950/25 border border-indigo-200/50 dark:border-indigo-800/80 text-indigo-600 dark:text-indigo-400 font-bold text-[10px] rounded-full uppercase tracking-wider">
          Texnoloji İrsimiz
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black tracking-tight text-slate-900 dark:text-white leading-tight uppercase gradient-heading-indigo">
          Qabaqcıl Aparat Sənətkarlığı
        </h1>
        <p className="text-xs sm:text-sm lg:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          Gündəlik yaradıcı iş axını və peşəkar korporativ standartlar üçün mükəmməl şəkildə hazırlanmış mikroelektronika məhsulları istehsal edirik.
        </p>
      </section>

      {/* 2. Metric highlights with elegant Light Theme */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center bg-slate-50 dark:bg-slate-900/30 p-8 rounded-3xl border border-slate-200/60 dark:border-slate-800/60 shadow-sm">
        <div>
          <h1 className="text-3xl sm:text-4xl font-display font-black text-indigo-600 dark:text-indigo-400">12MLN+</h1>
          <p className="text-[10px] text-slate-500 dark:text-slate-450 uppercase tracking-widest font-sans font-semibold mt-1">Sifariş Edilib</p>
        </div>
        <div>
          <h1 className="text-3xl sm:text-4xl font-display font-black text-indigo-600 dark:text-indigo-400">99.4%</h1>
          <p className="text-[10px] text-slate-500 dark:text-slate-450 uppercase tracking-widest font-sans font-semibold mt-1">Razılıq Oranı</p>
        </div>
        <div>
          <h1 className="text-3xl sm:text-4xl font-display font-black text-indigo-600 dark:text-indigo-400">38+</h1>
          <p className="text-[10px] text-slate-500 dark:text-slate-450 uppercase tracking-widest font-sans font-semibold mt-1">Dizayn Mükafatı</p>
        </div>
        <div>
          <h1 className="text-3xl sm:text-4xl font-display font-black text-indigo-600 dark:text-indigo-400">100%</h1>
          <p className="text-[10px] text-slate-500 dark:text-slate-450 uppercase tracking-widest font-sans font-semibold mt-1">Karbon-Neytral</p>
        </div>
      </section>

      {/* 3. Splitted Content block */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-4">
          <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white tracking-tight uppercase">
            Qabaqcıl Elektronika Araşdırma Laboratoriyaları
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            TechStore-da, xammal yarımkeçiricilər xəritələnir, səs çipləri xüsusi vakuum kameralarında kalibrlənir və daxili soyutma xüsusiyyətləri sınaqlardan keçirilir. Davamlılıq və sürət bir arada qorunur.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Biz hər bir ağıllı qulaqlığın, saatın, planşetin və ya kompüterin sizə tam mükəmməl spesifikasiyalarla çatdırılmasını təmin etmək üçün qlobal səviyyəli mühəndis structural arxitektorları ilə tərəfdaşlıq edirik.
          </p>
        </div>
        <div>
          <img
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80"
            alt="Hardware Micro Design Layout"
            className="rounded-3xl shadow-sm w-full h-[280px] object-cover border border-slate-100"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* 4. Column values cards */}
      <section className="space-y-6">
        <div className="text-center max-w-md mx-auto">
          <h2 className="text-2xl font-display font-bold text-slate-900 dark:text-white uppercase">Mühəndislik Prinsiplərimiz</h2>
          <p className="text-xs text-slate-500 mt-1">Texnologiyanı sənətkarlıqla birləşdirən əsas amillər.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((v, i) => {
            const IconComponent = v.icon;
            return (
              <div key={i} className="bg-slate-50 dark:bg-slate-900/15 border border-slate-200/60 dark:border-slate-800/60 p-6 rounded-2xl space-y-3.5 hover:bg-white dark:hover:bg-slate-900 hover:shadow-xl hover:shadow-slate-100/50 dark:hover:shadow-none duration-300 transition-all">
                <div className="p-3 bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 rounded-xl inline-block">
                  <IconComponent className="h-5 w-5" />
                </div>
                <h4 className="font-sans font-bold text-slate-900 dark:text-white text-sm">{v.label}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{v.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Team Profiles */}
      <section className="space-y-8">
        <div className="text-center max-w-md mx-auto">
          <h2 className="text-2xl font-display font-bold text-slate-900 dark:text-white uppercase">Rəhbər Heyətimiz</h2>
          <p className="text-xs text-slate-500 mt-1">Yenilikləri və gələcəyimizi idarə edən mütəxəssislər</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          {ABOUT_TEAM.map((member, index) => (
            <div key={index} className="bg-slate-50 dark:bg-slate-900/30 border border-slate-200/60 dark:border-slate-800 p-6 rounded-2xl flex flex-col items-center hover:bg-white dark:hover:bg-slate-900 hover:shadow-xl hover:shadow-slate-100/50 dark:hover:shadow-none duration-300 transition-all">
              <img
                src={member.image}
                alt={member.name}
                className="rounded-full w-28 h-28 object-cover shadow-sm mb-4 border border-slate-200"
                referrerPolicy="no-referrer"
              />
              <h5 className="font-sans font-bold text-slate-850 dark:text-white text-sm">{member.name}</h5>
              <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 tracking-wider uppercase mt-1">{member.role}</span>
              <p className="text-xs text-slate-500 dark:text-slate-450 leading-relaxed mt-3">
                Mükəmməl mühəndislik arxitekturası və axıcı istifadəçi səyahətlərini təqdim etməyə sadiqdirlər.
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
