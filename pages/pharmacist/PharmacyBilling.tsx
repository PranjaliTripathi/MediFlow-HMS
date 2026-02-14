
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { Wallet, Search, Filter, Download, Printer, CreditCard, ChevronRight, Hash, Clock } from 'lucide-react';

const PharmacyBilling: React.FC = () => {
  const { pharmacyBills } = useData();
  const { lang, t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<'ALL' | 'PAID' | 'PENDING'>('ALL');

  const isHindi = lang === 'hi';

  const filtered = pharmacyBills.filter(b => {
    const matchesSearch = b.patientName.toLowerCase().includes(searchTerm.toLowerCase()) || b.id.includes(searchTerm);
    const matchesFilter = filter === 'ALL' || b.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t('pharmacy.nav.billing')}</h1>
          <p className="text-slate-500 font-bold">{isHindi ? 'फार्मेसी राजस्व और चालान इतिहास' : 'Pharmacy revenue tracking and invoice archival'}</p>
        </div>
        <div className="flex bg-white p-1.5 rounded-2xl border border-slate-100 shadow-sm shrink-0">
          {['ALL', 'PAID', 'PENDING'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={`px-8 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                filter === f ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-50'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Weekly Revenue</p>
            <p className="text-3xl font-black text-slate-900">₹1,24,500</p>
         </div>
         <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Avg Ticket Value</p>
            <p className="text-3xl font-black text-blue-600">₹840</p>
         </div>
         <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Pending Collections</p>
            <p className="text-3xl font-black text-red-600">₹8,450</p>
         </div>
      </div>

      <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50 bg-slate-50/30">
          <div className="relative max-w-md group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder={isHindi ? 'मरीज या बिल आईडी खोजें...' : 'Search by patient or Bill ID...'}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-6 py-3.5 bg-white rounded-2xl font-bold outline-none border-2 border-transparent focus:border-blue-500 transition-all shadow-sm"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                <th className="px-10 py-6">Invoice Node</th>
                <th className="px-10 py-6">Patient</th>
                <th className="px-10 py-6">Amount & GST</th>
                <th className="px-10 py-6">Status</th>
                <th className="px-10 py-6 text-center">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(bill => (
                <tr key={bill.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-10 py-8">
                     <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-slate-100 text-slate-400 rounded-xl flex items-center justify-center"><Hash size={18}/></div>
                        <div><p className="font-black text-slate-900">{bill.id}</p><p className="text-[10px] font-black text-slate-400 flex items-center gap-1"><Clock size={10}/> {bill.date}</p></div>
                     </div>
                  </td>
                  <td className="px-10 py-8 font-black text-slate-700">{bill.patientName}</td>
                  <td className="px-10 py-8">
                     <p className="text-lg font-black text-slate-900 leading-none mb-1">₹{bill.total}</p>
                     <p className="text-[10px] font-black text-slate-400 uppercase">Incl. ₹{bill.gst.toFixed(2)} GST</p>
                  </td>
                  <td className="px-10 py-8">
                     <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest border-2 ${bill.status === 'PAID' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-red-50 text-red-600 border-red-100'}`}>
                        {bill.status}
                     </span>
                  </td>
                  <td className="px-10 py-8">
                     <div className="flex items-center justify-center gap-2">
                        <button className="p-3 bg-white border border-slate-100 text-slate-400 hover:text-blue-600 rounded-xl transition-all shadow-sm"><Printer size={18}/></button>
                        <button className="p-3 bg-white border border-slate-100 text-slate-400 hover:text-blue-600 rounded-xl transition-all shadow-sm"><Download size={18}/></button>
                     </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PharmacyBilling;
