import { useState } from 'react';
import { motion } from 'motion/react';
import { Package, Truck, CheckCircle2, Clock, MapPin, ChevronRight, Search, Filter, Calendar, CreditCard, ExternalLink, QrCode } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { cn } from '../lib/utils';

type OrderStatus = 'processing' | 'shipped' | 'delivered' | 'cancelled';

interface OrderItem {
  id: string;
  productName: string;
  quantity: string;
  price: string;
  date: string;
  status: OrderStatus;
  orderId: string;
  location: string;
}

const MOCK_ORDERS: OrderItem[] = [
  { id: '1', productName: 'Premium Aged Basmati Rice', quantity: '5 Tonnes', price: '₹2,10,000', date: '12 May, 2026', status: 'shipped', orderId: 'RH-99821', location: 'Dispatching from Warangal' },
  { id: '2', productName: 'Sona Masuri New Crop', quantity: '2 Tonnes', price: '₹64,000', date: '10 May, 2026', status: 'delivered', orderId: 'RH-88712', location: 'Delivered to Guntur' },
  { id: '3', productName: 'Organic Brown Rice', quantity: '500 kg', price: '₹26,000', date: '08 May, 2026', status: 'delivered', orderId: 'RH-77623', location: 'Delivered to Hyderabad' },
];

