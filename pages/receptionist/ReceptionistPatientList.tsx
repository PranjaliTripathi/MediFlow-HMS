
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { Search, Filter, Eye, EyeOff, Edit3, Trash2, User, ChevronRight, X, AlertTriangle } from 'lucide-react';
import { Patient, DisabledInfo } from '../../types';

const ReceptionistPatientList: React.FC = () => {
  const { patients, updatePatient, addLog } = useData();
  const { t, lang } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [disablingRecord, setDisablingRecord] = useState<Patient | null>(null);
  const [disableReason, setDisableReason] = useState('');

  const isHindi = lang === 'hi';

  const filtered = patients.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.id.includes(searchTerm));

  const handleToggleDisable = () => {
    if (!disablingRecord) return;
    const isCurrentlyDisabled = disablingRecord.disabledInfo?.active;
    
    const dInfo: DisabledInfo = {
      disabledBy: "Receptionist Front Office",
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString(),
      reason: disableReason,
      active: !isCurrentlyDisabled
    };

    updatePatient({ ...disablingRecord, disabledInfo: dInfo });
    addLog(`Patient Record ${disablingRecord.id} ${isCurrentlyDisabled ? 'Enabled' : 'Disabled'}`, 'Receptionist Front Desk');
    setDisablingRecord(null);
    setDisableReason('');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t('reception.nav.list')}</h1>
          <p className="text-slate-500 font-bold">{isHindi ? 'सभी डिजिटल मरीजों का डेटा प्रबंधन' : 'Management of all registered digital hospital residents'}</p>
        </div>
      </div>

      <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50 bg-slate-50/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md w-full group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder={isHindi ? 'नाम या आईडी से खोजें...' : 'Search by name or ID...'}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-6 py-3.5 bg-white rounded-2xl font-bold border-2 border-transparent focus:border-blue-500 transition-all shadow-sm outline-none"
            />
          </div>
          <button className="flex items-center gap-2 px-6 py-3.5 bg-white border border-slate-100 rounded-2xl text-slate-600 font-black text-sm hover:bg-slate-50 transition-all">
            <Filter size={18}/> {isHindi ? 'फ़िल्टर' : 'Filter'}
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                <th className="px-10 py-6">Patient Identity</th>
                <th className="px-10 py-6">Status</th>
                <th className="px-10 py-6">Contact / Phone</th>
                <th className="px-10 py-6">Last Synced</th>
                <th className="px-10 py-6 text-center">{t('common.actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(p => (
                <tr key={p.id} className={`hover:bg-slate-50/50 transition-colors ${p.disabledInfo?.active ? 'opacity-40 bg-slate-50/30' : ''}`}>
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center font-black text-xl text-blue-600 shadow-inner group-hover:bg-blue-600 group-hover:text-white transition-all">{p.name.charAt(0)}</div>
                      <div>
                        <p className={`font-black text-slate-900 ${p.disabledInfo?.active ? 'line-through' : ''}`}>{p.name}</p>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">ID: {p.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                     <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest border-2 ${
                        p.status === 'CRITICAL' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'
                     }`}>{p.status}</span>
                  </td>
                  <td className="px-10 py-8 font-black text-slate-600">{p.phone}</td>
                  <td className="px-10 py-8 text-xs font-bold text-slate-400">{p.lastVisit}</td>
                  <td className="px-10 py-8">
                    <div className="flex items-center justify-center gap-2">
                      <button className="p-3 bg-white border border-slate-100 text-blue-600 rounded-xl hover:bg-blue-50 transition-all shadow-sm"><Eye size={18}/></button>
                      <button onClick={() => setDisablingRecord(p)} className={`p-3 bg-white border border-slate-100 rounded-xl transition-all shadow-sm ${p.disabledInfo?.active ? 'text-emerald-600 hover:bg-emerald-50' : 'text-slate-400 hover:text-red-500 hover:bg-red-50'}`}>
                        {p.disabledInfo?.active ? <ChevronRight size={18}/> : <EyeOff size={18}/>}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {disablingRecord && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setDisablingRecord(null)} />
          <div className="relative bg-white w-full max-w-md rounded-[3rem] shadow-2xl p-10 text-center animate-in zoom-in-95 border border-slate-100">
             <div className="w-20 h-20 bg-red-50 text-red-500 rounded-[2.5rem] flex items-center justify-center mx-auto mb-6 shadow-xl shadow-red-100"><AlertTriangle size={40} /></div>
             <h3 className="text-2xl font-black text-slate-900 mb-2">{disablingRecord.disabledInfo?.active ? 'Enable Account?' : 'Disable Account?'}</h3>
             <p className="text-sm font-bold text-slate-500 mb-8 leading-relaxed">Provide an audit reason for changing the activation state of this patient node.</p>
             <textarea 
               value={disableReason}
               onChange={(e) => setDisableReason(e.target.value)}
               className="w-full p-5 bg-slate-50 border-2 border-transparent focus:border-red-500 rounded-2xl font-bold outline-none mb-6 h-32 resize-none shadow-inner" 
               placeholder="Audit notes..."
             />
             <div className="flex gap-3">
                <button onClick={() => setDisablingRecord(null)} className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-200 transition-all">Cancel</button>
                <button 
                  disabled={!disableReason.trim()}
                  onClick={handleToggleDisable} 
                  className={`flex-1 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl transition-all ${disablingRecord.disabledInfo?.active ? 'bg-emerald-600 text-white shadow-emerald-100' : 'bg-red-600 text-white shadow-red-100'}`}
                >
                  Confirm Change
                </button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReceptionistPatientList;
