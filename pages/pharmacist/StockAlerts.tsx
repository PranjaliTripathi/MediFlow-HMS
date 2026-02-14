
import React from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { AlertCircle, Clock, XCircle, Package, ArrowRight, ShieldAlert } from 'lucide-react';

const StockAlerts: React.FC = () => {
  const { medicines } = useData();
  const { lang, t } = useLanguage();
  const isHindi = lang === 'hi';

  const lowStock = medicines.filter(m => !m.disabledInfo?.active && m.quantity > 0 && m.quantity <= m.lowStockLevel);
  const outOfStock = medicines.filter(m => !m.disabledInfo?.active && m.quantity === 0);
  const expiringSoon = medicines.filter(m => {
    const diff = (new Date(m.expiryDate).getTime() - new Date().getTime()) / (1000 * 3600 * 24);
    return diff <= 30 && diff > 0;
  });
  const expired = medicines.filter(m => new Date(m.expiryDate) < new Date());

  const Section = ({ title, items, icon, color }: any) => (
    <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-6">
       <div className="flex items-center justify-between">
          <h3 className={`text-xl font-black flex items-center gap-3 ${color.text}`}>{icon} {title}</h3>
          <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase ${color.bg} ${color.text}`}>{items.length} Items</span>
       </div>
       <div className="space-y-3">
          {items.map((m: any) => (
            <div key={m.id} className="p-5 bg-slate-50 rounded-2xl border border-transparent hover:border-slate-200 transition-all flex items-center justify-between group">
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm text-slate-400 group-hover:bg-slate-900 group-hover:text-white transition-all"><Package size={18}/></div>
                  <div><p className="font-black text-slate-800">{m.name}</p><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{m.batchNo} • Qty: {m.quantity}</p></div>
               </div>
               <button className="p-2 text-slate-300 hover:text-blue-600 transition-all"><ArrowRight size={18}/></button>
            </div>
          ))}
          {items.length === 0 && <p className="py-10 text-center text-slate-300 font-black uppercase tracking-widest italic opacity-50">Node Secure - No Alerts</p>}
       </div>
    </div>
  );

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="bg-slate-900 p-10 rounded-[3.5rem] text-white flex items-center gap-8 shadow-2xl relative overflow-hidden">
         <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full -mr-32 -mt-32 blur-3xl" />
         <div className="w-20 h-20 bg-white/10 rounded-[2rem] flex items-center justify-center backdrop-blur-md"><ShieldAlert size={48} className="text-blue-400" /></div>
         <div>
            <h1 className="text-4xl font-black tracking-tight">{t('pharmacy.nav.alerts')}</h1>
            <p className="text-slate-400 font-bold mt-1 uppercase tracking-[0.2em] text-xs">Clinical Supply Chain Awareness System</p>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
         <Section title={isHindi ? 'आउट ऑफ स्टॉक' : 'Stock Depleted'} items={outOfStock} icon={<XCircle/>} color={{text: 'text-red-600', bg: 'bg-red-50'}} />
         <Section title={isHindi ? 'लो स्टॉक' : 'Low Reservoir'} items={lowStock} icon={<AlertCircle/>} color={{text: 'text-orange-500', bg: 'bg-orange-50'}} />
         <Section title={isHindi ? 'एक्सपायरी (30 दिन)' : 'Impending Expiry'} items={expiringSoon} icon={<Clock/>} color={{text: 'text-amber-600', bg: 'bg-amber-50'}} />
         <Section title={isHindi ? 'एक्सपायर हो चुका' : 'Expired Payload'} items={expired} icon={<ShieldAlert/>} color={{text: 'text-red-900', bg: 'bg-red-100'}} />
      </div>
    </div>
  );
};

export default StockAlerts;
