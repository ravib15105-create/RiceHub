import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  BarChart3, Users, ShoppingBag, DollarSign, TrendingUp, AlertCircle, 
  CheckCircle2, Clock, MapPin, Search, Filter, ShieldCheck, 
  ArrowUpRight, ArrowDownRight, Activity, Brain
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';
import Layout from '../components/layout/Layout';
import { cn } from '../lib/utils';

const data = [
  { name: 'Jan', sales: 4000, revenue: 2400 },
  { name: 'Feb', sales: 3000, revenue: 1398 },
  { name: 'Mar', sales: 2000, revenue: 9800 },
  { name: 'Apr', sales: 2780, revenue: 3908 },
  { name: 'May', sales: 1890, revenue: 4800 },
  { name: 'Jun', sales: 2390, revenue: 3800 },
];

export default function Dashboard() {
  const [role, setRole] = useState<'admin' | 'seller'>('seller');

  const stats = [
    { label: 'Total Revenue', value: '₹12.5L', change: '+12.5%', icon: DollarSign, color: 'bg-green-500' },
    { label: 'Active Orders', value: '48', change: '+4', icon: ShoppingBag, color: 'bg-blue-500' },
    { label: 'Total Buyers', value: '1.2k', change: '+28%', icon: Users, color: 'bg-purple-500' },
    { label: 'Growth Rate', value: '18%', change: '+2.1%', icon: Activity, color: 'bg-yellow-500' },
  ];

  return (
    <Layout>
      <div className="p-6 md:p-8 space-y-8 bg-gray-50/50 min-h-screen">
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-green-600 mb-1">
              <ShieldCheck size={18} />
              <span className="text-[10px] font-black uppercase tracking-widest">Verified Seller Dashboard</span>
            </div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Business Overview</h1>
          </div>
          <div className="flex bg-white p-1 rounded-2xl shadow-sm border border-gray-100">
            <button 
              onClick={() => setRole('seller')}
              className={cn("px-6 py-2.5 rounded-xl text-xs font-bold transition-all", role === 'seller' ? "bg-gray-900 text-white shadow-lg" : "text-gray-500")}
            >
              Seller View
            </button>
            <button 
              onClick={() => setRole('admin')}
              className={cn("px-6 py-2.5 rounded-xl text-xs font-bold transition-all", role === 'admin' ? "bg-gray-900 text-white shadow-lg" : "text-gray-500")}
            >
              Admin View
            </button>
          </div>
        </div>

        {/* AI Business Advisor Section */}
        <section className="bg-gradient-to-br from-indigo-950 via-gray-900 to-black rounded-[32px] p-8 text-white relative overflow-hidden shadow-2xl">
           <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 rounded-full -mr-32 -mt-32 blur-[100px]" />
           <div className="flex items-start justify-between relative z-10">
              <div className="space-y-4 max-w-xl">
                 <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-2xl border border-white/10">
                    <Brain size={20} className="text-indigo-400" />
                    <span className="text-[10px] font-black uppercase tracking-widest">AI Market Analysis</span>
                 </div>
                 <h2 className="text-2xl font-bold">Best time to release Sona Masuri stock?</h2>
                 <p className="text-indigo-200/80 font-medium leading-relaxed">
                    Based on recent rain patterns in Telangana and export demand spikes, prices are expected to rise by 8% in the next 15 days. We recommend holding 40% of your current inventory for early June.
                 </p>
                 <div className="flex gap-4 pt-2">
                    <button className="bg-white text-gray-900 px-6 py-3 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-all flex items-center gap-2">
                       Full Report <TrendingUp size={16} />
                    </button>
                    <button className="bg-white/10 text-white px-6 py-3 rounded-xl font-bold text-sm border border-white/10 hover:bg-white/20 transition-all">
                       Optimize Listings
                    </button>
                 </div>
              </div>
              <div className="hidden lg:block">
                 <div className="w-32 h-32 border-4 border-indigo-500/20 rounded-full flex items-center justify-center relative">
                    <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                        className="absolute inset-0 border-t-4 border-indigo-500 rounded-full" 
                    />
                    <div className="text-center">
                        <p className="text-3xl font-black">92%</p>
                        <p className="text-[8px] font-bold uppercase text-indigo-400 tracking-widest">Market Score</p>
                    </div>
                 </div>
              </div>
           </div>
        </section>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:shadow-gray-200/40 transition-all group cursor-pointer"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={cn("p-3 rounded-2xl text-white group-hover:scale-110 transition-transform", stat.color)}>
                  <stat.icon size={22} />
                </div>
                <div className="flex items-center text-green-500 text-xs font-black bg-green-50 px-2 py-1 rounded-lg">
                  <ArrowUpRight size={14} />
                  {stat.change}
                </div>
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
                <h3 className="text-2xl font-black text-gray-900">{stat.value}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h3 className="text-lg font-black text-gray-900">Revenue Stream</h3>
                <p className="text-xs text-gray-400 font-bold uppercase">Monthly financial trends</p>
              </div>
              <select className="bg-gray-50 border-none rounded-xl text-xs font-bold px-4 py-2 outline-none">
                <option>Last 6 Months</option>
                <option>Last Year</option>
              </select>
            </div>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#16a34a" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#16a34a" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} dy={10} />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontWeight: 700 }}
                  />
                  <Area type="monotone" dataKey="sales" stroke="#16a34a" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pending Verification / Moderation Table */}
          <div className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-100">
               <div className="flex items-center justify-between mb-8">
                  <h3 className="text-lg font-black text-gray-900">Recent Verifications</h3>
                  <button className="text-green-600 text-[10px] font-black uppercase hover:underline">View All</button>
               </div>
               <div className="space-y-6">
                 {[1, 2, 3, 4].map((item) => (
                   <div key={item} className="flex items-center justify-between group">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center p-0.5 border border-gray-100 group-hover:border-green-200 transition-colors">
                           <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=v${item}`} className="rounded-xl" />
                        </div>
                        <div>
                          <p className="text-sm font-black text-gray-900">Sri Sai Wholesalers</p>
                          <p className="text-[10px] text-gray-400 font-bold uppercase flex items-center gap-1">
                             <MapPin size={10} /> Karimnagar, TS
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                         <div className="text-right">
                           <p className="text-xs font-black text-gray-900">₹8.4L</p>
                           <p className="text-[10px] text-gray-400 font-bold">Volume</p>
                         </div>
                         <button className="bg-gray-100 text-gray-400 px-4 py-2 rounded-xl text-[10px] font-black uppercase hover:bg-green-600 hover:text-white transition-all">
                            Verify
                         </button>
                      </div>
                   </div>
                 ))}
               </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
