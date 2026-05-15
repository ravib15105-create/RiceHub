import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search as SearchIcon, MapPin, Navigation, Filter, Star, Verified, ChevronRight, Globe, Layers, Navigation2 } from 'lucide-react';
import Layout from '../components/layout/Layout';
import { MOCK_PRODUCTS } from '../lib/mockData';
import { cn } from '../lib/utils';

const CITIES = [
  'Hyderabad', 'Vijayawada', 'Warangal', 'Karimnagar', 'Guntur', 'Visakhapatnam', 'Khammam', 'Nizamabad'
];

export default function Search() {
  const [selectedCity, setSelectedCity] = useState('Hyderabad');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  const nearbySellers = [
    { id: '1', name: 'Sri Balaji Rice Mill', location: 'Uppal, Hyderabad', rating: 4.8, type: 'Miller' },
    { id: '2', name: 'Telangana Agri Hub', location: 'Madhapur, Hyderabad', rating: 4.9, type: 'Wholesaler' },
    { id: '3', name: 'Deccan Rice Traders', location: 'LB Nagar, Hyderabad', rating: 4.7, type: 'Distributor' },
  ];

  return (
    <Layout>
      <div className="bg-gray-50 min-h-screen flex flex-col">
        {/* Search Header */}
        <div className="bg-white px-6 py-6 border-b border-gray-100 shadow-sm sticky top-0 z-30">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-black text-gray-900 tracking-tight">Search RiceHub</h1>
              <div className="flex bg-gray-100 p-1 rounded-xl">
                 <button onClick={() => setViewMode('list')} className={cn("px-4 py-1.5 rounded-lg text-[10px] font-black uppercase transition-all", viewMode === 'list' ? "bg-white text-green-600 shadow-sm" : "text-gray-400")}>Grid</button>
                 <button onClick={() => setViewMode('map')} className={cn("px-4 py-1.5 rounded-lg text-[10px] font-black uppercase transition-all", viewMode === 'map' ? "bg-white text-green-600 shadow-sm" : "text-gray-400")}>Map View</button>
              </div>
            </div>

            <div className="relative group">
              <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-green-600 transition-colors" size={20} />
              <input 
                type="text" 
                placeholder="Search by variety, seller or location..." 
                className="w-full bg-gray-100 border-2 border-transparent rounded-2xl py-4 pl-12 pr-6 outline-none focus:bg-white focus:border-green-600/30 transition-all font-bold text-gray-900 shadow-inner"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
              <button className="bg-green-600 text-white p-3 rounded-xl shadow-lg shadow-green-600/30">
                <Navigation size={18} />
              </button>
              {CITIES.map(city => (
                <button
                  key={city}
                  onClick={() => setSelectedCity(city)}
                  className={cn(
                    "px-6 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap border-2 transition-all",
                    selectedCity === city 
                      ? "bg-white border-green-600 text-green-600 shadow-md scale-105" 
                      : "bg-white border-gray-100 text-gray-400 hover:border-green-200 hover:text-gray-600"
                  )}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {viewMode === 'map' ? (
            <motion.div 
              key="map"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 relative bg-blue-50 overflow-hidden min-h-[500px]"
            >
              {/* Mock Map Background */}
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <div className="w-[800px] h-[800px] border-2 border-blue-200/50 rounded-full animate-pulse opacity-40" />
                 <div className="absolute w-[400px] h-[400px] border-2 border-blue-200/50 rounded-full animate-pulse opacity-40 delay-1000" />
              </div>

              {/* Map Points */}
              {nearbySellers.map((s, i) => (
                <motion.div
                  key={s.id}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.2, type: 'spring' }}
                  className="absolute"
                  style={{ top: `${30 + i * 15}%`, left: `${20 + i * 25}%` }}
                >
                  <div className="relative group cursor-pointer">
                     <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white px-3 py-2 rounded-xl shadow-2xl border border-gray-100 opacity-0 group-hover:opacity-100 transition-all pointer-events-none whitespace-nowrap z-20">
                        <p className="text-xs font-black text-gray-900">{s.name}</p>
                        <p className="text-[10px] text-gray-400 font-bold uppercase">{s.type}</p>
                     </div>
                     <div className="bg-green-600 text-white p-3 rounded-full shadow-2xl relative z-10 border-4 border-white">
                        <MapPin size={24} />
                     </div>
                     <div className="absolute inset-0 bg-green-600 rounded-full animate-ping opacity-20" />
                  </div>
                </motion.div>
              ))}

              <div className="absolute bottom-10 left-6 right-6">
                <div className="max-w-md mx-auto bg-white/80 backdrop-blur-xl border border-white/20 p-6 rounded-[32px] shadow-2xl">
                   <div className="flex items-center justify-between mb-4">
                      <h3 className="font-black text-gray-900 tracking-tight flex items-center gap-2">
                        <Navigation2 size={18} className="text-green-600" /> Nearby Suggestions
                      </h3>
                      <button className="text-[10px] font-black uppercase text-green-600">See All</button>
                   </div>
                   <div className="space-y-4">
                      {nearbySellers.slice(0, 2).map((seller) => (
                        <div key={seller.id} className="flex items-center gap-4 bg-white/50 p-3 rounded-2xl border border-white/50">
                           <div className="bg-green-600/10 p-3 rounded-xl">
                              <Globe size={20} className="text-green-600" />
                           </div>
                           <div className="flex-1">
                              <p className="text-sm font-black text-gray-900">{seller.name}</p>
                              <p className="text-[10px] text-gray-400 font-bold uppercase">{seller.location}</p>
                           </div>
                           <ChevronRight size={20} className="text-gray-300" />
                        </div>
                      ))}
                   </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="list"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="p-6 max-w-4xl mx-auto space-y-8 w-full"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm flex items-center justify-between group cursor-pointer hover:shadow-xl transition-all">
                    <div>
                       <h4 className="text-2xl font-black text-gray-900 mb-1">Top Millers</h4>
                       <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">In {selectedCity}</p>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-2xl group-hover:bg-blue-100 transition-colors">
                       <Layers size={32} className="text-blue-600" />
                    </div>
                 </div>
                 <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm flex items-center justify-between group cursor-pointer hover:shadow-xl transition-all">
                    <div>
                       <h4 className="text-2xl font-black text-gray-900 mb-1">Bulk Sellers</h4>
                       <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Verified Aggregators</p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-2xl group-hover:bg-green-100 transition-colors">
                       <Verified size={32} className="text-green-600" />
                    </div>
                 </div>
              </div>

              <div className="space-y-4">
                 <h3 className="text-xl font-black text-gray-900 tracking-tight flex items-center gap-2">
                    <Star size={18} className="text-yellow-500 fill-yellow-500" /> Top Rated Sellers in {selectedCity}
                 </h3>
                 <div className="grid grid-cols-1 gap-4">
                    {nearbySellers.map((seller) => (
                      <div key={seller.id} className="bg-white p-6 rounded-[32px] border border-gray-100 flex items-center gap-6 hover:shadow-lg transition-all group">
                         <div className="relative">
                            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=seller${seller.id}`} className="w-16 h-16 rounded-2xl bg-gray-50 border border-gray-100" />
                            <div className="absolute -bottom-1 -right-1 bg-green-500 text-white p-1 rounded-lg border-2 border-white">
                               <Verified size={12} />
                            </div>
                         </div>
                         <div className="flex-1 min-w-0">
                            <h4 className="text-lg font-black text-gray-900 truncate">{seller.name}</h4>
                            <div className="flex items-center gap-3 mt-1 underline decoration-green-600/20 underline-offset-4">
                               <p className="text-xs text-gray-400 font-bold uppercase flex items-center gap-1">
                                  <MapPin size={10} className="text-green-600" /> {seller.location}
                               </p>
                               <p className="text-xs text-gray-900 font-black flex items-center gap-1">
                                  <Star size={10} className="text-yellow-500 fill-yellow-500" /> {seller.rating}
                               </p>
                            </div>
                         </div>
                         <button className="bg-gray-900 text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase shadow-xl hover:bg-green-600 transition-all flex items-center gap-2">
                            Connect <ChevronRight size={14} />
                         </button>
                      </div>
                    ))}
                 </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
}
