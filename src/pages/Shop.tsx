import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, SlidersHorizontal, Grid, List as ListIcon, X, Star, ChevronDown, Heart, Eye } from 'lucide-react';
import Layout from '../components/layout/Layout';
import { RiceCategory, RiceProduct } from '../types';
import { MOCK_PRODUCTS } from '../lib/mockData';
import { cn } from '../lib/utils';
import { useNavigate } from 'react-router-dom';

const categories: RiceCategory[] = [ 
  'Basmati', 'Sonamasoori', 'Kolam', 'HMT', 'Brown', 'Diabetic', 'Organic', 'JSR', 'Steam', 'Raw', 'Single Polish', 'Hand Pound', 'Low GI' 
];
const brands = ['Royal Basmati', 'Earth Harvest', 'Stone Mill', 'NutriChoice', 'HealthFirst'];
const weights = ['1 KG', '5 KG', '10 KG', '25 KG'];

export default function Shop() {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedWeights, setSelectedWeights] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<string>('Featured');

  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
      const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(product.brand);
      const matchesWeight = selectedWeights.length === 0 || product.variants.some(v => selectedWeights.includes(v.weight));
      
      const minPriceInVariants = Math.min(...product.variants.map(v => v.price));
      const matchesPrice = minPriceInVariants >= priceRange[0] && minPriceInVariants <= priceRange[1];
      
      const matchesRating = product.rating >= minRating;

      return matchesSearch && matchesCategory && matchesBrand && matchesWeight && matchesPrice && matchesRating;
    }).sort((a, b) => {
      const aPrice = Math.min(...a.variants.map(v => v.price));
      const bPrice = Math.min(...b.variants.map(v => v.price));

      if (sortBy === 'Price: Low to High') return aPrice - bPrice;
      if (sortBy === 'Price: High to Low') return bPrice - aPrice;
      if (sortBy === 'Best Selling') return b.reviewCount - a.reviewCount;
      return 0; // Featured or default
    });
  }, [searchQuery, selectedCategories, selectedBrands, selectedWeights, priceRange, minRating, sortBy]);

  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev => prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]);
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands(prev => prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]);
  };

  const toggleWeight = (weight: string) => {
    setSelectedWeights(prev => prev.includes(weight) ? prev.filter(w => w !== weight) : [...prev, weight]);
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setSelectedWeights([]);
    setPriceRange([0, 5000]);
    setMinRating(0);
    setSearchQuery('');
  };

  return (
    <Layout>
      <div className="bg-brand-cream min-h-screen pb-20">
        {/* Shop Header */}
        <div className="bg-brand-charcoal pt-12 pb-20 px-4">
           <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                 <div>
                    <h2 className="text-5xl font-black text-white tracking-tighter mb-4 font-montserrat">
                       THE <span className="italic text-brand-gold">COLLECTION</span>
                    </h2>
                    <p className="text-white/40 uppercase tracking-[0.2em] font-black text-xs">Curated Marketplace of Premium Grains</p>
                 </div>
                 <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10 shrink-0">
                    <button 
                      onClick={() => setViewMode('grid')}
                      className={`p-3 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-brand-gold text-white shadow-premium' : 'text-white/40 hover:text-white'}`}
                    >
                       <Grid size={20} />
                    </button>
                    <button 
                      onClick={() => setViewMode('list')}
                      className={`p-3 rounded-xl transition-all ${viewMode === 'list' ? 'bg-brand-gold text-white shadow-premium' : 'text-white/40 hover:text-white'}`}
                    >
                       <ListIcon size={20} />
                    </button>
                 </div>
              </div>
           </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 -mt-10">
           {/* Search & Quick Filter Bar */}
           <div className="glass p-4 rounded-[2.5rem] shadow-premium flex flex-col md:flex-row gap-4 items-center mb-12">
              <div className="relative flex-1 w-full">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-charcoal/30" size={20} />
                 <input 
                   type="text" 
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                   placeholder="Search 500+ rice varieties..." 
                   className="w-full bg-brand-charcoal/5 rounded-2xl py-3.5 pl-12 pr-4 outline-none font-bold text-sm"
                 />
              </div>
              <div className="flex gap-2 w-full md:w-auto">
                 <button 
                   onClick={() => setShowFilters(!showFilters)}
                   className="flex-1 md:flex-none flex items-center justify-center gap-3 px-6 py-3.5 bg-brand-charcoal text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-brand-orange transition-colors"
                 >
                    <SlidersHorizontal size={18} /> 
                    <span>Filters</span>
                    {(selectedCategories.length + selectedBrands.length + selectedWeights.length > 0) && (
                      <span className="w-5 h-5 bg-brand-gold text-white rounded-full flex items-center justify-center text-[10px] leading-none">
                        {selectedCategories.length + selectedBrands.length + selectedWeights.length}
                      </span>
                    )}
                 </button>
                 <div className="relative flex-1 md:w-48">
                    <select 
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="w-full appearance-none bg-white border border-brand-charcoal/5 rounded-2xl py-3.5 px-6 font-black text-xs uppercase tracking-widest outline-none cursor-pointer pr-10"
                    >
                       <option>Featured</option>
                       <option>Price: Low to High</option>
                       <option>Price: High to Low</option>
                       <option>Best Selling</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-charcoal/40 pointer-events-none" size={16} />
                 </div>
              </div>
           </div>

           <div className="grid lg:grid-cols-[280px_1fr] gap-12">
              {/* Desktop Sidebar Filters */}
              <aside className="hidden lg:block space-y-10 sticky top-24 h-fit">
                 <div>
                    <div className="flex items-center justify-between mb-6 border-b border-brand-charcoal/10 pb-4">
                       <h5 className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-charcoal/40">Categories</h5>
                       {selectedCategories.length > 0 && (
                         <button onClick={() => setSelectedCategories([])} className="text-[10px] text-brand-orange font-black uppercase">Clear</button>
                       )}
                    </div>
                    <div className="space-y-3">
                       {categories.map(cat => (
                          <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                             <input 
                               type="checkbox" 
                               checked={selectedCategories.includes(cat)}
                               onChange={() => toggleCategory(cat)}
                               className="w-5 h-5 rounded-lg border-2 border-brand-charcoal/10 checked:bg-brand-green checked:border-brand-green transition-all" 
                             />
                             <span className={cn("text-sm font-bold transition-colors", selectedCategories.includes(cat) ? "text-brand-orange" : "text-brand-charcoal/60 group-hover:text-brand-orange")}>{cat}</span>
                          </label>
                       ))}
                    </div>
                 </div>

                 <div>
                    <div className="flex items-center justify-between mb-6 border-b border-brand-charcoal/10 pb-4">
                       <h5 className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-charcoal/40">Brands</h5>
                       {selectedBrands.length > 0 && (
                         <button onClick={() => setSelectedBrands([])} className="text-[10px] text-brand-orange font-black uppercase">Clear</button>
                       )}
                    </div>
                    <div className="space-y-3">
                       {brands.map(brand => (
                          <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                             <input 
                               type="checkbox" 
                               checked={selectedBrands.includes(brand)}
                               onChange={() => toggleBrand(brand)}
                               className="w-5 h-5 rounded-lg border-2 border-brand-charcoal/10 checked:bg-brand-green checked:border-brand-green transition-all" 
                             />
                             <span className={cn("text-sm font-bold transition-colors", selectedBrands.includes(brand) ? "text-brand-orange" : "text-brand-charcoal/60 group-hover:text-brand-orange")}>{brand}</span>
                          </label>
                       ))}
                    </div>
                 </div>

                 <div>
                    <div className="flex items-center justify-between mb-6 border-b border-brand-charcoal/10 pb-4">
                       <h5 className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-charcoal/40">Weight Variants</h5>
                       {selectedWeights.length > 0 && (
                         <button onClick={() => setSelectedWeights([])} className="text-[10px] text-brand-orange font-black uppercase">Clear</button>
                       )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                       {weights.map(weight => (
                          <button 
                            key={weight} 
                            onClick={() => toggleWeight(weight)}
                            className={cn(
                              "px-4 py-2 border rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all",
                              selectedWeights.includes(weight) 
                                ? "bg-brand-orange border-brand-orange text-white shadow-premium" 
                                : "bg-white border-brand-charcoal/5 hover:border-brand-orange hover:text-brand-orange"
                            )}
                          >
                             {weight}
                          </button>
                       ))}
                    </div>
                 </div>

                 <div>
                    <div className="flex items-center justify-between mb-6 border-b border-brand-charcoal/10 pb-4">
                       <h5 className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-charcoal/40">Price Range</h5>
                    </div>
                    <div className="space-y-4">
                       <input 
                         type="range" 
                         min="0" 
                         max="5000" 
                         value={priceRange[1]}
                         onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                         className="w-full accent-brand-gold h-1.5 bg-brand-charcoal/10 rounded-full"
                       />
                       <div className="flex justify-between text-[11px] font-black text-brand-charcoal/40 uppercase tracking-widest font-mono">
                          <span>₹{priceRange[0]}</span>
                          <span className="text-brand-gold">Up to ₹{priceRange[1]}</span>
                       </div>
                    </div>
                 </div>

                 <div>
                    <div className="flex items-center justify-between mb-6 border-b border-brand-charcoal/10 pb-4">
                       <h5 className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-charcoal/40">Min. Rating</h5>
                       {minRating > 0 && (
                         <button onClick={() => setMinRating(0)} className="text-[10px] text-brand-orange font-black uppercase">Any</button>
                       )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                       {[4, 3, 2].map(star => (
                          <button 
                            key={star}
                            onClick={() => setMinRating(star)}
                            className={cn(
                              "px-3 py-2 rounded-xl border flex items-center justify-center gap-1.5 transition-all text-[10px] font-black uppercase tracking-widest",
                              minRating === star ? "bg-brand-gold border-brand-gold text-white shadow-premium" : "bg-white border-brand-charcoal/5 hover:border-brand-gold/30"
                            )}
                          >
                             <span>{star} Stars & Up</span>
                             <Star size={10} className={cn("fill-current", minRating === star ? "text-white" : "text-brand-gold")} />
                          </button>
                       ))}
                    </div>
                 </div>

                 <button 
                   onClick={clearFilters}
                   className="w-full py-4 border-2 border-brand-charcoal text-brand-charcoal rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-brand-charcoal hover:text-white transition-all"
                 >
                    Reset All Filters
                 </button>
              </aside>

              {/* Product Grid / List */}
              <div className={cn(
                viewMode === 'grid' 
                  ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 h-fit" 
                  : "flex flex-col gap-6 h-fit"
              )}>
                 <AnimatePresence mode="popLayout">
                    {filteredProducts.length > 0 ? (
                      filteredProducts.map((product) => (
                        <motion.div
                          layout
                          key={product.id}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          whileHover={{ y: -8 }}
                          onClick={() => navigate(`/product/${product.id}`)}
                          className={cn(
                            "group cursor-pointer bg-white rounded-[2.5rem] overflow-hidden border border-brand-charcoal/5 shadow-sm hover:shadow-premium transition-all",
                            viewMode === 'list' && "flex md:flex-row flex-col max-h-fit md:max-h-64"
                          )}
                        >
                          <div className={cn(
                            "relative overflow-hidden shrink-0",
                            viewMode === 'grid' ? "aspect-square" : "md:w-64 aspect-square md:aspect-auto"
                          )}>
                             <img 
                               src={product.images[0]} 
                               alt={product.name} 
                               className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                               referrerPolicy="no-referrer"
                             />
                             <div className="absolute top-4 right-4 translate-x-12 group-hover:translate-x-0 transition-transform">
                                <button className="w-10 h-10 rounded-full glass flex items-center justify-center text-brand-charcoal hover:bg-brand-gold hover:text-white">
                                   <Heart size={18} />
                                </button>
                             </div>
                             {product.isPremium && (
                               <div className="absolute top-4 left-4 bg-brand-gold text-white px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest shadow-lg">
                                 Premium
                               </div>
                             )}
                          </div>

                          <div className="p-6 flex-1 flex flex-col justify-between">
                             <div>
                                <div className="flex items-center gap-2 mb-2">
                                   <div className="p-1 rounded-md bg-brand-gold/10 text-brand-gold">
                                      <Star size={10} className="fill-current" />
                                   </div>
                                   <span className="text-[10px] font-black uppercase tracking-widest text-brand-charcoal/40">{product.rating} ({product.reviewCount})</span>
                                   <span className="ml-auto text-[9px] font-black uppercase tracking-widest text-brand-orange px-2 py-0.5 bg-brand-orange/10 rounded-md">
                                      {product.category}
                                   </span>
                                </div>
                                <h4 className="text-lg font-black text-brand-charcoal tracking-tight mb-1 group-hover:text-brand-orange transition-colors">{product.name}</h4>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-brand-charcoal/30 mb-4 italic line-clamp-2">Brand: {product.brand} • {product.ageOfRice && `Aged ${product.ageOfRice} • `}{product.description}</p>
                             </div>

                             <div className="flex items-center justify-between">
                                <div className="flex flex-col">
                                   <span className="text-xl font-black text-brand-charcoal tracking-tighter">₹{product.variants[0].price}.00</span>
                                   <span className="text-[9px] font-bold uppercase text-brand-charcoal/40">Starting at {product.variants[0].weight}</span>
                                </div>
                                <div className="flex gap-2">
                                   <button className="w-10 h-10 border border-brand-charcoal/10 rounded-xl flex items-center justify-center hover:bg-brand-charcoal hover:text-white transition-all">
                                      <Eye size={18} />
                                   </button>
                                   <button className="w-12 h-12 bg-brand-charcoal text-white rounded-2xl flex items-center justify-center group-hover:bg-brand-orange transition-colors">
                                      <Plus size={20} />
                                   </button>
                                </div>
                             </div>
                          </div>
                        </motion.div>
                      ))
                    ) : (
                      <div className="col-span-full py-20 flex flex-col items-center justify-center text-center">
                        <div className="w-20 h-20 bg-brand-charcoal/5 rounded-full flex items-center justify-center mb-6">
                          <Search size={32} className="text-brand-charcoal/20" />
                        </div>
                        <h3 className="text-xl font-black text-brand-charcoal tracking-tight mb-2 uppercase">No Grains Found</h3>
                        <p className="text-brand-charcoal/40 text-sm max-w-xs mb-8">We couldn't find any rice matching your current filter selection.</p>
                        <button 
                          onClick={clearFilters}
                          className="px-8 py-4 bg-brand-charcoal text-white rounded-2xl font-black uppercase tracking-widest text-xs"
                        >
                          Clear All Filters
                        </button>
                      </div>
                    )}
                 </AnimatePresence>
              </div>
           </div>
        </div>
      </div>

      {/* Mobile Filter Sheet */}
      <AnimatePresence>
         {showFilters && (
            <>
               <motion.div 
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 exit={{ opacity: 0 }}
                 onClick={() => setShowFilters(false)}
                 className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200]" 
               />
               <motion.div 
                 initial={{ y: '100%' }}
                 animate={{ y: 0 }}
                 exit={{ y: '100%' }}
                 transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                 className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[3rem] z-[201] p-8 max-h-[85vh] overflow-y-auto"
               >
                  <div className="flex items-center justify-between mb-8">
                     <h3 className="text-2xl font-black tracking-tight text-brand-charcoal uppercase">Refine Collection</h3>
                     <button onClick={() => setShowFilters(false)} className="p-2 bg-brand-charcoal/5 rounded-xl"><X /></button>
                  </div>
                  
                  <div className="space-y-10 pb-20">
                    <div>
                        <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-charcoal/40 mb-6 font-montserrat">Shop by Category</h5>
                        <div className="grid grid-cols-2 gap-3">
                           {categories.map(cat => (
                              <button 
                                key={cat} 
                                onClick={() => toggleCategory(cat)}
                                className={cn(
                                  "px-4 py-3 border rounded-2xl text-[10px] font-black uppercase tracking-widest text-left transition-all",
                                  selectedCategories.includes(cat) ? "bg-brand-orange border-brand-orange text-white" : "border-brand-charcoal/5"
                                )}
                              >
                                 {cat}
                              </button>
                           ))}
                        </div>
                    </div>

                    <div>
                        <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-charcoal/40 mb-6 font-montserrat">Premium Brands</h5>
                        <div className="flex flex-wrap gap-2">
                           {brands.map(brand => (
                              <button 
                                key={brand} 
                                onClick={() => toggleBrand(brand)}
                                className={cn(
                                  "px-4 py-3 border rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all",
                                  selectedBrands.includes(brand) ? "bg-brand-orange border-brand-orange text-white" : "border-brand-charcoal/5 shadow-sm"
                                )}
                              >
                                 {brand}
                              </button>
                           ))}
                        </div>
                    </div>

                    <div>
                        <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-charcoal/40 mb-6 font-montserrat">Package Weight</h5>
                        <div className="flex flex-wrap gap-2">
                           {weights.map(weight => (
                              <button 
                                key={weight} 
                                onClick={() => toggleWeight(weight)}
                                className={cn(
                                  "px-4 py-3 border rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all",
                                  selectedWeights.includes(weight) ? "bg-brand-orange border-brand-orange text-white" : "border-brand-charcoal/5 shadow-sm"
                                )}
                              >
                                 {weight}
                              </button>
                           ))}
                        </div>
                    </div>

                    <div>
                        <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-charcoal/40 mb-6 font-montserrat">Price Range</h5>
                        <input 
                          type="range" 
                          min="0" 
                          max="5000" 
                          value={priceRange[1]}
                          onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                          className="w-full accent-brand-gold h-2 bg-brand-charcoal/5 rounded-full"
                        />
                        <p className="mt-4 text-xs font-black text-brand-gold uppercase tracking-tighter">Budget: Up to ₹{priceRange[1]}</p>
                    </div>

                    <div>
                        <div className="flex items-center justify-between mb-6">
                           <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-charcoal/40 font-montserrat">Min. Rating</h5>
                           {minRating > 0 && (
                             <button onClick={() => setMinRating(0)} className="text-[10px] text-brand-orange font-black uppercase">Any Rating</button>
                           )}
                        </div>
                        <div className="flex flex-col gap-3">
                           {[4, 3, 2].map(star => (
                              <button 
                                key={star}
                                onClick={() => setMinRating(star)}
                                className={cn(
                                  "w-full py-4 px-6 rounded-2xl border flex items-center justify-between transition-all",
                                  minRating === star ? "bg-brand-gold border-brand-gold text-white shadow-lg" : "bg-white border-brand-charcoal/5"
                                )}
                              >
                                 <span className="text-xs font-black uppercase tracking-widest">{star} Stars & Up</span>
                                 <div className="flex gap-1">
                                    {[...Array(star)].map((_, i) => (
                                      <Star key={i} size={14} className="fill-current" />
                                    ))}
                                 </div>
                              </button>
                           ))}
                        </div>
                    </div>
                  </div>

                  <div className="fixed bottom-0 left-0 right-0 p-8 bg-white border-t border-brand-charcoal/5 flex gap-4">
                     <button onClick={clearFilters} className="flex-1 py-4 border-2 border-brand-charcoal text-brand-charcoal rounded-2xl font-black uppercase tracking-widest text-xs">Reset</button>
                     <button onClick={() => setShowFilters(false)} className="flex-1 py-4 bg-brand-orange text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl">Apply</button>
                  </div>
               </motion.div>
            </>
         )}
      </AnimatePresence>
    </Layout>
  );
}

function Plus({ size }: { size: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
    )
}