export default function Orders() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'active' | 'completed'>('active');
  const [selectedOrder, setSelectedOrder] = useState<OrderItem | null>(null);

  return (
    <Layout>
      <div className="bg-brand-bg min-h-screen">
        {/* Header Section */}
        <div className="bg-white px-6 py-8 border-b border-gray-100">
           <h1 className="text-3xl font-black text-brand-text tracking-tighter mb-6">Your Logistical Network</h1>
           
           <div className="flex bg-brand-bg p-1.5 rounded-2xl w-full sm:w-80 border border-brand-green/5">
              <button 
                onClick={() => setActiveTab('active')}
                className={cn("flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all", activeTab === 'active' ? "bg-white text-brand-green shadow-premium" : "text-gray-400")}
              >
                In Transit
              </button>
              <button 
                onClick={() => setActiveTab('completed')}
                className={cn("flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all", activeTab === 'completed' ? "bg-white text-brand-green shadow-premium" : "text-gray-400")}
              >
                Archive
              </button>
           </div>
        </div>

        <div className="p-6 max-w-4xl mx-auto space-y-8">
           {MOCK_ORDERS.filter(o => activeTab === 'active' ? o.status !== 'delivered' : o.status === 'delivered').map((order, idx) => (
             <motion.div 
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-[40px] overflow-hidden shadow-premium border border-gray-50 hover:shadow-2xl transition-all group"
             >
                <div className="p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8 pb-8 border-b border-gray-50">
                    <div className="flex items-center gap-5">
                      <div className="bg-brand-green/10 p-4 rounded-2xl text-brand-green border border-brand-green/20">
                        <Package size={28} />
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">REFERENCE: {order.orderId}</p>
                        <h3 className="text-xl font-black text-brand-text tracking-tight">{order.productName}</h3>
                      </div>
                    </div>
                    <div className="text-left sm:text-right">
                       <p className="text-2xl font-black text-brand-green tracking-tighter">{order.price}</p>
                       <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">{order.quantity}</p>
                    </div>
                  </div>

                  {/* Tracking Timeline */}
                  <div className="space-y-10 relative mb-10">
                     <div className="absolute left-[27px] top-8 bottom-8 w-1 bg-brand-bg rounded-full" />
                     
                     <div className="flex items-start gap-6">
                        <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center z-10 border-4 border-white shadow-premium transition-colors", order.status === 'processing' || order.status === 'shipped' || order.status === 'delivered' ? "bg-brand-green text-white" : "bg-brand-bg text-gray-300")}>
                           <Clock size={24} />
                        </div>
                        <div className="pt-2">
                           <p className="text-sm font-black text-brand-text uppercase tracking-widest">Order Verified</p>
                           <p className="text-[10px] text-gray-400 font-bold uppercase mt-1 tracking-wider">Authentication Success • 10:30 AM</p>
                        </div>
                     </div>

                     <div className="flex items-start gap-6">
                        <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center z-10 border-4 border-white shadow-premium transition-colors", order.status === 'shipped' || order.status === 'delivered' ? "bg-brand-green text-white" : "bg-brand-bg text-gray-300")}>
                           <Truck size={24} />
                        </div>
                        <div className="pt-2">
                           <p className="text-sm font-black text-brand-text uppercase tracking-widest">Fleet Dispatch</p>
                           <p className="text-[10px] text-gray-400 font-bold uppercase mt-1 tracking-wider">{order.location}</p>
                        </div>
                        {order.status === 'shipped' && (
                          <div className="ml-auto animate-pulse flex items-center gap-2 bg-brand-green/10 text-brand-green px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-brand-green/20">
                            <div className="w-2 h-2 bg-brand-green rounded-full shadow-[0_0_8px_#2E7D32]" />
                            Live Hub
                          </div>
                        )}
                     </div>

                     <div className="flex items-start gap-6">
                        <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center z-10 border-4 border-white shadow-premium transition-colors", order.status === 'delivered' ? "bg-brand-green text-white" : "bg-brand-bg text-gray-300")}>
                           <CheckCircle2 size={24} />
                        </div>
                        <div className="pt-2">
                           <p className="text-sm font-black text-brand-text uppercase tracking-widest">Final Ledger</p>
                           <p className="text-[10px] text-gray-400 font-bold uppercase mt-1 tracking-wider">Projected Completion: May 14</p>
                        </div>
                     </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                     <button className="flex items-center justify-center gap-3 bg-brand-text text-white py-5 rounded-[24px] font-black text-xs uppercase shadow-premium tracking-[0.1em] hover:scale-102 active:scale-95 transition-all">
                        <MapPin size={18} />
                        Realtime Tracking
                     </button>
                     <button className="flex items-center justify-center gap-3 bg-brand-bg text-brand-text py-5 rounded-[24px] font-black text-xs uppercase border border-gray-100 hover:bg-white transition-all">
                        <QrCode size={18} />
                        Compliance Docs
                     </button>
                  </div>
                </div>

                {/* Seller Detail Toggle Area */}
                <div className="bg-brand-bg/50 p-6 border-t border-gray-50 flex items-center justify-between">
                   <div className="flex items-center gap-4">
                      <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${order.id}`} className="w-10 h-10 rounded-xl bg-white border border-gray-100 shadow-sm" />
                      <div>
                        <p className="text-[10px] font-black text-brand-text uppercase tracking-widest leading-none mb-1">Sourced via</p>
                        <p className="text-xs font-black text-brand-green">Royal Rice Corporation</p>
                      </div>
                   </div>
                   <button className="bg-white p-2.5 rounded-xl border border-gray-100 text-brand-green hover:shadow-md transition-all">
                      <ChevronRight size={20} />
                   </button>
                </div>
             </motion.div>
           ))}

           {MOCK_ORDERS.filter(o => activeTab === 'active' ? o.status !== 'delivered' : o.status === 'delivered').length === 0 && (
             <div className="py-24 text-center space-y-6">
                <div className="bg-white p-10 rounded-full shadow-premium inline-block">
                   <Calendar size={56} className="text-brand-bg-dark opacity-10" />
                </div>
                <h3 className="text-2xl font-black text-gray-300 tracking-tighter">No active logistics found</h3>
                <button onClick={() => navigate('/home')} className="bg-brand-green text-white px-8 py-4 rounded-[20px] font-black uppercase tracking-widest text-xs shadow-premium flex items-center gap-3 mx-auto hover:scale-105 transition-all">
                   Enter Marketplace <ExternalLink size={18} />
                </button>
             </div>
           )}
        </div>
      </div>
    </Layout>
  );
}
