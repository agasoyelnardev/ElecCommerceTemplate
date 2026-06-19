import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, ShieldCheck, Heart, ArrowLeft, CheckCircle2, AlertTriangle, XCircle, ShoppingCart } from 'lucide-react';
import { Product, PageType, Review } from '../types';
import { MOCK_REVIEWS } from '../data';

interface DetailViewProps {
  product: Product;
  onBackToShop: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export default function DetailView({ product, onBackToShop, onAddToCart }: DetailViewProps) {
  const [activeImage, setActiveImage] = useState<string>(product.image);
  const [activeTab, setActiveTab] = useState<'specs' | 'reviews'>('specs');
  const [purchaseQuantity, setPurchaseQuantity] = useState<number>(1);
  const [reviews, setReviews] = useState<Review[]>(MOCK_REVIEWS);
  const [newReviewComment, setNewReviewComment] = useState<string>('');
  const [newReviewRating, setNewReviewRating] = useState<number>(5);
  const [newReviewAuthor, setNewReviewAuthor] = useState<string>('');

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewComment.trim() || !newReviewAuthor.trim()) return;

    const newReview: Review = {
      id: `new-rev-${Date.now()}`,
      userName: newReviewAuthor,
      rating: newReviewRating,
      date: new Date().toISOString().split('T')[0],
      comment: newReviewComment
    };

