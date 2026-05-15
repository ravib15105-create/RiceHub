import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Video, ArrowLeft, ChevronRight, X, MapPin, Tag, IndianRupee, Layers, Info, CheckCircle2, Sprout } from 'lucide-react';
import Layout from '../components/layout/Layout';
import { RiceCategory } from '../types';
import { cn } from '../lib/utils';

const categories: RiceCategory[] = [
  'Basmati', 'Sonamasoori', 'Brown', 'Kolam', 'HMT', 'Organic', 'Diabetic'
];

export default function Upload() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isReel, setIsReel] = useState(false);
  const [files, setFiles] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: categories[0],
    price: '',
    unit: 'Quintal',
    stock: '',
    location: '',
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // In a real app we'd upload to Firebase Storage
    setFiles(['https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=800']);
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleSubmit = () => {
    // Navigate home after "posting"
    setStep(4);
    setTimeout(() => navigate('/home'), 3000);
  };

  return (
    <Layout>
      <div className="bg-white min-h-screen pb-20">
        {/* Header */}
        <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-md px-4 py-4 flex items-center justify-between border-b border-gray-100">
          <div className="flex items-center gap-3">
             <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full">
              <ArrowLeft size={22} className="text-gray-900" />
            </button>
            <h1 className="text-xl font-black text-gray-900 leading-none">Upload Rice Post</h1>
          </div>
          <div className="text-xs font-black text-green-600 bg-green-50 px-3 py-1.5 rounded-full border border-green-100">
            STEP {step}/3
          </div>
        </div>

        <div className="max-w-2xl mx-auto p-6">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key={1}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="space-y-4">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Type of content</p>
                  <div className="grid grid-cols-2 gap-4">
                    <button 
                      onClick={() => setIsReel(false)}
                      className={cn(
                        "p-6 rounded-3xl border-2 flex flex-col items-center gap-4 transition-all duration-300",
                        !isReel ? "border-green-600 bg-green-50/50 shadow-xl shadow-green-600/10" : "border-gray-100 bg-gray-50 text-gray-400 opacity-60"
                      )}
                    >
                      <Layers size={32} className={!isReel ? "text-green-600" : "text-gray-400"} />
                      <span className="font-bold text-sm">Marketplace Post</span>
                    </button>
                    <button 
                      onClick={() => setIsReel(true)}
                      className={cn(
                        "p-6 rounded-3xl border-2 flex flex-col items-center gap-4 transition-all duration-300",
                        isReel ? "border-green-600 bg-green-50/50 shadow-xl shadow-green-600/10" : "border-gray-100 bg-gray-50 text-gray-400 opacity-60"
                      )}
                    >
                      <Video size={32} className={isReel ? "text-green-600" : "text-gray-400"} />
                      <span className="font-bold text-sm">Reel / Video</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Add photos & videos</p>
                  <div className="flex gap-4 overflow-x-auto pb-2">
                    <label className="flex-shrink-0 w-32 aspect-square bg-gray-50 border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-green-600 hover:bg-green-50 transition-all text-gray-400 hover:text-green-600">
                      <Camera size={24} />
                      <span className="text-[10px] font-black uppercase">Browse</span>
                      <input type="file" className="hidden" multiple onChange={handleFileChange} />
                    </label>
                    {files.map((file, i) => (
                      <div key={i} className="relative flex-shrink-0 w-32 aspect-square rounded-3xl overflow-hidden shadow-lg shadow-gray-200 ring-2 ring-white">
                        <img src={file} className="w-full h-full object-cover" alt="Upload" />
                        <button onClick={() => setFiles([])} className="absolute top-2 right-2 bg-black/40 backdrop-blur-md p-1 rounded-full text-white hover:bg-black/60">
                          <X size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end pt-8">
                  <button 
                    disabled={files.length === 0}
                    onClick={nextStep}
                    className="bg-green-600 disabled:bg-gray-200 text-white font-black px-12 py-4 rounded-2xl shadow-xl shadow-green-600/30 flex items-center gap-2 group transition-all"
                  >
                    Next Step <ChevronRight size={18} className="group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key={2}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="space-y-4">
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Basic Details</label>
                  <input 
                    type="text" 
                    placeholder="Product Title (e.g., Premium Aged Basmati)"
                    className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl py-4 px-6 focus:outline-none focus:border-green-600 transition-all font-bold text-gray-900"
                    value={formData.title}
                    onChange={e => setFormData({...formData, title: e.target.value})}
                  />
                  <textarea 
                    placeholder="Description (Stock origin, aging, quality metrics...)"
                    className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl py-4 px-6 focus:outline-none focus:border-green-600 transition-all font-medium text-gray-900 min-h-[120px]"
                    value={formData.description}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                  />
                </div>

                <div className="space-y-4">
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Rice Category</label>
                  <div className="grid grid-cols-2 gap-3">
                    {categories.map(cat => (
                      <button
                        key={cat}
                        onClick={() => setFormData({...formData, category: cat})}
                        className={cn(
                          "py-3 px-4 rounded-xl text-xs font-bold transition-all text-left flex items-center gap-2",
                          formData.category === cat ? "bg-green-600 text-white shadow-lg" : "bg-gray-50 text-gray-500 border-2 border-transparent hover:border-green-200"
                        )}
                      >
                        <Tag size={14} />
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between pt-8">
                  <button onClick={prevStep} className="font-bold text-gray-400 hover:text-gray-600 transition-all">Back</button>
                  <button 
                    disabled={!formData.title}
                    onClick={nextStep}
                    className="bg-green-600 disabled:bg-gray-200 text-white font-black px-12 py-4 rounded-2xl shadow-xl shadow-green-600/30 flex items-center gap-2 group transition-all"
                  >
                    Pricing Details <ChevronRight size={18} className="group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key={3}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Price (₹)</label>
                    <div className="relative">
                      <IndianRupee size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-green-600" />
                      <input 
                        type="number" 
                        placeholder="0.00"
                        className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl py-4 pl-14 pr-6 focus:outline-none focus:border-green-600 transition-all font-black text-lg text-gray-900"
                        value={formData.price}
                        onChange={e => setFormData({...formData, price: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Unit</label>
                    <select 
                      className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl py-4.5 px-6 focus:outline-none focus:border-green-600 transition-all font-black text-gray-900 appearance-none bg-[url('https://cdn-icons-png.flaticon.com/512/57/57055.png')] bg-no-repeat bg-[right_1.5rem_center] bg-[length:10px]"
                      value={formData.unit}
                      onChange={e => setFormData({...formData, unit: e.target.value})}
                    >
                      <option>Quintal</option>
                      <option>Tonne</option>
                      <option>25kg Bag</option>
                      <option>Kg</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="space-y-4">
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1 flex items-center justify-between">
                       <span>Available Stock</span>
                       <span className="text-green-600 lowercase tracking-normal">in {formData.unit}s</span>
                    </label>
                    <input 
                       type="number" 
                       placeholder="e.g., 500"
                       className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl py-4 px-6 focus:outline-none focus:border-green-600 transition-all font-black text-gray-900"
                       value={formData.stock}
                       onChange={e => setFormData({...formData, stock: e.target.value})}
                    />
                  </div>

                  <div className="space-y-4">
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1 flex items-center gap-2">
                       <MapPin size={14} className="text-green-600" /> Dispatch Location
                    </label>
                    <input 
                       type="text" 
                       placeholder="e.g., Warangal, Telangana"
                       className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl py-4 px-6 focus:outline-none focus:border-green-600 transition-all font-bold text-gray-900"
                       value={formData.location}
                       onChange={e => setFormData({...formData, location: e.target.value})}
                    />
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-100 p-6 rounded-3xl flex items-start gap-4">
                  <Info className="text-blue-600 flex-shrink-0" size={24} />
                  <div className="space-y-1">
                    <h4 className="text-sm font-black text-blue-900">Seller Protection Active</h4>
                    <p className="text-xs text-blue-700/80 leading-relaxed font-medium">Your contact details will only be visible to verified buyers. GST details will be requested during order fulfillment.</p>
                  </div>
                </div>

                <div className="flex justify-between pt-8">
                  <button onClick={prevStep} className="font-bold text-gray-400 hover:text-gray-600 transition-all">Back</button>
                  <button 
                    onClick={handleSubmit}
                    className="bg-green-600 text-white font-black px-16 py-4 rounded-2xl shadow-xl shadow-green-600/30 flex items-center gap-3 group transition-all"
                  >
                    Post on RiceHub
                    <CheckCircle2 size={20} />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div 
                key={4}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-20 text-center"
              >
                <div className="bg-green-100 p-10 rounded-full mb-8 relative">
                   <Sprout size={80} className="text-green-600" />
                   <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 bg-yellow-400 p-3 rounded-full border-4 border-white shadow-lg"
                   >
                     <CheckCircle2 size={32} className="text-white" />
                   </motion.div>
                </div>
                <h2 className="text-3xl font-black text-gray-900 mb-3 tracking-tight tracking-tight">Successfully Posted!</h2>
                <p className="text-gray-500 font-medium max-w-xs mx-auto mb-10">Your rice listing is now live in the marketplace and being shown to nearby buyers.</p>
                <div className="flex gap-4">
                   <button onClick={() => navigate('/home')} className="bg-white border-2 border-gray-100 text-gray-900 font-black px-8 py-4 rounded-2xl shadow-lg ring-1 ring-gray-100">Go Home</button>
                   <button onClick={() => navigate('/profile')} className="bg-gray-900 text-white font-black px-8 py-4 rounded-2xl shadow-xl shadow-gray-200">View Profile</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Layout>
  );
}
