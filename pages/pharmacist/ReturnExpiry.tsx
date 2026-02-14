
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { RefreshCcw, Package, AlertTriangle, ShieldX, ArrowRight, ShieldCheck, History, X } from 'lucide-react';
import { Medicine, DisabledInfo } from '../../types';

const ReturnExpiry: React.FC = () => {
  const { medicines, updateMedicine, addLog } = useData();
  const { lang, t } = useLanguage();
  const [disablingRecord, setDisablingRecord] = useState<Medicine | null>(null);
  const [disableReason, setDisableReason] = useState('');

  const isHindi = lang === 'hi';

  const badInventory = medicines.filter(m => {
    const isExpired = new Date(m.expiryDate) < new Date();
    const isLow = m.quantity < 5;
    return isExpired || isLow;
  });

  const handleAudit = () => {
    if (!disablingRecord) return;
    const dInfo: DisabledInfo = {
      disabledBy: "Pharmacist Audit",
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString(),
      reason: disableReason,
      active: true
    };
    updateMedicine({ ...disablingRecord, disabledInfo: dInfo });
    addLog(`Stock Audited and Disabled: ${disablingRecord.name} (Expiry/Damage)`, 'Pharmacist Audit');
    setDisablingRecord(null);
    setDisableReason('');
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t('pharmacy.nav.returns')}</h1>
          <p className="text-slate-500 font-bold">{isHindi ? 'एक्सपायर्ड और खराब स्टॉक का ऑडिट' : 'Audit and containment of expired/damaged medical assets'}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
         <div className="lg:col-span-2 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
            <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3"><Package className="text-orange-500" /> Pending Cleanup Queue</h3>
            <div className="space-y-4">
               {badInventory.map(m => (
                  <div key={m.id} className={`p-6 rounded-[2rem] border transition-all flex items-center justify-between group ${m.disabledInfo?.active ? 'bg-slate-50 border-slate-100 opacity-40' : 'bg-red-50/30 border-red-100 hover:bg-white'}`}>
                     <div className="flex items-center gap-5">
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-inner ${m.disabledInfo?.active ? 'bg-slate-200 text-slate-400' : 'bg-red-100 text-red-600'}`}><AlertTriangle size={24}/></div>
                        <div>
                           <p className="font-black text-slate-900">{m.name}</p>
                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Batch: {m.batchNo} • Expiry: {m.expiryDate}</p>
                        </div>
                     </div>
                     {!m.disabledInfo?.active && (
                       <button onClick={() => setDisablingRecord(m)} className="px-6 py-2.5 bg-red-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-red-100 hover:bg-red-700 active:scale-95 transition-all">Audit & Disable</button>
                     )}
                  </div>
               ))}
               {badInventory.length === 0 && <div className="py-32 text-center text-slate-300 font-black uppercase tracking-[0.2em] italic opacity-30">Warehouse Node Secure</div>}
            </div>
         </div>

         <div className="space-y-10">
            <div className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl space-y-8">
               <h3 className="text-xl font-black flex items-center gap-3"><History className="text-blue-400" /> Return Logic</h3>
               <div className="space-y-6">
                  <div className="p-5 bg-white/5 rounded-2xl border border-white/10">
                     <p className="text-[10px] font-black uppercase text-blue-400 mb-2">Protocol: 32-A</p>
                     <p className="text-sm font-bold opacity-80 leading-relaxed">Expired items are automatically flagged 30 days prior. Upon reaching the expiry date, items must be "Disabled" and quarantined for vendor return.</p>
                  </div>
                  <button className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-blue-700 transition-all">Generate Return Note <ArrowRight size={18}/></button>
               </div>
            </div>

            <div className="bg-emerald-50 p-8 rounded-[2.5rem] border border-emerald-100">
               <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-white rounded-xl shadow-sm text-emerald-600"><ShieldCheck size={20}/></div>
                  <h4 className="font-black text-emerald-900">Quarantine Active</h4>
               </div>
               <p className="text-xs font-bold text-emerald-700 leading-relaxed opacity-80 italic">Verified disposal and vendor return channels are synchronized with the central financial node.</p>
            </div>
         </div>
      </div>

      {disablingRecord && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setDisablingRecord(null)} />
          <div className="relative bg-white w-full max-w-md rounded-[3rem] shadow-2xl p-10 text-center animate-in zoom-in-95 border border-slate-100">
             <div className="w-20 h-20 bg-red-50 text-red-500 rounded-[2.5rem] flex items-center justify-center mx-auto mb-6 shadow-xl shadow-red-100"><ShieldX size={40} /></div>
             <h3 className="text-2xl font-black text-slate-900 mb-2">Audit Containment</h3>
             <p className="text-sm font-bold text-slate-500 mb-8 leading-relaxed">Describe the state of this medicine (Damaged / Expired / Recalled) for legal audit trails.</p>
             <textarea 
               value={disableReason}
               onChange={(e) => setDisableReason(e.target.value)}
               className="w-full p-5 bg-slate-50 border-2 border-transparent focus:border-red-500 rounded-2xl font-bold outline-none mb-6 h-32 resize-none shadow-inner" 
               placeholder="Audit notes..."
             />
             <div className="flex gap-3">
                <button onClick={() => setDisablingRecord(null)} className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-200">Abort</button>
                <button 
                  disabled={!disableReason.trim()}
                  onClick={handleAudit} 
                  className="flex-[2] py-4 bg-red-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-red-100 disabled:opacity-50"
                >
                  Confirm Containment
                </button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReturnExpiry;