    setReviews([newReview, ...reviews]);
    setNewReviewComment('');
    setNewReviewAuthor('');
    setNewReviewRating(5);
  };

  const handleAddQuantity = () => {
    onAddToCart(product, purchaseQuantity);
    setPurchaseQuantity(1);
  };

  return (
    <div className="py-6 space-y-8" id="productDetailView">
      
      {/* Back Button */}
      <div className="text-left">
        <motion.button
          onClick={onBackToShop}
          whileHover={{ scale: 1.02, x: -2 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center gap-2.5 px-4.5 py-2.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-900/60 dark:hover:bg-slate-800/80 border border-slate-200/60 dark:border-slate-800/60 rounded-full text-xs font-bold text-slate-800 dark:text-slate-200 cursor-pointer shadow-sm transition-all duration-200 group"
        >
          <ArrowLeft className="h-4 w-4 text-indigo-600 dark:text-indigo-400 group-hover:-translate-x-1 transition-transform" /> 
          <span>Elektronika Kataloquna Qayıt</span>
        </motion.button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
        
        {/* Gallery Panel (Left 5 cols) */}
        <div className="lg:col-span-12 xl:col-span-5 space-y-4">
          <div className="bg-slate-50 dark:bg-slate-950/40 p-8 rounded-3xl border border-slate-200/65 dark:border-slate-800/60 flex items-center justify-center min-h-[360px] max-h-[420px] shadow-sm">
            <img
              src={activeImage}
              alt={product.name}
              className="max-h-[320px] w-auto mx-auto object-contain transition-all duration-300 transform"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Multiple gallery thumbnails */}
          <div className="grid grid-cols-4 gap-3">
            {[product.image, ...(product.gallery || [])].map((img, index) => (
              <button
                key={index}
                onClick={() => setActiveImage(img)}
                className={`p-2 bg-slate-50 dark:bg-slate-900/40 border-2 rounded-xl transition-all cursor-pointer aspect-square flex items-center justify-center ${
                  activeImage === img
                    ? 'border-indigo-650 dark:border-indigo-400 shadow-sm'
                    : 'border-transparent hover:border-slate-200 dark:hover:border-slate-800'
                }`}
              >
                <img src={img} alt="Thumb" className="max-h-full w-auto object-contain" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>

        {/* Purchase Info Panel (Right 7 cols) */}
        <div className="lg:col-span-12 xl:col-span-7 space-y-6 text-slate-800 dark:text-slate-100">
          <div>
            <span className="inline-block px-3 py-1 bg-indigo-50 dark:bg-indigo-950/30 text-indigo-650 dark:text-indigo-400 font-bold text-[10px] rounded-full uppercase tracking-wider">
              {product.category}
            </span>
            <h1 className="text-2xl sm:text-3xl font-display font-bold tracking-tight text-slate-900 dark:text-white mt-3 uppercase">
              {product.name}
            </h1>

            {/* Sub headers details */}
            <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-slate-500 font-medium">
              <div className="flex items-center text-amber-500 gap-1 font-bold">
                <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                <span>{product.rating}</span>
              </div>
              <span>&bull;</span>
              <span>{reviews.length + product.reviewsCount} təsdiqlənmiş rəy</span>
              <span>&bull;</span>
                        {/* Stock status indicator */}
              {product.stockStatus === 'In Stock' && (
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold inline-flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Anbarda Var (Sürətli Çatdırılma)
                </span>
              )}
              {product.stockStatus === 'Low Stock' && (
                <span className="text-amber-600 dark:text-amber-400 font-semibold inline-flex items-center gap-1">
                  <AlertTriangle className="h-3.5 w-3.5" /> Məhdud Sayda (Sürətlə Tükənir)
                </span>
              )}
              {product.stockStatus === 'Out of Stock' && (
                <span className="text-md font-bold text-red-500 inline-flex items-center gap-1">
                  <XCircle className="h-3.5 w-3.5" /> Tezliklə Yenidən Gələcək
                </span>
              )}
            </div>
          </div>

          {/* Pricing description widget */}
          <div className="bg-slate-50 dark:bg-slate-900/40 p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800/50 space-y-3 shadow-sm">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-sans font-bold text-indigo-650 dark:text-indigo-400">
                {product.price.toLocaleString()} AZN
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-lg text-slate-400 line-through">
                    {product.originalPrice.toLocaleString()} AZN
                  </span>
                  <span className="bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 text-[10px] font-bold rounded-full px-2.5 py-0.5">
                    {(product.originalPrice - product.price).toLocaleString()} AZN ENDİRİM
                  </span>
                </>
              )}
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
              {product.description}
            </p>
          </div>

          {/* Technical bullet highlights */}
          <div className="space-y-3.5 text-left">
            <h6 className="font-sans font-bold text-[10px] text-slate-500 dark:text-slate-500 uppercase tracking-widest text-left">
              Fərqləndirici Üstünlüklər
            </h6>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              {product.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2 text-slate-650 dark:text-slate-400 leading-relaxed text-left">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-indigo-650 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="h-px bg-slate-205 dark:bg-slate-800" />

          {/* Purchase details selector forms */}
          <div className="flex flex-col sm:flex-row gap-4 items-end sm:items-center">
            
            <div className="w-full sm:w-28 text-left space-y-1.5">
              <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest text-left">Say</label>
              <select
                value={purchaseQuantity}
                onChange={(e) => setPurchaseQuantity(Number(e.target.value))}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-805 text-sm rounded-xl py-2.5 px-4 outline-none focus:ring-2 focus:ring-indigo-500/30 text-slate-850 dark:text-white cursor-pointer font-semibold"
              >
                {[1, 2, 3, 4, 5].map((v) => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            </div>

            <div className="grow w-full pb-0.5">
              <button
                onClick={handleAddQuantity}
                disabled={product.stockStatus === 'Out of Stock'}
                className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 dark:disabled:bg-slate-855 text-white font-bold text-xs rounded-xl transition-all shadow-md active:scale-98 cursor-pointer flex items-center justify-center gap-2 hover:shadow-lg disabled:cursor-not-allowed uppercase tracking-wider"
              >
                <ShoppingCart className="h-4.5 w-4.5" /> Səbətə Əlavə Et
              </button>
            </div>

            <button className="p-3 bg-slate-100 dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-red-950/20 text-slate-500 dark:text-slate-400 hover:text-red-600 rounded-full cursor-pointer transition-colors" title="İstək Listinə Əlavə Et">
              <Heart className="h-5 w-5" />
            </button>
          </div>

        </div>
      </div>

      {/* Tabs panels (Specifications vs reviews) */}
      <div className="pt-8 text-left">
        <div className="flex border-b border-slate-205 dark:border-slate-800 mb-6 overflow-x-auto">
          <button
            onClick={() => setActiveTab('specs')}
            className={`px-6 py-3.5 text-xs uppercase tracking-wider font-bold border-b-2 cursor-pointer transition-all ${
              activeTab === 'specs'
                ? 'border-indigo-600 dark:border-indigo-400 text-indigo-600 dark:text-indigo-400'
                : 'border-transparent text-slate-500 hover:text-indigo-600'
            }`}
          >
            Texniki Göstəricilər
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`px-6 py-3.5 text-xs uppercase tracking-wider font-bold border-b-2 cursor-pointer transition-all ${
              activeTab === 'reviews'
                ? 'border-indigo-600 dark:border-indigo-400 text-indigo-600 dark:text-indigo-400'
                : 'border-transparent text-slate-500 hover:text-indigo-600'
            }`}
          >
            Müştəri Rəyləri ({reviews.length})
          </button>
        </div>

        <div className="tab-container text-slate-800 dark:text-slate-100 text-left">
          
          {/* Active specifications sheet tab */}
          {activeTab === 'specs' && (
            <div className="bg-slate-50 dark:bg-slate-900/20 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-6 shadow-sm">
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-left">
                {product.specs.map((item, key) => (
                  <div key={key} className="flex justify-between border-b border-slate-150 dark:border-slate-800/50 py-3 text-xs leading-normal">
                    <dt className="text-slate-500 dark:text-slate-400 font-medium text-left">{item.label}</dt>
                    <dd className="font-semibold text-slate-900 dark:text-white text-right break-words max-w-[60%]">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {/* Active reviews feedback tab */}
          {activeTab === 'reviews' && (
            <div className="space-y-8 text-left">
              
              {/* Feedback scores summaries list */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-50 dark:bg-slate-900/30 border border-slate-200/60 dark:border-slate-800 p-6 rounded-2xl items-center text-center md:text-left">
                <div className="md:border-r border-slate-250 dark:border-slate-800 py-2 flex flex-col items-center justify-center">
                  <h2 className="text-5xl font-display font-black text-indigo-650 dark:text-indigo-400">{product.rating}</h2>
                  <div className="flex text-amber-500 gap-1 my-2">
                    {[1, 2, 3, 4].map(star => <Star key={star} className="h-4.5 w-4.5 fill-amber-500 text-amber-500" />)}
                    <Star className="h-4.5 w-4.5 text-amber-500 fill-amber-500 opacity-50" />
                  </div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Orta Hesab</span>
                </div>

                <div className="md:col-span-2 md:px-6 text-left">
                  <h5 className="font-sans font-bold text-sm text-slate-900 dark:text-white">Rəyiniz bizim üçün qiymətlidir</h5>
                  <p className="text-xs text-slate-500 dark:text-slate-450 leading-relaxed mt-1">
                    Sorğusuz və səmimi şəkildə cihaz haqqında təcrübənizi yazın. Müştərilərimizin rəyləri digər həvəskarlara fantastik bələdçilik rolunu oynayır.
                  </p>
                </div>
              </div>

              {/* Dynamic Customer submissions listing */}
              <div className="space-y-4.5 text-left">
                {reviews.map((rev) => (
                  <div key={rev.id} className="bg-slate-50 dark:bg-slate-900/25 border border-slate-200/60 dark:border-slate-800/50 p-5 rounded-2xl shadow-sm text-left">
                    <div className="flex justify-between items-start">
                      <div className="text-left">
                        <h6 className="font-sans font-bold text-xs text-slate-900 dark:text-white text-left">{rev.userName}</h6>
                        <span className="text-[10px] text-slate-400 block text-left mt-0.5">{rev.date} &bull; Təsdiqlənmiş Müştəri</span>
                      </div>
                      <span className="inline-flex items-center gap-1 font-bold text-xs text-amber-500 bg-amber-500/10 rounded-full px-2.5 py-0.5">
                        ★ {rev.rating.toFixed(1)}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-650 dark:text-slate-400 mt-3 leading-relaxed font-sans italic text-left">
                      "{rev.comment}"
                    </p>
                  </div>
                ))}
              </div>

              {/* Submission forms */}
              <div className="bg-slate-50 dark:bg-slate-905 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 text-left shadow-sm">
                <h5 className="font-sans font-bold text-sm text-slate-900 dark:text-white mb-4 text-left">Düşüncələrinizi Bölüşün</h5>
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5 flex flex-col items-start">
                      <label className="text-[10px] text-slate-550 font-bold uppercase tracking-widest text-left">Adınız və ya ləqəb</label>
                      <input
                        type="text"
                        required
                        placeholder="Nihad Rzayev"
                        value={newReviewAuthor}
                        onChange={(e) => setNewReviewAuthor(e.target.value)}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs rounded-xl py-3 px-4 outline-none text-slate-800 dark:text-white focus:ring-2 focus:ring-indigo-500/20"
                      />
                    </div>
                    <div className="space-y-1.5 flex flex-col items-start font-medium">
                      <label className="text-[10px] text-slate-550 font-bold uppercase tracking-widest text-left">Qiymətləndirmə</label>
                      <select
                        value={newReviewRating}
                        onChange={(e) => setNewReviewRating(Number(e.target.value))}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 text-xs rounded-xl py-3 px-4 outline-none text-slate-800 dark:text-white cursor-pointer"
                      >
                        <option value="5">5 Ulduz (Möhtəşəm)</option>
                        <option value="4">4 Ulduz (Yaxşı)</option>
                        <option value="3">3 Ulduz (Orta)</option>
                        <option value="2">2 Ulduz (Zəif)</option>
                        <option value="1">1 Ulduz (Çox pis)</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5 flex flex-col items-start w-full">
                    <label className="text-[10px] text-slate-550 font-bold uppercase tracking-widest text-left">Özəl rəyiniz</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Məhsulun keyfiyyəti, sürəti və ya bəyəndiyiniz digər müsbət tərəfləri barədə ətraflı yazın..."
                      value={newReviewComment}
                      onChange={(e) => setNewReviewComment(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 text-xs rounded-2xl py-3 px-4 outline-none text-slate-800 dark:text-white focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl px-6 py-3 transition-all shadow-md active:scale-95 cursor-pointer uppercase tracking-wider"
                  >
                    Rəyi Göndər
                  </button>
                </form>
              </div>

            </div>
          )}

        </div>
      </div>

    </div>
  );
}
