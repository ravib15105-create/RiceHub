import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, Trash2, ArrowRight, Minus, Plus, ShieldCheck, Truck, Zap } from 'lucide-react';
import Layout from '../components/layout/Layout';

const initialCart = [
  {
    id: '1',
    name: 'Royal Heritage Aged Basmati',
    brand: 'RiceHub Premium',
    price: 399,
    weight: '5 KG',
    quantity: 1,
    image: 'https://picsum.photos/seed/rice1/400/500',
  },
  {
    id: '2',
    name: 'Signature Sona Masoori',
    brand: 'Stone Mill',
    price: 320,
    weight: '5 KG',
    quantity: 2,
    image: 'https://picsum.photos/seed/rice2/400/500',
  }
];

export default function Cart() {
  const navigate = useNavigate();
  const [items, setItems] = useState(initialCart);

  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const delivery = subtotal > 2500 ? 0 : 99;
  const total = subtotal + delivery;

  const updateQuantity = (id: string, delta: number) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <Layout>
      <div className="bg-brand-cream min-h-screen pb-20">
        <div className="bg-brand-charcoal pt-12 pb-24 px-4 text-center">
           <div className="inline-flex items-center gap-2 mb-4">
              <ShoppingBag className="text-brand-gold animate-bounce" size={24} />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-gold">Awaiting Checkout</span>
           </div>
           <h2 className="text-5xl font-black text-white tracking-tighter font-montserrat">
              YOUR <span className="italic text-brand-gold">CART</span>
           </h2>
        </div>

        <div className="max-w-7xl mx-auto px-4 -mt-12">
           <div className="grid lg:grid-cols-[1fr_400px] gap-8">
              <div className="space-y-6">
                 {items.length === 0 ? (
                    <div className="glass p-20 rounded-[3rem] text-center">
                       <p className="text-2xl font-black text-brand-charcoal/40 uppercase tracking-widest mb-6">Your cart is empty</p>
                       <button className="px-10 py-5 bg-brand-green text-white rounded-full font-black uppercase tracking-widest text-xs">Start Shopping</button>
                    </div>
                 ) : (
                    <AnimatePresence>
                       {items.map((item) => (
                          <motion.div 
                            key={item.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="glass p-6 rounded-[2.5rem] flex flex-col md:flex-row gap-6 items-center shadow-sm"
                          >
                             <div className="w-24 h-24 rounded-3xl overflow-hidden border border-brand-charcoal/5">
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                             </div>
                             <div className="flex-1 text-center md:text-left">
                                <h4 className="text-lg font-black text-brand-charcoal leading-tight mb-1">{item.name}</h4>
                                <p className="text-[10px] font-bold text-brand-charcoal/40 uppercase tracking-widest mb-6">{item.brand} • {item.weight}</p>
                                <div className="flex items-center justify-center md:justify-start gap-4">
                                   <div className="flex items-center bg-brand-charcoal/5 rounded-xl overflow-hidden p-1 border border-brand-charcoal/5">
                                      <button onClick={() => updateQuantity(item.id, -1)} className="p-2 hover:bg-white transition-colors rounded-lg"><Minus size={14} /></button>
                                      <span className="px-4 font-black text-sm">{item.quantity}</span>
                                      <button onClick={() => updateQuantity(item.id, 1)} className="p-2 hover:bg-white transition-colors rounded-lg"><Plus size={14} /></button>
                                   </div>
                                   <button onClick={() => removeItem(item.id)} className="p-3 text-red-400 hover:bg-red-50 rounded-xl transition-colors">
                                      <Trash2 size={18} />
                                   </button>
                                </div>
                             </div>
                             <div className="md:text-right">
                                <p className="text-2xl font-black text-brand-charcoal tracking-tighter">₹{item.price * item.quantity}</p>
                                <p className="text-[10px] font-bold text-brand-charcoal/40 uppercase">₹{item.price} / unit</p>
                             </div>
                          </motion.div>
                       ))}
                    </AnimatePresence>
                 )}

                 {/* Subscription Upsell */}
                 <div className="p-8 bg-brand-green rounded-[3rem] text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-premium">
                    <div className="flex items-center gap-6">
                       <div className="w-16 h-16 bg-white/20 rounded-3xl flex items-center justify-center text-brand-gold">
                          <Zap size={32} className="fill-current" />
                       </div>
                       <div>
                          <h4 className="text-xl font-black tracking-tight mb-1">Convert to Subscription</h4>
                          <p className="text-white/60 text-sm">Save 15% immediately and get free delivery forever.</p>
                       </div>
                    </div>
                    <button 
                       onClick={() => navigate('/membership')}
                       className="px-8 py-4 bg-brand-gold text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:scale-105 transition-transform shrink-0 shadow-lg"
                    >
                       Activate Sub
                    </button>
                 </div>
              </div>

              {/* Order Summary */}
              <aside className="space-y-6">
                 <div className="glass p-8 rounded-[3rem] sticky top-32 shadow-premium">
                    <h3 className="text-xl font-black text-brand-charcoal mb-8 border-b border-brand-charcoal/10 pb-4 uppercase tracking-tighter">Summary</h3>
                    <div className="space-y-4 mb-8">
                       <div className="flex justify-between items-center text-sm font-bold text-brand-charcoal/60">
                          <span>Subtotal</span>
                          <span>₹{subtotal}</span>
                       </div>
                       <div className="flex justify-between items-center text-sm font-bold text-brand-charcoal/60">
                          <span>Delivery Fee</span>
                          <span className={delivery === 0 ? 'text-brand-green font-black uppercase' : ''}>{delivery === 0 ? 'Free' : `₹${delivery}`}</span>
                       </div>
                       <div className="flex justify-between items-center text-sm font-bold text-brand-charcoal/60">
                          <span>GST (5%)</span>
                          <span>₹{(subtotal * 0.05).toFixed(0)}</span>
                       </div>
                    </div>
                    <div className="flex justify-between items-center pt-6 border-t border-brand-charcoal/10 mb-10">
                       <span className="text-lg font-black text-brand-charcoal font-montserrat uppercase">Total</span>
                       <span className="text-3xl font-black text-brand-green tracking-tighter">₹{total + Math.round(subtotal * 0.05)}</span>
                    </div>
                    <button 
                      onClick={() => navigate('/checkout')}
                      className="w-full py-5 bg-brand-charcoal text-white rounded-3xl font-black uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-3 hover:bg-brand-green transition-all shadow-xl group"
                    >
                       Proceed to Pay <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                    </button>

                    <div className="mt-8 pt-8 border-t border-brand-charcoal/5 flex flex-col gap-4">
                       <div className="flex items-center gap-3">
                          <ShieldCheck size={20} className="text-brand-green" />
                          <span className="text-[10px] font-black uppercase tracking-widest text-brand-charcoal/40">Secure Encrypted Payments</span>
                       </div>
                       <div className="flex items-center gap-3">
                          <Truck size={20} className="text-brand-green" />
                          <span className="text-[10px] font-black uppercase tracking-widest text-brand-charcoal/40">6-Hour Express Delivery available</span>
                       </div>
                    </div>
                 </div>
              </aside>
           </div>
        </div>
      </div>
    </Layout>
  );
}
