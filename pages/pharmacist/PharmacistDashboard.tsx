
import React from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { 
  ShoppingCart, Package, AlertCircle, Clock, FileText, CheckCircle, TrendingUp, TrendingDown,
  DollarSign, Activity, ShoppingBag, ChevronRight
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const PharmacistDashboard: React.FC = () => {
  const { medicines, pharmacyBills, medications } = useData();
  const { t, lang } = useLanguage();

  const lowStock = medicines.filter(m => m.quantity <= m.lowStockLevel).length;
  const expiring = medicines.filter(m => {
    const exp = new Date(m.expiryDate);
    const today = new Date();
    const diff = (exp.getTime() - today.getTime()) / (1000 * 3600 * 24);
    return diff <= 30 && diff > 0;
  }).length;

  const todaySale = pharmacyBills
    .filter(b => b.date === new Date().toISOString().split('T')[0])
    .reduce((acc, curr) => acc + curr.total, 0);

  const pendingRx = medications.filter(m => m.status === 'ACTIVE').length;

  const stats = [
    { label: t('pharmacy.dashboard.todaySale'), value: `₹${todaySale}`, icon: <DollarSign />, color: 'bg-emerald-600' },
    { label: t('pharmacy.dashboard.stockValue'), value: '₹4.2L', icon: <Package />, color: 'bg-blue-600' },
    { label: t('pharmacy.dashboard.lowStock'), value: lowStock, icon: <AlertCircle />, color: 'bg-orange-500' },
    { label: t('pharmacy.dashboard.expiring'), value: expiring, icon: <Clock />, color: 'bg-red-600' },
  ];

  const chartData = [
    { name: 'Mon', sale: 4000, purchase: 2400 },
    { name: 'Tue', sale: 3000, purchase: 1398 },
    { name: 'Wed', sale: 2000, purchase: 9800 },
    { name: 'Thu', sale: 2780, purchase: 3908 },
    { name: 'Fri', sale: 1890, purchase: 4800 },
    { name: 'Sat', sale: 2390, purchase: 3800 },
    { name: 'Sun', sale: 3490, purchase: 4300 },
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">{t('pharmacy.nav.dashboard')}</h1>
          <p className="text-slate-500 font-bold mt-1 tracking-wide">{lang === 'hi' ? 'फार्मेसी प्रबंधन में आपका स्वागत है' : 'Welcome to Pharmacy Management'} • Real-time Sync Active</p>
        </div>
        <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Inventory Status: Healthy</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
            <div className={`w-14 h-14 ${stat.color} text-white rounded-2xl flex items-center justify-center shadow-lg mb-6 group-hover:scale-110 transition-transform`}>
              {stat.icon}
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
            <p className="text-3xl font-black text-slate-900">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
          <h3 className="text-xl font-black text-slate-900 mb-10 flex items-center gap-3">
            <TrendingUp className="text-blue-600" /> {t('pharmacy.dashboard.chartTitle')}
          </h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorSale" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                <Tooltip contentStyle={{borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} />
                <Area type="monotone" dataKey="sale" stroke="#10b981" strokeWidth={4} fillOpacity={1} fill="url(#colorSale)" />
                <Area type="monotone" dataKey="purchase" stroke="#3b82f6" strokeWidth={4} fillOpacity={0} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-10">
          <div className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl space-y-8">
            <h3 className="text-xl font-black flex items-center gap-3"><Clock className="text-blue-400" /> {t('pharmacy.dashboard.pendingRx')}</h3>
            <div className="space-y-4">
              {medications.filter(m => m.status === 'ACTIVE').slice(0, 4).map((rx, idx) => (
                <div key={idx} className="p-4 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-between">
                   <div>
                      <p className="font-bold text-sm">{rx.name}</p>
                      <p className="text-[10px] text-white/40 uppercase font-black">{rx.prescribedBy}</p>
                   </div>
                   {/* Added missing ChevronRight */}
                   <button className="p-2 bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors">
                      <ChevronRight size={16} />
                   </button>
                </div>
              ))}
              {pendingRx === 0 && <p className="text-white/30 text-center font-bold">{lang === 'hi' ? 'कोई लंबित नहीं' : 'No pending orders'}</p>}
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
             <h3 className="text-xl font-black text-slate-900 flex items-center gap-3"><ShoppingBag className="text-emerald-500" /> {t('pharmacy.dashboard.issuedToday')}</h3>
             <div className="space-y-3">
                <div className="flex items-center justify-between py-2 border-b border-slate-50">
                   <span className="text-sm font-bold text-slate-600">Issued Items</span>
                   <span className="font-black text-slate-900">42</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-slate-50">
                   <span className="text-sm font-bold text-slate-600">Pending Refills</span>
                   <span className="font-black text-slate-900">12</span>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PharmacistDashboard;
