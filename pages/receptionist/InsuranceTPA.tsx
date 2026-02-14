
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { ShieldCheck, Search, Plus, Filter, CreditCard, ChevronRight, FileText, CheckCircle2, Clock, XCircle, User } from 'lucide-react';
import { InsuranceClaim } from '../../types';

const InsuranceTPA: React.FC = () => {
  const { claims, patients } = useData();
  const { lang, t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const isHindi = lang === 'hi';

  const filtered = claims.filter(c => {
    const patient = patients.find(p => p.id === c.patientId);
    return (patient?.name || '').toLowerCase().includes(searchTerm.toLowerCase()) || c.id.includes(searchTerm);
  });

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t('reception.nav.insurance')}</h1>
          <p className="text-slate-500 font-bold">{isHindi ? 'बीमा क्लेम और TPA प्रबंधन' : 'Insurance pre-authorization and clinical claim tracking'}</p>
        </div>
        <button className="flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-2xl font-black shadow-xl hover:bg-blue-700 transition-all">
          <Plus size={20} /> {isHindi ? 'नया क्लेम अनुरोध' : 'New Claim Request'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm"><p className="text-[10px] font-black text-slate-400 uppercase mb-1">Total Claims (Month)</p><p className="text-3xl font-black text-slate-900">42</p></div>
         <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm"><p className="text-[10px] font-black text-slate-400 uppercase mb-1">Approved Value</p><p className="text-3xl font-black text-emerald-600">₹8.4L</p></div>
         <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm"><p className="text-[10px] font-black text-slate-400 uppercase mb-1">Pending TPA</p><p className="text-3xl font-black text-orange-500">12</p></div>
      </div>

      <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50 bg-slate-50/30 flex items-center justify-between">
           <div className="relative w-full max-w-md group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" size={18} />
              <input type="text" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} placeholder="Search Claims..." className="w-full pl-12 pr-4 py-2.5 bg-white rounded-xl font-bold border-2 border-transparent focus:border-blue-500 outline-none shadow-sm transition-all" />
           </div>
           <button className="flex items-center gap-2 px-6 py-2.5 bg-white border border-slate-100 rounded-xl text-slate-600 font-black text-xs hover:bg-slate-50 transition-all"><Filter size={16}/> {isHindi ? 'फ़िल्टर' : 'Filter'}</button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
                <th className="px-10 py-6">Claim ID & Patient</th>
                <th className="px-10 py-6">Provider / Policy</th>
                <th className="px-10 py-6">Amount</th>
                <th className="px-10 py-6 text-center">Status</th>
                <th className="px-10 py-6 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(claim => {
                const p = patients.find(pat => pat.id === claim.patientId);
                return (
                  <tr key={claim.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-10 py-8">
                       <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center font-black shadow-inner"><User size={18}/></div>
                          <div><p className="font-black text-slate-900">{p?.name || 'Unknown'}</p><p className="text-[10px] font-black text-slate-400 uppercase">ID: {claim.id}</p></div>
                       </div>
                    </td>
                    <td className="px-10 py-8">
                       <p className="text-sm font-bold text-slate-700">{claim.provider}</p>
                       <p className="text-[10px] font-black text-blue-500 uppercase tracking-tighter"># {claim.policyNumber}</p>
                    </td>
                    <td className="px-10 py-8 font-black text-slate-900 text-lg">₹{claim.amount.toLocaleString()}</td>
                    <td className="px-10 py-8">
                       <div className="flex items-center justify-center">
                          <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest border-2 flex items-center gap-2 ${
                            claim.status === 'APPROVED' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                            claim.status === 'REJECTED' ? 'bg-red-50 text-red-600 border-red-100' :
                            'bg-blue-50 text-blue-600 border-blue-100 animate-pulse'
                          }`}>
                            {claim.status === 'APPROVED' ? <CheckCircle2 size={12}/> : claim.status === 'REJECTED' ? <XCircle size={12}/> : <Clock size={12}/>}
                            {claim.status}
                          </span>
                       </div>
                    </td>
                    <td className="px-10 py-8 text-center">
                       <button className="p-3 bg-slate-50 text-slate-400 hover:text-blue-600 rounded-xl transition-all shadow-sm"><FileText size={18}/></button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && <div className="py-40 text-center opacity-30 font-black text-slate-400 uppercase tracking-[0.3em]">No Insurance Claims Found</div>}
        </div>
      </div>
    </div>
  );
};

export default InsuranceTPA;
