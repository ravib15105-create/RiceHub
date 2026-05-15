import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Settings, Grid, PlayCircle, Star, Verified, MapPin, Calendar, ExternalLink, MessageCircle, Phone, Smartphone, ChevronLeft } from 'lucide-react';
import Layout from '../components/layout/Layout';
import { MOCK_PRODUCTS } from '../lib/mockData';
import { cn } from '../lib/utils';

export default function Profile() {
  const navigate = useNavigate();
  const { userId } = useParams();
  const [activeTab, setActiveTab] = useState<'listings' | 'reels' | 'reviews'>('listings');

  // Using mock profile
  const isOwnProfile = !userId;

  return (
    <Layout>
      <div className="bg-white min-h-screen">
        {/* Header Overlay */}
        <div className="relative h-60 bg-brand-green overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/rice-paper.png')]" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/20 to-transparent" />
          
          <div className="max-w-4xl mx-auto px-6 h-full flex flex-col justify-between py-8">
            <div className="flex justify-between items-center z-10">
              <button 
                onClick={() => navigate(-1)}
                className="p-2.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white hover:bg-white/20 transition-all"
              >
                <ChevronLeft size={24} />
              </button>
              <div className="flex gap-3">
                <div className="p-2.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white hover:bg-white/20 transition-all">
                  <Smartphone size={24} />
                </div>
                <div className="p-2.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white hover:bg-white/20 transition-all">
                  <Settings size={24} />
                </div>
              </div>
            </div>
            
            <div className="z-10 mb-8 hidden md:block">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-[10px] font-black tracking-widest text-white uppercase">
                <Verified size={12} className="text-brand-gold" />
                Diamond Rated Seller
              </div>
            </div>
          </div>
        </div>

        {/* Profile Card */}
        <div className="max-w-4xl mx-auto px-6 -mt-24 relative z-20">
          <div className="bg-white rounded-[40px] shadow-premium p-8 border border-gray-100">
            <div className="flex flex-col md:flex-row items-start gap-8">
              <div className="relative flex-shrink-0 group">
                <div className="p-1.5 bg-brand-gold rounded-[32px] group-hover:scale-105 transition-transform duration-500 shadow-lg shadow-brand-gold/20">
                  <div className="bg-white p-1 rounded-[28px]">
                    <img 
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=royal`} 
                      className="w-36 h-36 rounded-[24px] bg-brand-bg object-cover" 
                      alt="Profile"
                    />
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 bg-brand-green text-white p-2.5 rounded-2xl border-4 border-white shadow-xl">
                  <Verified size={20} />
                </div>
              </div>

              <div className="flex-1 space-y-6">
                <div>
                  <div className="flex flex-wrap items-center gap-4 mb-2">
                    <h1 className="text-4xl font-black text-brand-text tracking-tighter">Royal Rice Exporters</h1>
                    <div className="flex items-center gap-2">
                      <button className="bg-brand-gold text-white px-8 py-3 rounded-2xl text-xs font-black tracking-widest uppercase shadow-premium hover:scale-105 active:scale-95 transition-all">
                        Follow
                      </button>
                      <button className="bg-brand-bg text-brand-green p-3 rounded-2xl hover:bg-brand-green/10 transition-all border border-brand-green/5">
                        <MessageCircle size={22} />
                      </button>
                    </div>
                  </div>
                  <p className="text-brand-green font-black text-[11px] uppercase tracking-widest">Premium Export Quality Manufacturer • ESTD 1995</p>
                </div>

                <div className="flex flex-wrap gap-10">
                  <div className="flex flex-col">
                    <span className="text-2xl font-black text-brand-text leading-none">12.5k</span>
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1.5">Followers</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-2xl font-black text-brand-text leading-none">428</span>
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1.5">Mandi Sales</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-2xl font-black text-brand-text leading-none flex items-center gap-1">
                      4.9 <Star size={18} className="text-brand-gold fill-current" />
                    </span>
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1.5">User Feedback</span>
                  </div>
                </div>

                <p className="text-gray-500 font-medium leading-relaxed max-w-xl text-sm">
                  Connecting premium Basmati growers directly to wholesalers and bulk buyers worldwide. We guarantee 99% purity and competitive Mandi-linked pricing.
                </p>

                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 text-brand-green bg-brand-green/5 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border border-brand-green/10">
                    <MapPin size={14} />
                    Hyderabad, TS
                  </div>
                  <div className="flex items-center gap-2 text-brand-green bg-brand-green/5 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border border-brand-green/10 cursor-pointer hover:bg-brand-green/10 transition-colors">
                    <ExternalLink size={14} />
                    Website
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Contact Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10 pt-10 border-t border-brand-bg">
               <button className="flex items-center justify-center gap-3 bg-brand-green text-white py-4 rounded-[20px] text-xs font-black uppercase tracking-widest shadow-premium hover:opacity-90 transition-all active:scale-[0.98]">
                 <Phone size={20} />
                 Bulk Inquiry
               </button>
               <button className="flex items-center justify-center gap-3 bg-white text-brand-green border-2 border-brand-green py-4 rounded-[20px] text-xs font-black uppercase tracking-widest hover:bg-brand-green/5 transition-all active:scale-[0.98]">
                 <Smartphone size={20} />
                 WhatsApp Live
               </button>
            </div>
          </div>
        </div>

        {/* Profile Content Tabs */}
        <div className="max-w-4xl mx-auto px-6 mt-12 pb-32">
          <div className="flex items-center justify-center gap-12 border-b border-brand-bg mb-10 sticky top-20 bg-white/80 backdrop-blur-md z-10 py-4 px-8 rounded-full border border-gray-100 shadow-sm mx-auto w-fit">
            {[
              { id: 'listings', icon: Grid, label: 'STORE' },
              { id: 'reels', icon: PlayCircle, label: 'SHOWCASES' },
              { id: 'reviews', icon: Star, label: 'REVIEWS' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  "flex items-center gap-2.5 transition-all relative font-black text-xs tracking-widest uppercase",
                  activeTab === tab.id ? "text-brand-green" : "text-gray-400 hover:text-gray-600"
                )}
              >
                <tab.icon size={18} />
                <span className="hidden sm:inline">{tab.label}</span>
                {activeTab === tab.id && (
                  <motion.div 
                    layoutId="profileTabLine"
                    className="absolute -bottom-[21px] left-0 right-0 h-1 bg-brand-green rounded-t-full"
                  />
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'listings' && (
              <motion.div 
                key="listings"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid grid-cols-2 sm:grid-cols-3 gap-4"
              >
                {[...MOCK_PRODUCTS, ...MOCK_PRODUCTS].map((product, i) => (
                  <motion.div 
                    key={`${product.id}-${i}`}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => navigate(`/product/${product.id}`)}
                    className="aspect-square bg-gray-100 rounded-2xl overflow-hidden relative group cursor-pointer"
                  >
                    <img 
                      src={product.images[0]} 
                      className="w-full h-full object-cover transition-transform group-hover:scale-110" 
                      alt="Post"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 text-white">
                      <div className="flex items-center gap-1">
                        <Star size={16} className="fill-current" />
                        <span className="font-bold text-sm">42</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {activeTab === 'reels' && (
              <motion.div 
                key="reels"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid grid-cols-3 gap-2 sm:gap-4"
              >
                {[1,2,3,4,5,6].map((i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ scale: 1.02 }}
                    className="aspect-[9/16] bg-gray-100 rounded-2xl overflow-hidden relative group cursor-pointer"
                  >
                    <img 
                      src={`https://picsum.photos/seed/reel${i}/300/600`} 
                      className="w-full h-full object-cover transition-transform group-hover:scale-110" 
                      alt="Reel"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-white">
                      <PlayCircle size={16} />
                      <span className="text-[10px] font-bold">1.2k</span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Layout>
  );
}
