import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import Hero from '../components/home/Hero';
import Categories from '../components/home/Categories';
import FeaturedProducts from '../components/home/FeaturedProducts';
import Brands from '../components/home/Brands';
import Offers from '../components/home/Offers';
import FAQ from '../components/home/FAQ';
import Newsletter from '../components/home/Newsletter';
import Layout from '../components/layout/Layout';
import { Truck, ShieldCheck, Zap, HeartHandshake, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Home() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <Layout>
      <div className="flex flex-col min-h-screen">
        <Hero />
        
        {/* Value Props */}
        <section className="bg-brand-charcoal py-12 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center md:items-start gap-3">
               <div className="w-10 h-10 rounded-xl bg-brand-orange/20 flex items-center justify-center text-brand-orange">
                  <Truck size={20} />
               </div>
               <div>
                 <h5 className="text-white font-bold text-sm tracking-tight">{t('props.express')}</h5>
                 <p className="text-white/40 text-[10px] uppercase font-black tracking-widest">{t('props.express_sub')}</p>
               </div>
            </div>
            <div className="flex flex-col items-center md:items-start gap-3">
               <div className="w-10 h-10 rounded-xl bg-brand-gold/20 flex items-center justify-center text-brand-gold">
                  <ShieldCheck size={20} />
               </div>
               <div>
                 <h5 className="text-white font-bold text-sm tracking-tight">{t('props.quality')}</h5>
                 <p className="text-white/40 text-[10px] uppercase font-black tracking-widest">{t('props.quality_sub')}</p>
               </div>
            </div>
            <div className="flex flex-col items-center md:items-start gap-2">
               <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400">
                  <Zap size={20} />
               </div>
               <div>
                 <h5 className="text-white font-bold text-sm tracking-tight">{t('props.ai_engine')}</h5>
                 <p className="text-white/40 text-[10px] uppercase font-black tracking-widest">{t('props.ai_engine_sub')}</p>
               </div>
            </div>
            <div className="flex flex-col items-center md:items-start gap-2">
               <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400">
                  <HeartHandshake size={20} />
               </div>
               <div>
                 <h5 className="text-white font-bold text-sm tracking-tight">{t('props.direct_farmer')}</h5>
                 <p className="text-white/40 text-[10px] uppercase font-black tracking-widest">{t('props.direct_farmer_sub')}</p>
               </div>
            </div>
          </div>
        </section>

        <Categories />
        
        <FeaturedProducts />

        <Offers />

        <Brands />

        {/* Specialty Rice Section - Storytelling */}
        <section className="py-24 bg-brand-charcoal overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
               <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-orange/30 rounded-full blur-[80px]"></div>
               <img 
                 src="https://picsum.photos/seed/grains/800/1000" 
                 alt="Grains" 
                 className="rounded-[3rem] shadow-2xl relative z-10 border border-white/10"
                 referrerPolicy="no-referrer"
               />
               <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-brand-gold/20 rounded-full blur-[60px]"></div>
            </div>
            <div>
              <div className="inline-flex items-center gap-2 mb-6">
                <span className="w-12 h-[1px] bg-brand-gold"></span>
                <span className="text-xs font-black uppercase tracking-[0.3em] text-brand-gold">{t('home.aged_selection')}</span>
              </div>
              <h3 className="text-5xl md:text-7xl font-black text-white leading-[0.9] tracking-tighter mb-8 font-montserrat">
                {t('home.aged_title_1')} <br />
                <span className="italic gold-gradient bg-clip-text text-transparent">{t('home.aged_title_2')}</span>
              </h3>
              <p className="text-lg text-white/50 mb-10 font-light leading-relaxed">
                {t('home.aged_desc')}
              </p>
              <div className="grid grid-cols-2 gap-8 mb-12">
                 <div>
                    <h6 className="text-brand-gold font-black text-3xl tracking-tighter mb-1">2x</h6>
                    <p className="text-[10px] uppercase font-black text-white/30 tracking-widest">{t('home.elongation')}</p>
                 </div>
                 <div>
                    <h6 className="text-brand-gold font-black text-3xl tracking-tighter mb-1">36H</h6>
                    <p className="text-[10px] uppercase font-black text-white/30 tracking-widest">{t('home.slow_steam')}</p>
                 </div>
              </div>
              <button className="px-10 py-5 bg-white text-black font-black uppercase tracking-widest text-xs rounded-full hover:bg-brand-gold hover:text-white transition-all flex items-center gap-3">
                {t('home.learn_craft')} <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </section>

        {/* Subscription Call to Action */}
        <section className="py-20 bg-brand-orange">
          <div className="max-w-5xl mx-auto px-4 text-center">
             <h3 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-6">{t('home.sub_title')}</h3>
             <p className="text-white/70 mb-12 max-w-2xl mx-auto text-lg italic font-light">
               {t('home.sub_desc')}
             </p>
             <button 
               onClick={() => navigate('/membership')}
               className="px-12 py-5 bg-brand-charcoal text-white font-black uppercase tracking-[0.2em] rounded-full shadow-2xl hover:scale-105 transition-transform flex items-center gap-3 mx-auto"
             >
               {t('home.setup_sub')} <Zap size={18} className="fill-brand-gold text-brand-gold" />
             </button>
          </div>
        </section>

        <FAQ />

        {/* Blog / Education Section */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4">
             <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
                <div>
                  <h3 className="text-4xl font-black text-brand-charcoal tracking-tight mb-2 uppercase">{t('home.wellness')}</h3>
                  <p className="text-sm font-bold text-brand-charcoal/40 uppercase tracking-widest">{t('home.wellness_sub')}</p>
                </div>
                <button className="text-sm font-black uppercase tracking-widest text-brand-orange mt-4 md:mt-0">{t('home.read_more')}</button>
             </div>
             <div className="grid md:grid-cols-3 gap-8">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="group cursor-pointer">
                    <div className="aspect-video overflow-hidden rounded-3xl mb-6">
                       <img src={`https://picsum.photos/seed/blog${i}/600/400`} alt="Blog" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-brand-gold mb-2">Category Name</p>
                    <h5 className="text-xl font-black text-brand-charcoal leading-tight group-hover:text-brand-orange transition-colors">
                      The Incredible Health Benefits of Switching to Organic Brown Rice
                    </h5>
                  </div>
                ))}
             </div>
          </div>
        </section>

        <Newsletter />
      </div>
    </Layout>
  );
}
