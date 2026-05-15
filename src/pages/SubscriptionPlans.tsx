import { motion } from 'motion/react';
import { ShoppingBag, Zap, Check, Star, ArrowRight, ShieldCheck, Truck } from 'lucide-react';
import Layout from '../components/layout/Layout';

const plans = [
  {
    name: 'Starter',
    price: '0',
    tagline: 'Standard Marketplace Access',
    features: ['Standard Delivery', 'Basic Pricing Index', 'Secure Checkout', 'Market Updates'],
    isPremium: false
  },
  {
    name: 'RiceHub Elite',
    price: '499',
    period: 'per year',
    tagline: 'The Ultimate Choice for Families',
    features: [
      'Free Express Delivery (all orders)',
      '15% Extra Savings on Every Bag',
      'AI Price Drop Alerts (Real-time)',
      'Priority Support',
      'Access to Limited Batch Grains'
    ],
    isPremium: true
  },
  {
    name: 'Merchant Pro',
    price: '2999',
    period: 'per year',
    tagline: 'Built for Hotel & Bulk Buyers',
    features: [
      'Wholesale Mandi Pricing',
      'Direct Logistics Coordination',
      'GST Invoice Support',
      'Dedicated Account Manager',
      'Custom Delivery Schedules'
    ],
    isPremium: false
  }
];

export default function SubscriptionPlans() {
  return (
    <Layout>
      <div className="bg-brand-cream min-h-screen pb-32">
        <div className="bg-brand-charcoal pt-20 pb-40 px-4 text-center">
           <div className="inline-flex items-center gap-2 mb-6 px-4 py-1 bg-white/5 border border-white/10 rounded-full">
              <Star className="text-brand-gold fill-brand-gold" size={14} />
              <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Subscription Benefits</span>
           </div>
           <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter font-montserrat mb-6">
              SMARTER <span className="italic text-brand-gold">RICE.</span><br />
              BETTER SAVINGS.
           </h2>
           <p className="text-white/40 max-w-2xl mx-auto text-lg font-light leading-relaxed">
              Join 10,000+ elite members who save up to ₹15,000 annually on premium aged rice and delivery fees.
           </p>
        </div>

        <div className="max-w-7xl mx-auto px-4 -mt-24 grid md:grid-cols-3 gap-8">
           {plans.map((plan) => (
              <motion.div 
                key={plan.name}
                whileHover={{ y: -10 }}
                className={`relative p-8 rounded-[3rem] shadow-2xl overflow-hidden flex flex-col ${plan.isPremium ? 'bg-brand-green text-white ring-4 ring-brand-gold/30' : 'bg-white text-brand-charcoal'}`}
              >
                 {plan.isPremium && (
                    <div className="absolute top-0 right-0 p-6">
                       <Zap className="fill-brand-gold text-brand-gold" size={32} />
                    </div>
                 )}
                 
                 <div className="mb-8">
                    <h3 className={`text-2xl font-black tracking-tight mb-2 ${plan.isPremium ? 'text-white' : 'text-brand-charcoal'}`}>{plan.name}</h3>
                    <p className={`text-[10px] font-black uppercase tracking-widest ${plan.isPremium ? 'text-white/60' : 'text-brand-charcoal/40'}`}>{plan.tagline}</p>
                 </div>

                 <div className="mb-10 flex items-end gap-2">
                    <span className="text-5xl font-black tracking-tighter">₹{plan.price}</span>
                    <span className={`text-sm font-bold opacity-60 mb-2 uppercase tracking-widest`}>{plan.period}</span>
                 </div>

                 <ul className="space-y-4 mb-12 flex-1">
                    {plan.features.map(f => (
                       <li key={f} className="flex items-start gap-3">
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${plan.isPremium ? 'bg-white/20 text-white' : 'bg-brand-green/10 text-brand-green'}`}>
                             <Check size={12} strokeWidth={3} />
                          </div>
                          <span className="text-sm font-medium leading-tight">{f}</span>
                       </li>
                    ))}
                 </ul>

                 <button 
                   className={`w-full py-5 rounded-3xl font-black uppercase tracking-widest text-xs transition-all shadow-xl active:scale-95 ${plan.isPremium ? 'bg-brand-gold text-white hover:bg-white hover:text-brand-green' : 'bg-brand-charcoal text-white hover:bg-brand-green'}`}
                 >
                    Select {plan.name} Plan
                 </button>
              </motion.div>
           ))}
        </div>

        {/* Feature Highlights bento */}
        <div className="max-w-7xl mx-auto px-4 mt-24">
           <div className="grid md:grid-cols-3 gap-8">
              <div className="glass p-8 rounded-[2.5rem] border border-brand-charcoal/5">
                 <div className="w-14 h-14 bg-brand-gold/10 rounded-2xl flex items-center justify-center text-brand-gold mb-6">
                    <Truck size={28} />
                 </div>
                 <h4 className="text-xl font-black text-brand-charcoal mb-3 uppercase tracking-tight">Express Priority</h4>
                 <p className="text-sm text-brand-charcoal/50 leading-relaxed italic">Get your load delivered within 6 hours across major tech hubs. No delivery slots needed.</p>
              </div>
              <div className="glass p-8 rounded-[2.5rem] border border-brand-charcoal/5">
                 <div className="w-14 h-14 bg-brand-green/10 rounded-2xl flex items-center justify-center text-brand-green mb-6">
                    <Zap size={28} />
                 </div>
                 <h4 className="text-xl font-black text-brand-charcoal mb-3 uppercase tracking-tight">AI Negotiator</h4>
                 <p className="text-sm text-brand-charcoal/50 leading-relaxed italic">Let our AI engine negotiate the best wholesale prices for you daily based on Mandi trends.</p>
              </div>
              <div className="glass p-8 rounded-[2.5rem] border border-brand-charcoal/5">
                 <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-500 mb-6">
                    <ShieldCheck size={28} />
                 </div>
                 <h4 className="text-xl font-black text-brand-charcoal mb-3 uppercase tracking-tight">Farm Transparency</h4>
                 <p className="text-sm text-brand-charcoal/50 leading-relaxed italic">Complete traceability of each bag. Know the farmer, the aging facility, and the quality report.</p>
              </div>
           </div>
        </div>
      </div>
    </Layout>
  );
}
