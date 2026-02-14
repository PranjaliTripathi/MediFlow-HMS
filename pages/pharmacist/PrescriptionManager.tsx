
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { Search, Filter, FileText, CheckCircle, Clock, Eye, ShoppingCart, ChevronRight } from 'lucide-react';
import { Medication } from '../../types';

const PrescriptionManager: React.FC = () => {
  const { medications, patients, updateMedication } = useData();
  const { t, lang } = useLanguage();
  const [filter, setFilter] = useState<'ALL' | 'ACTIVE' | 'ISSUED' | 'PARTIAL'>('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = medications.filter(m => {
    const patient = patients.find(p => p.id === m.patientId);
    const matchesSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         (patient?.name || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'ALL' || m.status === filter;
    return matchesSearch && matchesFilter;
  });

  const getStatusStyle = (status: string) => {
    switch(status) {
      case 'ACTIVE': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'ISSUED': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'PARTIAL': return 'bg-orange-50 text-orange-600 border-orange-100';
      case 'COMPLETED': return 'bg-slate-50 text-slate-400 border-slate-100';
      default: return 'bg-slate-50 text-slate-400';
    }
  };

  const isHindi = lang === 'hi';

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t('pharmacy.nav.prescriptions')}</h1>
          <p className="text-slate-500 font-bold">{isHindi ? 'मरीजों को जारी किए गए प्रिस्क्रिप्शन का प्रबंधन' : 'Manage physician-issued clinical prescriptions'}</p>
        </div>
        <div className="flex bg-white p-1.5 rounded-2xl border border-slate-100 shadow-sm overflow-x-auto scrollbar-hide">
          {[
            { id: 'ALL', label: isHindi ? 'सभी' : 'All' },
            { id: 'ACTIVE', label: isHindi ? 'लंबित' : 'Pending' },
            { id: 'ISSUED', label: isHindi ? 'पूर्ण' : 'Completed' },
            { id: 'PARTIAL', label: isHindi ? 'आंशिक' : 'Partial' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as any)}
              className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                filter === tab.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-slate-400 hover:bg-slate-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50 bg-slate-50/30">
          <div className="relative max-w-md group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder={t('common.search')} 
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
                <th className="px-10 py-6">{isHindi ? 'मरीज और दवा' : 'Patient & Medication'}</th>
                <th className="px-10 py-6">{isHindi ? 'डॉक्टर' : 'Prescriber'}</th>
                <th className="px-10 py-6">{isHindi ? 'डोज' : 'Dosage'}</th>
                <th className="px-10 py-6">{t('common.status')}</th>
                <th className="px-10 py-6 text-center">{t('common.actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map(m => {
                const patient = patients.find(p => p.id === m.patientId);
                return (
                  <tr key={m.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-10 py-8">
                      <div className="flex items-center gap-5">
                        <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 shadow-inner">
                          <FileText size={20} />
                        </div>
                        <div>
                          <p className="font-black text-slate-900">{patient?.name}</p>
                          <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{m.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-10 py-8">
                      <p className="text-sm font-bold text-slate-700">{m.prescribedBy}</p>
                      <p className="text-[10px] font-black text-slate-400 uppercase">{m.startDate}</p>
                    </td>
                    <td className="px-10 py-8 text-sm font-black text-slate-500">{m.dosage} ({m.duration})</td>
                    <td className="px-10 py-8">
                       <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest border-2 ${getStatusStyle(m.status)}`}>
                         {m.status}
                       </span>
                    </td>
                    <td className="px-10 py-8 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button className="p-3 bg-slate-50 text-slate-400 hover:text-blue-600 rounded-xl transition-all border border-transparent hover:border-blue-100 shadow-sm active:scale-95"><Eye size={18}/></button>
                        <button 
                          onClick={() => updateMedication({...m, status: 'ISSUED'})}
                          className="p-3 bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white rounded-xl transition-all border border-emerald-100 shadow-sm active:scale-95"
                        >
                          <ShoppingCart size={18}/>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && <div className="py-32 text-center opacity-30 font-black text-slate-400 uppercase tracking-widest">{isHindi ? 'कोई प्रिस्क्रिप्शन नहीं मिला' : 'No prescriptions found'}</div>}
        </div>
      </div>
    </div>
  );
};

export default PrescriptionManager;
