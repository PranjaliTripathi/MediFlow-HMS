
import React from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { BarChart2, PieChart, TrendingUp, Download, Calendar, DollarSign, Package, UserCheck } from 'lucide-react';

const PharmacyReports: React.FC = () => {
  const { pharmacyBills, medicines } = useData();
  const { lang, t } = useLanguage();
  const isHindi = lang === 'hi';

  const totalRevenue = pharmacyBills.reduce((acc, curr) => acc + curr.total, 0);
  const totalStockVal = medicines.reduce((acc, curr) => acc + (curr.quantity * curr.purchasePrice), 0);

  const ReportCard = ({ title, value, icon, color, sub }: any) => (
    <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-6 group hover:shadow-xl transition-all">
       <div className={`w-16 h-16 ${color} text-white rounded-[1.5rem] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>{icon}</div>
       <div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{title}</p>
          <p className="text-3xl font-black text-slate-900 leading-none">{value}</p>
          <p className="text-xs font-bold text-slate-500 mt-2">{sub}</p>
       </div>
       <button className="w-full py-3 bg-slate-50 text-slate-400 hover:text-blue-600 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all">View Analytics</button>
    </div>
  );

  return (
    <div className="space-y-12 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">{t('pharmacy.nav.reports')}</h1>
          <p className="text-slate-500 font-bold">{isHindi ? 'व्यवसाय और इन्वेंटरी विश्लेषण' : 'Business intelligence and clinical inventory analytics'}</p>
        </div>
        <button className="flex items-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-2xl font-black shadow-xl hover:bg-black transition-all active:scale-95">
          <Download size={20}/> Export Data
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
         <ReportCard title="Total Revenue" value={`₹${totalRevenue.toLocaleString()}`} icon={<DollarSign/>} color="bg-emerald-600" sub="+12% from last month" />
         <ReportCard title="Inventory Value" value={`₹${totalStockVal.toLocaleString()}`} icon={<Package/>} color="bg-blue-600" sub="SKU count: 42" />
         <ReportCard title="Bills Generated" value={pharmacyBills.length} icon={<BarChart2/>} color="bg-indigo-600" sub="98% Success Rate" />
         <ReportCard title="Stock Efficiency" value="84%" icon={<TrendingUp/>} color="bg-purple-600" sub="Optimal replenishment" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
         <div className="bg-white p-10 rounded-[4rem] border border-slate-100 shadow-sm">
            <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3"><Calendar className="text-blue-600" /> Recent Daily Sales</h3>
            <div className="space-y-4">
               {[
                 { date: '25 May 2024', count: 42, total: 24500 },
                 { date: '24 May 2024', count: 38, total: 18400 },
                 { date: '23 May 2024', count: 56, total: 32100 },
                 { date: '22 May 2024', count: 29, total: 12500 }
               ].map((day, idx) => (
                 <div key={idx} className="flex justify-between items-center p-6 bg-slate-50 rounded-[2rem]">
                    <div><p className="font-black text-slate-800">{day.date}</p><p className="text-[10px] font-black text-slate-400 uppercase">{day.count} Invoices</p></div>
                    <p className="text-xl font-black text-emerald-600">₹{day.total}</p>
                 </div>
               ))}
            </div>
         </div>

         <div className="bg-slate-900 p-10 rounded-[4rem] text-white shadow-2xl space-y-10">
            <h3 className="text-xl font-black flex items-center gap-3"><PieChart className="text-blue-400" /> Top Medicines</h3>
            <div className="space-y-6">
               {[
                 { name: 'Paracetamol 500mg', share: 24, val: 840 },
                 { name: 'Cetirizine 10mg', share: 18, val: 620 },
                 { name: 'Amoxicillin 250mg', share: 14, val: 490 },
                 { name: 'Metformin 500mg', share: 12, val: 410 }
               ].map((m, idx) => (
                 <div key={idx} className="space-y-2">
                    <div className="flex justify-between items-end"><p className="font-bold text-sm">{m.name}</p><p className="text-xs font-black text-blue-400">{m.share}%</p></div>
                    <div className="w-full bg-white/10 h-2.5 rounded-full overflow-hidden">
                       <div className="bg-blue-500 h-full rounded-full" style={{ width: `${m.share}%` }} />
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
};

export default PharmacyReports;
