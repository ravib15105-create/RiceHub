import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Share2, Star, ShieldCheck, Truck, ShoppingCart, Info, Activity, Heart, CheckCircle2, ChevronRight, Zap } from 'lucide-react';
import Layout from '../components/layout/Layout';
import { useTranslation } from 'react-i18next';

export default function ProductDetails() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [selectedWeight, setSelectedWeight] = useState('5 KG');
  const [isLiked, setIsLiked] = useState(false);

  // Mock product data based on master prompt requirements
  const product = {
    id: productId || '1',
    name: 'Royal Heritage Aged Basmati',
    brand: 'RiceHub Premium',
    description: 'Our flagship Basmati is aged for 24 months in temperature-controlled warehouses to ensure each grain elongates to double its size, providing an aroma that fills your entire home. Perfect for Biryani, Pulao, and special occasions.',
    category: 'Basmati',
    ageOfRice: '24 Months',
    rating: 4.9,
    reviewCount: 1240,
    price: 399,
    discountPrice: 499,
    isPremium: true,
    variants: [
      { weight: '1 KG', price: 99 },
      { weight: '5 KG', price: 499, discountPrice: 399 },
      { weight: '10 KG', price: 950 },
      { weight: '25 KG', price: 2300 },
    ],
    nutritionInfo: {
      calories: '350 kcal',
      protein: '8.5g',
      carbs: '78g',
      fat: '0.5g',
      fiber: '1.2g'
    },
    cookingInstructions: '1. Rinse rice thoroughly. 2. Soak for 30 mins. 3. Use 1:2 rice to water ratio. 4. Cook until water is absorbed.',
    images: [
      'https://picsum.photos/seed/rice1/800/800',
      'https://picsum.photos/seed/rice2/800/800',
      'https://picsum.photos/seed/rice3/800/800'
    ]
  };

  return (
    <Layout>
      <div className="bg-brand-cream min-h-screen pb-32">
        {/* Top Header Navigation */}
        <div className="sticky top-[73px] z-40 glass px-4 py-4 flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="p-3 hover:bg-brand-charcoal/5 rounded-2xl transition-all">
            <ArrowLeft size={22} className="text-brand-charcoal" />
          </button>
          <div className="flex gap-2">
            <button 
              onClick={() => setIsLiked(!isLiked)}
              className={`p-3 rounded-2xl transition-all ${isLiked ? 'bg-red-50 text-red-500' : 'hover:bg-brand-charcoal/5'}`}
            >
              <Heart size={22} className={isLiked ? 'fill-current' : ''} />
            </button>
            <button className="p-3 hover:bg-brand-charcoal/5 rounded-2xl transition-all"><Share2 size={22} /></button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 mt-8 grid lg:grid-cols-2 gap-12 lg:items-start">
          {/* Left: Image Gallery */}
          <div className="space-y-4">
             <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               className="aspect-square rounded-[3rem] overflow-hidden border border-brand-charcoal/5 shadow-premium"
             >
                <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
             </motion.div>
             <div className="grid grid-cols-3 gap-4">
                {product.images.map((img, idx) => (
                  <div key={idx} className="aspect-square rounded-2xl overflow-hidden border-2 border-transparent hover:border-brand-orange cursor-pointer transition-all opacity-60 hover:opacity-100">
                    <img src={img} alt="Gallery" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                ))}
             </div>
          </div>

          {/* Right: Product Info */}
          <div className="space-y-8">
             <div>
                <div className="inline-flex items-center gap-2 mb-4">
                  <span className="w-8 h-[1px] bg-brand-gold"></span>
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-gold">{product.brand}</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-black text-brand-charcoal tracking-tighter leading-none mb-4">
                  {product.name}
                </h1>
                <div className="flex items-center gap-4">
                   <div className="flex items-center gap-1 text-brand-gold">
                      {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} className="fill-current" />)}
                   </div>
                   <span className="text-[10px] font-black uppercase tracking-widest text-brand-charcoal/40">{product.rating} ({product.reviewCount} {t('product.reviews')})</span>
                </div>
             </div>

             <div className="flex items-end gap-4">
                <span className="text-4xl font-black text-brand-orange tracking-tighter">₹{product.price}</span>
                {product.discountPrice && (
                  <span className="text-xl text-brand-charcoal/30 line-through mb-1">₹{product.discountPrice}</span>
                )}
                <div className="bg-brand-orange/10 text-brand-orange px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border border-brand-orange/20 mb-1 ml-4">
                  Aged {product.ageOfRice}
                </div>
             </div>

             <div className="space-y-4">
                <p className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-charcoal/40 border-b border-brand-charcoal/10 pb-2">Select Weight Variant</p>
                <div className="flex flex-wrap gap-3">
                   {product.variants.map((v) => (
                      <button 
                        key={v.weight}
                        onClick={() => setSelectedWeight(v.weight)}
                        className={`px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${selectedWeight === v.weight ? 'bg-brand-charcoal text-white shadow-premium scale-105' : 'bg-white border border-brand-charcoal/5 hover:border-brand-orange'}`}
                      >
                         {v.weight}
                      </button>
                   ))}
                </div>
             </div>

             <p className="text-brand-charcoal/60 leading-relaxed font-inter italic">
               {product.description}
             </p>

             {/* Features Bento */}
             <div className="grid grid-cols-2 gap-4">
                <div className="glass p-5 rounded-3xl flex items-center gap-4 border border-brand-charcoal/5 shadow-sm">
                   <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-500">
                      <Truck size={24} />
                   </div>
                   <div>
                      <p className="text-[8px] font-black uppercase tracking-widest text-brand-charcoal/40">Express Delivery</p>
                      <p className="text-xs font-bold text-brand-charcoal">Within 6 Hours</p>
                   </div>
                </div>
                <div className="glass p-5 rounded-3xl flex items-center gap-4 border border-brand-charcoal/5 shadow-sm">
                   <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center text-brand-orange">
                      <ShieldCheck size={24} />
                   </div>
                   <div>
                      <p className="text-[8px] font-black uppercase tracking-widest text-brand-charcoal/40">Lab Verified</p>
                      <p className="text-xs font-bold text-brand-charcoal">Pure & Unmixed</p>
                   </div>
                </div>
             </div>

             {/* Nutrition Info Accordon */}
             <div className="space-y-4">
                <details className="group glass rounded-3xl overflow-hidden border border-brand-charcoal/5" open>
                   <summary className="flex items-center justify-between p-6 cursor-pointer list-none font-black text-xs uppercase tracking-widest">
                      Nutrition & Facts <ChevronRight className="group-open:rotate-90 transition-transform" />
                   </summary>
                   <div className="px-6 pb-6 grid grid-cols-5 gap-2">
                      {Object.entries(product.nutritionInfo).map(([key, val]) => (
                        <div key={key} className="text-center p-2 bg-brand-charcoal/5 rounded-xl">
                          <p className="text-[8px] font-black text-brand-charcoal/40 uppercase">{key}</p>
                          <p className="text-[10px] font-black text-brand-charcoal">{val}</p>
                        </div>
                      ))}
                   </div>
                </details>
             </div>

             {/* AI Market Insight */}
             <div className="bg-brand-charcoal p-8 rounded-[2.5rem] text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/20 rounded-full blur-3xl"></div>
                <div className="flex items-center gap-4 mb-6">
                   <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-brand-gold">
                      <Activity size={20} />
                   </div>
                   <h5 className="font-black text-xs uppercase tracking-widest">RiceHub AI Perspective</h5>
                </div>
                <p className="text-xs text-white/60 mb-6 italic">"Basmati prices are expected to rise by 12% next month due to export demands. Locking in this price today is highly recommended."</p>
                <div className="flex items-center gap-2 text-brand-orange text-[10px] font-black uppercase tracking-widest">
                   <CheckCircle2 size={14} /> Price verified by AI Engine
                </div>
             </div>
          </div>
        </div>

        {/* Floating Action Bar */}
        <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-brand-cream via-brand-cream/80 to-transparent z-[50]">
           <div className="max-w-md mx-auto flex gap-4">
              <button className="flex-1 py-5 bg-white border-2 border-brand-charcoal text-brand-charcoal rounded-3xl font-black uppercase tracking-widest text-xs shadow-xl active:scale-95 transition-all">
                Add to Cart
              </button>
              <button className="flex-[1.8] py-5 bg-brand-orange text-white rounded-3xl font-black uppercase tracking-widest text-xs shadow-xl active:scale-95 transition-all flex items-center justify-center gap-3">
                 Order Now <Zap size={16} className="fill-brand-gold text-brand-gold border-none" />
              </button>
           </div>
        </div>
      </div>
    </Layout>
  );
}
