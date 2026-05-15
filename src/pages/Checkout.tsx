import { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Truck, CreditCard, Apple, CheckCircle2, ArrowLeft, ArrowRight, Wallet, Zap } from 'lucide-react';
import Layout from '../components/layout/Layout';

export default function Checkout() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('card');

  return (
    <Layout>
      <div className="bg-brand-cream min-h-screen pb-20">
        <div className="bg-brand-charcoal pt-12 pb-24 px-4 text-center">
           <h2 className="text-4xl font-black text-white tracking-tighter uppercase font-montserrat mb-4">
              Secure <span className="italic text-brand-gold">Checkout</span>
           </h2>
           <div className="flex items-center justify-center gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-2">
                   <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-black ${step >= i ? 'bg-brand-gold text-white' : 'bg-white/10 text-white/40 border border-white/10'}`}>
                      {i}
                   </div>
                   {i < 3 && <div className={`w-12 h-[2px] ${step > i ? 'bg-brand-gold' : 'bg-white/10'}`} />}
                </div>
              ))}
           </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 -mt-12">
           <div className="grid lg:grid-cols-[1fr_350px] gap-8">
              <div className="space-y-8">
                 {step === 1 && (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="glass p-8 rounded-[3rem] shadow-premium"
                    >
                       <h3 className="text-xl font-black text-brand-charcoal mb-8 uppercase tracking-tighter">Shipping Details</h3>
                       <div className="grid md:grid-cols-2 gap-6 mb-8">
                          <div className="space-y-2">
                             <label className="text-[10px] font-black uppercase tracking-widest text-brand-charcoal/40 ml-4">Full Name</label>
                             <input type="text" placeholder="John Doe" className="w-full bg-brand-charcoal/5 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-brand-green/20 outline-none font-bold" />
                          </div>
                          <div className="space-y-2">
                             <label className="text-[10px] font-black uppercase tracking-widest text-brand-charcoal/40 ml-4">Phone Number</label>
                             <input type="tel" placeholder="+91 98765 43210" className="w-full bg-brand-charcoal/5 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-brand-green/20 outline-none font-bold" />
                          </div>
                          <div className="md:col-span-2 space-y-2">
                             <label className="text-[10px] font-black uppercase tracking-widest text-brand-charcoal/40 ml-4">Delivery Address</label>
                             <textarea rows={3} placeholder="Flat no, Street, Area..." className="w-full bg-brand-charcoal/5 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-brand-green/20 outline-none font-bold resize-none" />
                          </div>
                          <div className="space-y-2">
                             <label className="text-[10px] font-black uppercase tracking-widest text-brand-charcoal/40 ml-4">City</label>
                             <input type="text" placeholder="Hyderabad" className="w-full bg-brand-charcoal/5 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-brand-green/20 outline-none font-bold" />
                          </div>
                          <div className="space-y-2">
                             <label className="text-[10px] font-black uppercase tracking-widest text-brand-charcoal/40 ml-4">Pincode</label>
                             <input type="text" placeholder="500001" className="w-full bg-brand-charcoal/5 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-brand-green/20 outline-none font-bold" />
                          </div>
                       </div>
                       <button 
                         onClick={() => setStep(2)}
                         className="w-full py-5 bg-brand-charcoal text-white rounded-3xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:bg-brand-green transition-all"
                       >
                          Next Step <ArrowRight size={18} />
                       </button>
                    </motion.div>
                 )}

                 {step === 2 && (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="glass p-8 rounded-[3rem] shadow-premium"
                    >
                       <h3 className="text-xl font-black text-brand-charcoal mb-8 uppercase tracking-tighter">Payment Method</h3>
                       <div className="space-y-4 mb-10">
                          <button 
                            onClick={() => setPaymentMethod('card')}
                            className={`w-full p-6 flex items-center justify-between border-2 rounded-[2rem] transition-all ${paymentMethod === 'card' ? 'border-brand-green bg-brand-green/5' : 'border-brand-charcoal/5 hover:border-brand-green/30'}`}
                          >
                             <div className="flex items-center gap-4 text-left">
                                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-brand-charcoal shadow-sm">
                                   <CreditCard />
                                </div>
                                <div>
                                   <p className="font-black text-brand-charcoal text-sm uppercase tracking-tight">Credit / Debit Card</p>
                                   <p className="text-[10px] font-bold text-brand-charcoal/40">Visa, Mastercard, RuPay</p>
                                </div>
                             </div>
                             <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'card' ? 'border-brand-green bg-brand-green' : 'border-brand-charcoal/10'}`}>
                                {paymentMethod === 'card' && <div className="w-2 h-2 bg-white rounded-full" />}
                             </div>
                          </button>

                          <button 
                            onClick={() => setPaymentMethod('upi')}
                            className={`w-full p-6 flex items-center justify-between border-2 rounded-[2rem] transition-all ${paymentMethod === 'upi' ? 'border-brand-green bg-brand-green/5' : 'border-brand-charcoal/5 hover:border-brand-green/30'}`}
                          >
                             <div className="flex items-center gap-4 text-left">
                                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-brand-charcoal shadow-sm">
                                   <Zap />
                                </div>
                                <div>
                                   <p className="font-black text-brand-charcoal text-sm uppercase tracking-tight">GPay / PhonePe / UPI</p>
                                   <p className="text-[10px] font-bold text-brand-charcoal/40 border-none">Instant Secure Payment</p>
                                </div>
                             </div>
                             <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'upi' ? 'border-brand-green bg-brand-green' : 'border-brand-charcoal/10'}`}>
                                {paymentMethod === 'upi' && <div className="w-2 h-2 bg-white rounded-full" />}
                             </div>
                          </button>
                       </div>
                       <div className="flex gap-4">
                          <button onClick={() => setStep(1)} className="flex-1 py-5 bg-brand-charcoal/5 text-brand-charcoal rounded-3xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3">
                             <ArrowLeft size={18} /> Back
                          </button>
                          <button onClick={() => setStep(3)} className="flex-[2] py-5 bg-brand-green text-white rounded-3xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 shadow-xl">
                             Pay Now ₹1,250
                          </button>
                       </div>
                    </motion.div>
                 )}

                 {step === 3 && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="glass p-12 rounded-[3rem] text-center shadow-premium"
                    >
                       <div className="w-24 h-24 bg-brand-green rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl">
                          <CheckCircle2 size={48} className="text-white" />
                       </div>
                       <h3 className="text-3xl font-black text-brand-charcoal tracking-tighter mb-4 uppercase">Order Placed!</h3>
                       <p className="text-brand-charcoal/50 font-bold text-sm mb-12 uppercase tracking-widest">Order #RH-24901 is being processed</p>
                       <div className="bg-brand-charcoal/5 p-6 rounded-3xl border border-brand-charcoal/5 mb-12">
                          <div className="flex items-center gap-4 text-left">
                             <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-brand-green">
                                <Truck size={20} />
                             </div>
                             <div>
                                <p className="text-[10px] font-black uppercase text-brand-charcoal/40 tracking-widest">Next Step</p>
                                <p className="text-xs font-black text-brand-charcoal">Delivery within 6 Hours (Hyderabad Express)</p>
                             </div>
                          </div>
                       </div>
                       <button 
                         onClick={() => navigate('/home')}
                         className="w-full py-5 bg-brand-charcoal text-white rounded-3xl font-black uppercase tracking-widest text-xs"
                       >
                          Back to Home
                       </button>
                    </motion.div>
                 )}
              </div>

              {/* Order Sidebar */}
              <aside className="space-y-6">
                 <div className="glass p-8 rounded-[3rem] shadow-premium">
                    <h4 className="text-[11px] font-black text-brand-charcoal/40 uppercase tracking-[0.2em] mb-6 border-b border-brand-charcoal/10 pb-4">In your load</h4>
                    <div className="space-y-4 mb-10">
                       <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-white rounded-xl overflow-hidden border border-brand-charcoal/5">
                             <img src="https://picsum.photos/seed/rice1/100/100" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          </div>
                          <div>
                             <p className="text-xs font-black text-brand-charcoal leading-tight">Royal Basmati</p>
                             <p className="text-[9px] font-bold text-brand-charcoal/40 uppercase">5 KG x 1</p>
                          </div>
                          <p className="text-xs font-black ml-auto">₹399</p>
                       </div>
                    </div>
                    <div className="space-y-2 mb-6 text-xs font-bold text-brand-charcoal/60">
                       <div className="flex justify-between"><span>Subtotal</span><span>₹399</span></div>
                       <div className="flex justify-between"><span>Delivery</span><span className="text-brand-green">Free</span></div>
                    </div>
                    <div className="flex justify-between pt-4 border-t border-brand-charcoal/10">
                       <span className="text-sm font-black uppercase">Total</span>
                       <span className="text-xl font-black text-brand-charcoal">₹399</span>
                    </div>
                 </div>
                 <div className="p-6 bg-brand-charcoal rounded-[2rem] text-white flex items-center gap-4">
                    <ShieldCheck className="text-brand-gold" />
                    <div>
                       <p className="text-[9px] font-black uppercase tracking-widest text-white/40 mb-1">Guaranteed</p>
                       <p className="text-[10px] font-bold">Encrypted Checkout</p>
                    </div>
                 </div>
              </aside>
           </div>
        </div>
      </div>
    </Layout>
  );
}
